import type {
  BreadcrumbItem,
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
