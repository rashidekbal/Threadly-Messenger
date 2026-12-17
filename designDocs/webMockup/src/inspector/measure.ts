import type {
  BreadcrumbItem,
  DistanceGuide,
  ExtractedSpec,
  LayerNode,
  NodeRole,
  ParsedColor,
  RadiusSpecDp,
} from './types'

const round1 = (n: number): number => Math.round(n * 10) / 10

const toHexByte = (n: number): string =>
  Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase()

export function parseCssColor(raw: string | null | undefined, tokenName?: string): ParsedColor {
  const str = (raw ?? '').trim()
  if (!str || str === 'transparent' || str === 'none') {
    return {
      hex: '#000000',
      argb: '0x00000000',
      rgba: 'rgba(0, 0, 0, 0)',
      r: 0,
      g: 0,
      b: 0,
      alpha: 0,
      alphaPercent: 0,
      isTransparent: true,
      tokenName,
    }
  }

  // rgb(r, g, b) or rgba(r, g, b, a)
  const rgbMatch = str.match(
    /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.%]+))?\s*\)/i,
  )
  if (rgbMatch) {
    const r = Math.round(Number(rgbMatch[1]))
    const g = Math.round(Number(rgbMatch[2]))
    const b = Math.round(Number(rgbMatch[3]))
    let a = 1
    if (rgbMatch[4] !== undefined) {
      a = rgbMatch[4].endsWith('%')
        ? parseFloat(rgbMatch[4]) / 100
        : parseFloat(rgbMatch[4])
    }
    a = Math.max(0, Math.min(1, Number.isFinite(a) ? a : 1))
    const hex = `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`
    const argb = `0x${toHexByte(a * 255)}${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`
    return {
      hex,
      argb,
      rgba: `rgba(${r}, ${g}, ${b}, ${round1(a * 100) / 100})`,
      r,
      g,
      b,
      alpha: a,
      alphaPercent: round1(a * 100),
      isTransparent: a <= 0.001,
      tokenName,
    }
  }

  // color(srgb r g b / a) fallback for modern Chromium
  const srgbMatch = str.match(
    /color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.%]+))?\)/i,
  )
  if (srgbMatch) {
    const r = Math.round(Number(srgbMatch[1]) * 255)
    const g = Math.round(Number(srgbMatch[2]) * 255)
    const b = Math.round(Number(srgbMatch[3]) * 255)
    let a = 1
    if (srgbMatch[4] !== undefined) {
      a = srgbMatch[4].endsWith('%')
        ? parseFloat(srgbMatch[4]) / 100
        : parseFloat(srgbMatch[4])
    }
    const hex = `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`
    const argb = `0x${toHexByte(a * 255)}${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`
    return {
      hex,
      argb,
      rgba: `rgba(${r}, ${g}, ${b}, ${round1(a * 100) / 100})`,
      r,
      g,
      b,
      alpha: a,
      alphaPercent: round1(a * 100),
      isTransparent: a <= 0.001,
      tokenName,
    }
  }

  return {
    hex: str.toUpperCase(),
    argb: str,
    rgba: str,
    r: 0,
    g: 0,
    b: 0,
    alpha: 1,
    alphaPercent: 100,
    isTransparent: false,
    tokenName,
  }
}

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

export function computeContrastRatio(fg: ParsedColor, bg: ParsedColor): number | undefined {
  if (fg.isTransparent || bg.isTransparent) return undefined
  const l1 = relativeLuminance(fg.r, fg.g, fg.b)
  const l2 = relativeLuminance(bg.r, bg.g, bg.b)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return round1((lighter + 0.05) / (darker + 0.05))
}

function weightLabel(weight: string): string {
  const w = parseInt(weight, 10)
  if (w <= 300) return `${w} Light`
  if (w <= 400) return `${w} Regular`
  if (w <= 500) return `${w} Medium`
  if (w <= 600) return `${w} SemiBold`
  if (w <= 700) return `${w} Bold`
  return `${w || weight} ExtraBold`
}

function cleanFontFamily(raw: string): string {
  const first = raw.split(',')[0]?.trim().replace(/^["']|["']$/g, '') ?? 'Inter'
  return first
}

function parsePx(raw: string): number {
  const n = parseFloat(raw)
  return Number.isFinite(n) ? round1(n) : 0
}

function parseRadius(cs: CSSStyleDeclaration): RadiusSpecDp {
  const tl = parsePx(cs.borderTopLeftRadius)
  const tr = parsePx(cs.borderTopRightRadius)
  const br = parsePx(cs.borderBottomRightRadius)
  const bl = parsePx(cs.borderBottomLeftRadius)
  const uniform = tl === tr && tr === br && br === bl
  const summary = uniform
    ? `${tl} dp`
    : `${tl} / ${tr} / ${br} / ${bl} dp`
  return { tl, tr, br, bl, uniform, summary }
}

function hasDirectText(el: HTMLElement): boolean {
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE && (child.textContent ?? '').trim().length > 0) {
      return true
    }
  }
  return false
}

export function extractNodeSpec(
  el: HTMLElement,
  artboardEl: HTMLElement,
  zoom: number,
): ExtractedSpec {
  const cs = window.getComputedStyle(el)
  const rect = el.getBoundingClientRect()
  const artRect = artboardEl.getBoundingClientRect()
  const safeZoom = zoom > 0 ? zoom : 1

  const id = el.dataset.inspectId ?? 'unknown'
  const name = el.dataset.inspectName ?? 'Element'
  const role = (el.dataset.inspectRole as NodeRole | undefined) ?? 'container'
  const artboardId = artboardEl.dataset.artboardId ?? ''
  const artboardTitle = artboardEl.dataset.artboardTitle ?? ''

  const bgToken = el.dataset.bgToken
  const colorToken = el.dataset.colorToken
  const typeToken = el.dataset.typeToken
  const notes = el.dataset.inspectNotes
  const sizeHint = el.dataset.sizeHint
  const elevationHintDp = el.dataset.elevationDp
  const maxLinesHint = el.dataset.maxLines
  const iconName = el.dataset.iconName
  const iconStroke = el.dataset.iconStroke

  const background = parseCssColor(cs.backgroundColor, bgToken)
  const bgImage = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : undefined
  const textColorParsed = parseCssColor(cs.color, colorToken)

  const opacity = Number.isFinite(parseFloat(cs.opacity)) ? parseFloat(cs.opacity) : 1

  // Walk ancestors up to artboard root for breadcrumbs and nearest non-transparent background
  const breadcrumbs: BreadcrumbItem[] = []
  let parentBackground: ParsedColor | undefined
  let curr: HTMLElement | null = el

  while (curr && artboardEl.contains(curr)) {
    if (curr.dataset.inspectId) {
      breadcrumbs.unshift({
        id: curr.dataset.inspectId,
        name: curr.dataset.inspectName ?? 'Layer',
        role: (curr.dataset.inspectRole as NodeRole | undefined) ?? 'container',
      })
    }
    if (curr !== el && !parentBackground) {
      const pcs = window.getComputedStyle(curr)
      const pBg = parseCssColor(pcs.backgroundColor, curr.dataset.bgToken)
      if (!pBg.isTransparent) {
        parentBackground = pBg
      }
    }
    if (curr === artboardEl) break
    curr = curr.parentElement
  }

  const showTextSpec =
    role === 'text' ||
    role === 'button' ||
    role === 'chip' ||
    role === 'badge' ||
    role === 'input' ||
    hasDirectText(el)

  const fontSizeSp = parsePx(cs.fontSize)
  const rawLineHeight = cs.lineHeight === 'normal' ? fontSizeSp * 1.35 : parsePx(cs.lineHeight)
  const letterSpacingSp = cs.letterSpacing === 'normal' ? 0 : parsePx(cs.letterSpacing)

  const typography = showTextSpec
    ? {
        fontFamily: cleanFontFamily(cs.fontFamily),
        fontSizeSp,
        fontWeight: cs.fontWeight,
        fontWeightLabel: weightLabel(cs.fontWeight),
        fontStyle: cs.fontStyle,
        lineHeightSp: round1(rawLineHeight),
        lineHeightRatio: fontSizeSp > 0 ? round1((rawLineHeight / fontSizeSp) * 100) / 100 : 1.3,
        letterSpacingSp,
        textAlign: cs.textAlign,
        textTransform: cs.textTransform,
        textSample: (el.innerText ?? el.textContent ?? '').trim().slice(0, 64),
        tokenName: typeToken,
        maxLinesHint,
      }
    : undefined

  const borderWidthDp = parsePx(cs.borderTopWidth)
  const borderColor =
    borderWidthDp > 0 ? parseCssColor(cs.borderTopColor, el.dataset.borderToken) : null

  const effectiveBg = !background.isTransparent ? background : parentBackground
  const contrastRatio =
    typography && effectiveBg ? computeContrastRatio(textColorParsed, effectiveBg) : undefined

  const effectiveOpacityPercent = round1(
    opacity * (background.isTransparent ? textColorParsed.alpha : background.alpha) * 100,
  )

  const gapVal = cs.gap && cs.gap !== 'normal' ? parsePx(cs.gap.split(' ')[0] ?? '0') : 0

  return {
    id,
    name,
    role,
    artboardId,
    artboardTitle,
    notes,
    sizeHint,
    widthDp: round1(rect.width / safeZoom),
    heightDp: round1(rect.height / safeZoom),
    xDp: round1((rect.left - artRect.left) / safeZoom),
    yDp: round1((rect.top - artRect.top) / safeZoom),
    padding: {
      top: parsePx(cs.paddingTop),
      right: parsePx(cs.paddingRight),
      bottom: parsePx(cs.paddingBottom),
      left: parsePx(cs.paddingLeft),
    },
    margin: {
      top: parsePx(cs.marginTop),
      right: parsePx(cs.marginRight),
      bottom: parsePx(cs.marginBottom),
      left: parsePx(cs.marginLeft),
    },
    gapDp: gapVal,
    radius: parseRadius(cs),
    background,
    gradientBg: bgImage,
    parentBackground,
    textColor: role === 'text' || role === 'icon' || showTextSpec ? textColorParsed : undefined,
    elementOpacity: round1(opacity * 100) / 100,
    elementOpacityPercent: round1(opacity * 100),
    effectiveOpacityPercent,
    contrastRatio,
    border: {
      widthDp: borderWidthDp,
      style: cs.borderTopStyle,
      color: borderColor,
    },
    shadow:
      cs.boxShadow && cs.boxShadow !== 'none'
        ? { raw: cs.boxShadow, elevationHintDp }
        : undefined,
    typography,
    iconSpec:
      role === 'icon'
        ? {
            iconName: iconName ?? name,
            sizeDp: round1(rect.width / safeZoom),
            strokeWidthDp: iconStroke ? parseFloat(iconStroke) : 1.8,
          }
        : undefined,
    breadcrumbs,
  }
}

export function buildLayerTree(rootEl: HTMLElement): LayerNode[] {
  const walk = (el: HTMLElement): LayerNode[] => {
    const nodes: LayerNode[] = []
    for (const child of Array.from(el.children)) {
      if (!(child instanceof HTMLElement)) continue
      const id = child.dataset.inspectId
      if (id) {
        nodes.push({
          id,
          name: child.dataset.inspectName ?? 'Element',
          role: (child.dataset.inspectRole as NodeRole | undefined) ?? 'container',
          children: walk(child),
        })
      } else {
        nodes.push(...walk(child))
      }
    }
    return nodes
  }

  if (rootEl.dataset.inspectId) {
    return [
      {
        id: rootEl.dataset.inspectId,
        name: rootEl.dataset.inspectName ?? 'Screen Root',
        role: (rootEl.dataset.inspectRole as NodeRole | undefined) ?? 'screen',
        children: walk(rootEl),
      },
    ]
  }
  return walk(rootEl)
}

interface BoxRect {
  x: number
  y: number
  width: number
  height: number
  right: number
  bottom: number
}

function getLocalBox(el: Element, artRect: DOMRect, safeZoom: number): BoxRect {
  const r = el.getBoundingClientRect()
  const x = (r.left - artRect.left) / safeZoom
  const y = (r.top - artRect.top) / safeZoom
  const width = r.width / safeZoom
  const height = r.height / safeZoom
  return { x, y, width, height, right: x + width, bottom: y + height }
}

function formatDp(val: number): string {
  const rounded = Math.round(val * 10) / 10
  return `${rounded} dp`
}

function computePairDistanceGuides(a: BoxRect, b: BoxRect): DistanceGuide[] {
  const guides: DistanceGuide[] = []
  const EPS = 0.6

  const aInsideB =
    a.x >= b.x - EPS && a.y >= b.y - EPS && a.right <= b.right + EPS && a.bottom <= b.bottom + EPS
  const bInsideA =
    b.x >= a.x - EPS && b.y >= a.y - EPS && b.right <= a.right + EPS && b.bottom <= a.bottom + EPS

  if (aInsideB || bInsideA) {
    const inner = aInsideB ? a : b
    const outer = aInsideB ? b : a
    const midX = inner.x + inner.width / 2
    const midY = inner.y + inner.height / 2

    const top = inner.y - outer.y
    const bottom = outer.bottom - inner.bottom
    const left = inner.x - outer.x
    const right = outer.right - inner.right

    if (top >= 0.5) {
      guides.push({ orientation: 'vertical', x1: midX, y1: outer.y, x2: midX, y2: inner.y, label: formatDp(top) })
    }
    if (bottom >= 0.5) {
      guides.push({ orientation: 'vertical', x1: midX, y1: inner.bottom, x2: midX, y2: outer.bottom, label: formatDp(bottom) })
    }
    if (left >= 0.5) {
      guides.push({ orientation: 'horizontal', x1: outer.x, y1: midY, x2: inner.x, y2: midY, label: formatDp(left) })
    }
    if (right >= 0.5) {
      guides.push({ orientation: 'horizontal', x1: inner.right, y1: midY, x2: outer.right, y2: midY, label: formatDp(right) })
    }
    return guides
  }

  // Horizontal gap when separated horizontally
  if (a.right <= b.x + EPS || b.right <= a.x + EPS) {
    const aIsLeft = a.right <= b.x + EPS
    const x1 = aIsLeft ? a.right : b.right
    const x2 = aIsLeft ? b.x : a.x
    const dist = x2 - x1
    if (dist >= 0.5) {
      const ovTop = Math.max(a.y, b.y)
      const ovBot = Math.min(a.bottom, b.bottom)
      if (ovBot > ovTop + 2) {
        const midY = (ovTop + ovBot) / 2
        guides.push({ orientation: 'horizontal', x1, y1: midY, x2, y2: midY, label: formatDp(dist) })
      } else {
        const yLine = a.y + a.height / 2
        const targetEdgeX = aIsLeft ? b.x : b.right
        const nearestBY = yLine < b.y ? b.y : b.bottom
        guides.push({
          orientation: 'horizontal',
          x1,
          y1: yLine,
          x2,
          y2: yLine,
          label: formatDp(dist),
          extX1: targetEdgeX,
          extY1: yLine,
          extX2: targetEdgeX,
          extY2: nearestBY,
        })
      }
    }
  }

  // Vertical gap when separated vertically
  if (a.bottom <= b.y + EPS || b.bottom <= a.y + EPS) {
    const aIsTop = a.bottom <= b.y + EPS
    const y1 = aIsTop ? a.bottom : b.bottom
    const y2 = aIsTop ? b.y : a.y
    const dist = y2 - y1
    if (dist >= 0.5) {
      const ovLeft = Math.max(a.x, b.x)
      const ovRight = Math.min(a.right, b.right)
      if (ovRight > ovLeft + 2) {
        const midX = (ovLeft + ovRight) / 2
        guides.push({ orientation: 'vertical', x1: midX, y1, x2: midX, y2, label: formatDp(dist) })
      } else {
        const xLine = a.x + a.width / 2
        const targetEdgeY = aIsTop ? b.y : b.bottom
        const nearestBX = xLine < b.x ? b.x : b.right
        guides.push({
          orientation: 'vertical',
          x1: xLine,
          y1,
          x2: xLine,
          y2,
          label: formatDp(dist),
          extX1: xLine,
          extY1: targetEdgeY,
          extX2: nearestBX,
          extY2: targetEdgeY,
        })
      }
    }
  }

  return guides
}

function overlaps(min1: number, max1: number, min2: number, max2: number): boolean {
  return Math.min(max1, max2) - Math.max(min1, min2) > 1
}

export function computeDistanceGuides(
  hoveredEl: HTMLElement,
  artboardEl: HTMLElement,
  zoom: number,
  selectedBox?: { x: number; y: number; width: number; height: number } | null,
  selectedIsArtboardRoot = false,
): DistanceGuide[] {
  const safeZoom = zoom > 0 ? zoom : 1
  const artRect = artboardEl.getBoundingClientRect()
  const a = getLocalBox(hoveredEl, artRect, safeZoom)

  if (selectedBox && !selectedIsArtboardRoot) {
    const b: BoxRect = {
      x: selectedBox.x,
      y: selectedBox.y,
      width: selectedBox.width,
      height: selectedBox.height,
      right: selectedBox.x + selectedBox.width,
      bottom: selectedBox.y + selectedBox.height,
    }
    const EPS = 0.6
    const aInsideB =
      a.x >= b.x - EPS && a.y >= b.y - EPS && a.right <= b.right + EPS && a.bottom <= b.bottom + EPS
    const bInsideA =
      b.x >= a.x - EPS && b.y >= a.y - EPS && b.right <= a.right + EPS && b.bottom <= a.bottom + EPS

    // Only switch exclusively to pairwise mode when comparing two separate siblings/nodes.
    // If hovering a child inside a selected container, keep showing adjacent sibling spacing!
    if (!aInsideB && !bInsideA) {
      const pair = computePairDistanceGuides(a, b)
      if (pair.length > 0) return pair
    }
  }

  if (hoveredEl === artboardEl) return []

  const collectSiblings = (container: HTMLElement, referenceEl: HTMLElement): BoxRect[] => {
    const list: BoxRect[] = []
    for (const ch of Array.from(container.children)) {
      if (ch === referenceEl || ch.contains(referenceEl)) continue
      if (!(ch instanceof HTMLElement || ch instanceof SVGElement)) continue
      const ccs = window.getComputedStyle(ch)
      if (ccs.display === 'none' || ccs.position === 'fixed') continue
      const sBox = getLocalBox(ch, artRect, safeZoom)
      if (sBox.width < 1 || sBox.height < 1) continue
      // Skip full-backdrop overlays covering the hovered element
      if (ccs.position === 'absolute' && overlaps(a.x, a.right, sBox.x, sBox.right) && overlaps(a.y, a.bottom, sBox.y, sBox.bottom)) {
        continue
      }
      list.push(sBox)
    }
    return list
  }

  // Start at the nearest parent that has padding, multiple children, or a visible box difference
  let baseContainer: HTMLElement | null = hoveredEl.parentElement
  while (baseContainer && baseContainer !== artboardEl) {
    const cs = window.getComputedStyle(baseContainer)
    const hasPadding =
      parseFloat(cs.paddingTop) > 0.5 ||
      parseFloat(cs.paddingRight) > 0.5 ||
      parseFloat(cs.paddingBottom) > 0.5 ||
      parseFloat(cs.paddingLeft) > 0.5
    const visibleCount = Array.from(baseContainer.children).filter((ch) => {
      if (!(ch instanceof HTMLElement || ch instanceof SVGElement)) return false
      const ccs = window.getComputedStyle(ch)
      if (ccs.display === 'none' || ccs.position === 'fixed') return false
      const r = ch.getBoundingClientRect()
      return r.width > 1 && r.height > 1
    }).length
    if (visibleCount > 1 || hasPadding) break
    baseContainer = baseContainer.parentElement
  }
  if (!baseContainer) baseContainer = artboardEl

  const guides: DistanceGuide[] = []
  const midX = a.x + a.width / 2
  const midY = a.y + a.height / 2
  const EPS = 0.6

  const measureDirection = (dir: 'top' | 'bottom' | 'left' | 'right'): DistanceGuide | null => {
    let curContainer: HTMLElement | null = baseContainer
    let curChild: HTMLElement = hoveredEl

    while (curContainer) {
      const cBox = getLocalBox(curContainer, artRect, safeZoom)
      const siblings = collectSiblings(curContainer, curChild)

      if (dir === 'top') {
        let bestY = -Infinity
        let lineX = midX
        for (const s of siblings) {
          if (s.bottom <= a.y + EPS && overlaps(a.x, a.right, s.x, s.right) && s.bottom > bestY) {
            bestY = s.bottom
            lineX = (Math.max(a.x, s.x) + Math.min(a.right, s.right)) / 2
          }
        }
        if (bestY > -Infinity && a.y - bestY >= 0.5) {
          return { orientation: 'vertical', x1: lineX, y1: bestY, x2: lineX, y2: a.y, label: formatDp(a.y - bestY) }
        }
        if (bestY === -Infinity && a.y - cBox.y >= 0.5) {
          return { orientation: 'vertical', x1: midX, y1: cBox.y, x2: midX, y2: a.y, label: formatDp(a.y - cBox.y) }
        }
      } else if (dir === 'bottom') {
        let bestY = Infinity
        let lineX = midX
        for (const s of siblings) {
          if (s.y >= a.bottom - EPS && overlaps(a.x, a.right, s.x, s.right) && s.y < bestY) {
            bestY = s.y
            lineX = (Math.max(a.x, s.x) + Math.min(a.right, s.right)) / 2
          }
        }
        if (bestY < Infinity && bestY - a.bottom >= 0.5) {
          return { orientation: 'vertical', x1: lineX, y1: a.bottom, x2: lineX, y2: bestY, label: formatDp(bestY - a.bottom) }
        }
        if (bestY === Infinity && cBox.bottom - a.bottom >= 0.5) {
          return { orientation: 'vertical', x1: midX, y1: a.bottom, x2: midX, y2: cBox.bottom, label: formatDp(cBox.bottom - a.bottom) }
        }
      } else if (dir === 'left') {
        let bestX = -Infinity
        let lineY = midY
        for (const s of siblings) {
          if (s.right <= a.x + EPS && overlaps(a.y, a.bottom, s.y, s.bottom) && s.right > bestX) {
            bestX = s.right
            lineY = (Math.max(a.y, s.y) + Math.min(a.bottom, s.bottom)) / 2
          }
        }
        if (bestX > -Infinity && a.x - bestX >= 0.5) {
          return { orientation: 'horizontal', x1: bestX, y1: lineY, x2: a.x, y2: lineY, label: formatDp(a.x - bestX) }
        }
        if (bestX === -Infinity && a.x - cBox.x >= 0.5) {
          return { orientation: 'horizontal', x1: cBox.x, y1: midY, x2: a.x, y2: midY, label: formatDp(a.x - cBox.x) }
        }
      } else {
        let bestX = Infinity
        let lineY = midY
        for (const s of siblings) {
          if (s.x >= a.right - EPS && overlaps(a.y, a.bottom, s.y, s.bottom) && s.x < bestX) {
            bestX = s.x
            lineY = (Math.max(a.y, s.y) + Math.min(a.bottom, s.bottom)) / 2
          }
        }
        if (bestX < Infinity && bestX - a.right >= 0.5) {
          return { orientation: 'horizontal', x1: a.right, y1: lineY, x2: bestX, y2: lineY, label: formatDp(bestX - a.right) }
        }
        if (bestX === Infinity && cBox.right - a.right >= 0.5) {
          return { orientation: 'horizontal', x1: a.right, y1: midY, x2: cBox.right, y2: midY, label: formatDp(cBox.right - a.right) }
        }
      }

      if (curContainer === artboardEl) break
      curChild = curContainer
      curContainer = curContainer.parentElement
    }

    return null
  }

  for (const dir of ['top', 'bottom', 'left', 'right'] as const) {
    const g = measureDirection(dir)
    if (g) guides.push(g)
  }

  return guides
}

