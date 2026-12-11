export type ColorGroup = 'Brand' | 'Surface' | 'Text' | 'Status' | 'Accent'

export interface ExtractedColorEntry {
  hex: string
  count: number
  tokenLabel: string
  group: ColorGroup
  roles: string[]
}

export interface PredefinedPalette {
  id: string
  name: string
  subtitle: string
  swatches: [string, string, string, string]
  overrides: Record<string, string>
}

interface PropBaseline {
  hex: string
  inlineVal: string
  inlinePriority: string
}

interface BaselineNodeColors {
  bg?: PropBaseline
  fg?: PropBaseline
  borderTop?: PropBaseline
  borderRight?: PropBaseline
  borderBottom?: PropBaseline
  borderLeft?: PropBaseline
  fill?: PropBaseline
  stroke?: PropBaseline
}

const baselineStore = new WeakMap<Element, BaselineNodeColors>()
const overriddenPropsStore = new WeakMap<Element, Set<string>>()

const KNOWN_COLOR_META: Record<string, { label: string; group: ColorGroup }> = {
  '#4F46E5': { label: 'Brand / Thread Indigo', group: 'Brand' },
  '#6366F1': { label: 'Brand / Indigo Dark', group: 'Brand' },
  '#4338CA': { label: 'Thread / Pill Text Light', group: 'Brand' },
  '#A5B4FC': { label: 'Thread / Pill Text Dark', group: 'Brand' },
  '#818CF8': { label: 'Brand / Indigo Highlight', group: 'Brand' },
  '#1877F2': { label: 'Brand / Facebook Blue', group: 'Brand' },
  '#FFFFFF': { label: 'Bg / Primary Light', group: 'Surface' },
  '#F7F8FC': { label: 'Surface / Subtle Light', group: 'Surface' },
  '#EEF1F7': { label: 'Surface / Input Light', group: 'Surface' },
  '#F1F4F9': { label: 'Bubble / Incoming Light', group: 'Surface' },
  '#EEF2FF': { label: 'Thread / Pill Bg Light', group: 'Surface' },
  '#0B0F19': { label: 'Bg / Primary Dark', group: 'Surface' },
  '#131A2A': { label: 'Surface / Subtle Dark', group: 'Surface' },
  '#1B2438': { label: 'Surface / Input Dark', group: 'Surface' },
  '#172033': { label: 'Surface / Card Dark', group: 'Surface' },
  '#0F172A': { label: 'Text / Primary Ink', group: 'Text' },
  '#475569': { label: 'Text / Secondary Slate', group: 'Text' },
  '#94A3B8': { label: 'Text / Muted Slate', group: 'Text' },
  '#F8FAFC': { label: 'Text / Primary Dark', group: 'Text' },
  '#CBD5E1': { label: 'Text / Soft Light', group: 'Text' },
  '#64748B': { label: 'Text / Muted Dark', group: 'Text' },
  '#10B981': { label: 'Semantic / Online Green', group: 'Status' },
  '#34D399': { label: 'Semantic / Green Bright', group: 'Status' },
  '#059669': { label: 'Semantic / Emerald Deep', group: 'Status' },
  '#EF4444': { label: 'Semantic / Alert Red', group: 'Status' },
  '#F87171': { label: 'Semantic / Alert Red Dark', group: 'Status' },
  '#F59E0B': { label: 'Semantic / Pinned Amber', group: 'Status' },
  '#FBBF24': { label: 'Semantic / Amber Dark', group: 'Status' },
  '#0D9488': { label: 'Accent / Teal Avatar', group: 'Accent' },
  '#0284C7': { label: 'Accent / Sky Avatar', group: 'Accent' },
  '#7C3AED': { label: 'Accent / Violet Avatar', group: 'Accent' },
  '#DB2777': { label: 'Accent / Pink Avatar', group: 'Accent' },
  '#D97706': { label: 'Accent / Amber Avatar', group: 'Accent' },
}

export function normalizeRgbToHex(raw: string | null | undefined): string | null {
  if (!raw) return null
  const str = raw.trim()
  if (!str || str === 'none' || str === 'transparent') return null

  if (/^#[0-9a-fA-F]{6}$/.test(str)) {
    return str.toUpperCase()
  }

  const m = str.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i)
  if (!m) return null

  const alpha = m[4] !== undefined ? parseFloat(m[4]) : 1
  if (!Number.isFinite(alpha) || alpha < 0.92) {
    // Skip very transparent hairline/scrim colors from solid palette extraction
    return null
  }

  const r = Math.max(0, Math.min(255, Math.round(Number(m[1]))))
  const g = Math.max(0, Math.min(255, Math.round(Number(m[2]))))
  const b = Math.max(0, Math.min(255, Math.round(Number(m[3]))))
  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase()
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function classifyFallbackGroup(hex: string, roles: Set<string>): ColorGroup {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const sat = max === 0 ? 0 : (max - min) / max

  if (sat < 0.16) {
    return roles.has('text') && !roles.has('bg') ? 'Text' : 'Surface'
  }
  return 'Accent'
}

function captureProp(
  el: HTMLElement | SVGElement,
  cssProp: string,
  computedRaw: string | null | undefined,
): PropBaseline | undefined {
  const hex = normalizeRgbToHex(computedRaw)
  if (!hex) return undefined
  return {
    hex,
    inlineVal: el.style.getPropertyValue(cssProp),
    inlinePriority: el.style.getPropertyPriority(cssProp),
  }
}

export function extractColorsFromCanvas(rootEl: HTMLElement): ExtractedColorEntry[] {
  const stats = new Map<string, { count: number; roles: Set<string> }>()
  const artboards = rootEl.querySelectorAll('[data-artboard-id]')

  const record = (prop: PropBaseline | undefined, role: string) => {
    if (!prop) return
    const existing = stats.get(prop.hex)
    if (existing) {
      existing.count += 1
      existing.roles.add(role)
    } else {
      stats.set(prop.hex, { count: 1, roles: new Set([role]) })
    }
  }

  artboards.forEach((ab) => {
    const nodes = [ab, ...Array.from(ab.querySelectorAll('*'))]
    nodes.forEach((el) => {
      if (!(el instanceof HTMLElement || el instanceof SVGElement)) return

      let base = baselineStore.get(el)
      if (!base) {
        const cs = window.getComputedStyle(el)
        const bg = captureProp(el, 'background-color', cs.backgroundColor)
        const fg = captureProp(el, 'color', cs.color)
        const borderTop =
          cs.borderTopWidth !== '0px' ? captureProp(el, 'border-top-color', cs.borderTopColor) : undefined
        const borderRight =
          cs.borderRightWidth !== '0px' ? captureProp(el, 'border-right-color', cs.borderRightColor) : undefined
        const borderBottom =
          cs.borderBottomWidth !== '0px' ? captureProp(el, 'border-bottom-color', cs.borderBottomColor) : undefined
        const borderLeft =
          cs.borderLeftWidth !== '0px' ? captureProp(el, 'border-left-color', cs.borderLeftColor) : undefined
        const fill = el instanceof SVGElement ? captureProp(el, 'fill', cs.fill) : undefined
        const stroke = el instanceof SVGElement ? captureProp(el, 'stroke', cs.stroke) : undefined
        base = { bg, fg, borderTop, borderRight, borderBottom, borderLeft, fill, stroke }
        baselineStore.set(el, base)
      }

      record(base.bg, 'bg')
      record(base.fg, 'text')
      record(base.borderTop, 'border')
      record(base.borderBottom, 'border')
      record(base.fill, 'icon')
      record(base.stroke, 'icon')
    })
  })

  const groupWeight: Record<ColorGroup, number> = {
    Brand: 0,
    Surface: 1,
    Text: 2,
    Status: 3,
    Accent: 4,
  }

  const entries: ExtractedColorEntry[] = []
  stats.forEach((val, hex) => {
    const known = KNOWN_COLOR_META[hex]
    const group = known?.group ?? classifyFallbackGroup(hex, val.roles)
    entries.push({
      hex,
      count: val.count,
      tokenLabel: known?.label ?? `Color ${hex}`,
      group,
      roles: Array.from(val.roles),
    })
  })

  entries.sort((a, b) => {
    const gw = groupWeight[a.group] - groupWeight[b.group]
    if (gw !== 0) return gw
    return b.count - a.count
  })

  return entries
}

export function applyColorOverrides(rootEl: HTMLElement, overrides: Record<string, string>) {
  const artboards = rootEl.querySelectorAll('[data-artboard-id]')

  const syncProp = (
    el: HTMLElement | SVGElement,
    cssProp: string,
    prop: PropBaseline | undefined,
  ) => {
    if (!prop) return
    const rawNext = overrides[prop.hex]
    const next = rawNext ? rawNext.toUpperCase() : undefined
    let activeSet = overriddenPropsStore.get(el)

    if (next && next !== prop.hex) {
      if (!activeSet) {
        activeSet = new Set<string>()
        overriddenPropsStore.set(el, activeSet)
      }
      activeSet.add(cssProp)
      el.style.setProperty(cssProp, next, 'important')
    } else if (activeSet?.has(cssProp)) {
      activeSet.delete(cssProp)
      if (prop.inlineVal) {
        el.style.setProperty(cssProp, prop.inlineVal, prop.inlinePriority)
      } else {
        el.style.removeProperty(cssProp)
      }
    }
  }

  artboards.forEach((ab) => {
    const nodes = [ab, ...Array.from(ab.querySelectorAll('*'))]
    nodes.forEach((el) => {
      if (!(el instanceof HTMLElement || el instanceof SVGElement)) return
      const base = baselineStore.get(el)
      if (!base) return

      syncProp(el, 'background-color', base.bg)
      syncProp(el, 'color', base.fg)
      syncProp(el, 'border-top-color', base.borderTop)
      syncProp(el, 'border-right-color', base.borderRight)
      syncProp(el, 'border-bottom-color', base.borderBottom)
      syncProp(el, 'border-left-color', base.borderLeft)
      if (el instanceof SVGElement) {
        syncProp(el, 'fill', base.fill)
        syncProp(el, 'stroke', base.stroke)
      }
    })
  })
}

export const PREDEFINED_PALETTES: PredefinedPalette[] = [
  {
    id: 'default-indigo',
    name: 'Threadly Indigo',
    subtitle: 'Original studio signature palette',
    swatches: ['#4F46E5', '#F7F8FC', '#0F172A', '#0B0F19'],
    overrides: {},
  },
  {
    id: 'whatsapp-emerald',
    name: 'Emerald Messenger',
    subtitle: 'Crisp emerald & soft mint surfaces',
    swatches: ['#059669', '#ECFDF5', '#064E3B', '#071412'],
    overrides: {
      '#4F46E5': '#059669',
      '#6366F1': '#10B981',
      '#4338CA': '#047857',
      '#EEF2FF': '#ECFDF5',
      '#A5B4FC': '#6EE7B7',
      '#F7F8FC': '#F4FBF8',
      '#EEF1F7': '#E6F4EE',
      '#F1F4F9': '#E8F5EF',
      '#0B0F19': '#071412',
      '#131A2A': '#0D1F1C',
      '#1B2438': '#132C28',
      '#172033': '#102622',
    },
  },
  {
    id: 'ocean-sky',
    name: 'Signal Ocean Blue',
    subtitle: 'Clean azure & Nordic slate tones',
    swatches: ['#0284C7', '#F0F9FF', '#0C4A6E', '#08121E'],
    overrides: {
      '#4F46E5': '#0284C7',
      '#6366F1': '#38BDF8',
      '#4338CA': '#0369A1',
      '#EEF2FF': '#E0F2FE',
      '#A5B4FC': '#7DD3FC',
      '#F7F8FC': '#F4FAFF',
      '#EEF1F7': '#E5F2FC',
      '#F1F4F9': '#EBF5FC',
      '#0B0F19': '#08121E',
      '#131A2A': '#0F1C2E',
      '#1B2438': '#16273E',
      '#172033': '#122136',
    },
  },
  {
    id: 'royal-violet',
    name: 'Royal Amethyst',
    subtitle: 'Deep violet accents & plum dark',
    swatches: ['#7C3AED', '#F5F3FF', '#4C1D95', '#110B1E'],
    overrides: {
      '#4F46E5': '#7C3AED',
      '#6366F1': '#A78BFA',
      '#4338CA': '#6D28D9',
      '#EEF2FF': '#F3E8FF',
      '#A5B4FC': '#C4B5FD',
      '#F7F8FC': '#FAF8FF',
      '#EEF1F7': '#EFEAFA',
      '#0B0F19': '#110B1E',
      '#131A2A': '#1A112E',
      '#1B2438': '#24193D',
      '#172033': '#1F1535',
    },
  },
  {
    id: 'crimson-coral',
    name: 'Crimson Coral',
    subtitle: 'Bold ruby brand with rose tint',
    swatches: ['#E11D48', '#FFF1F2', '#881337', '#180B10'],
    overrides: {
      '#4F46E5': '#E11D48',
      '#6366F1': '#FB7185',
      '#4338CA': '#BE123C',
      '#EEF2FF': '#FFE4E6',
      '#A5B4FC': '#FDA4AF',
      '#F7F8FC': '#FFF8F9',
      '#EEF1F7': '#FCEBEF',
      '#0B0F19': '#180B10',
      '#131A2A': '#241118',
      '#1B2438': '#301721',
      '#172033': '#2A141C',
    },
  },
  {
    id: 'nordic-teal',
    name: 'Nordic Teal Mint',
    subtitle: 'Balanced lagoon cyan & charcoal',
    swatches: ['#0D9488', '#F0FDFA', '#134E4A', '#071717'],
    overrides: {
      '#4F46E5': '#0D9488',
      '#6366F1': '#2DD4BF',
      '#4338CA': '#0F766E',
      '#EEF2FF': '#CCFBF1',
      '#A5B4FC': '#5EEAD4',
      '#F7F8FC': '#F3FCFB',
      '#EEF1F7': '#E3F5F3',
      '#0B0F19': '#071717',
      '#131A2A': '#0E2424',
      '#1B2438': '#153131',
      '#172033': '#112A2A',
    },
  },
  {
    id: 'sunset-amber',
    name: 'Sunset Amber',
    subtitle: 'Warm saffron & espresso slate',
    swatches: ['#D97706', '#FFFBEB', '#78350F', '#171108'],
    overrides: {
      '#4F46E5': '#D97706',
      '#6366F1': '#EA580C',
      '#4338CA': '#B45309',
      '#EEF2FF': '#FEF3C7',
      '#A5B4FC': '#FCD34D',
      '#F7F8FC': '#FFFDF7',
      '#EEF1F7': '#FBF3DE',
      '#0B0F19': '#171108',
      '#131A2A': '#221A0E',
      '#1B2438': '#2E2313',
      '#172033': '#281E10',
    },
  },
  {
    id: 'discord-blurple',
    name: 'Discord Charcoal',
    subtitle: 'Blurple #5865F2 & matte dark gray',
    swatches: ['#5865F2', '#F2F3F5', '#313338', '#1E1F22'],
    overrides: {
      '#4F46E5': '#5865F2',
      '#6366F1': '#7983F5',
      '#4338CA': '#4752C4',
      '#EEF2FF': '#ECEEFE',
      '#F7F8FC': '#F2F3F5',
      '#EEF1F7': '#E3E5E8',
      '#0B0F19': '#1E1F22',
      '#131A2A': '#2B2D31',
      '#1B2438': '#383A40',
      '#172033': '#313338',
    },
  },
  {
    id: 'monochrome-ink',
    name: 'Editorial Mono',
    subtitle: 'Pure graphite & crisp paper white',
    swatches: ['#18181B', '#FAFAFA', '#52525B', '#09090B'],
    overrides: {
      '#4F46E5': '#27272A',
      '#6366F1': '#52525B',
      '#4338CA': '#18181B',
      '#EEF2FF': '#F4F4F5',
      '#A5B4FC': '#D4D4D8',
      '#F7F8FC': '#FAFAFA',
      '#EEF1F7': '#F4F4F5',
      '#F1F4F9': '#EDEDEF',
      '#0F172A': '#09090B',
      '#0B0F19': '#09090B',
      '#131A2A': '#141417',
      '#1B2438': '#202024',
      '#172033': '#1A1A1E',
    },
  },
  {
    id: 'cobalt-electric',
    name: 'Electric Cobalt',
    subtitle: 'High-contrast blueprint blue',
    swatches: ['#2563EB', '#EFF6FF', '#1E3A8A', '#091124'],
    overrides: {
      '#4F46E5': '#2563EB',
      '#6366F1': '#3B82F6',
      '#4338CA': '#1D4ED8',
      '#EEF2FF': '#DBEAFE',
      '#A5B4FC': '#93C5FD',
      '#F7F8FC': '#F5F9FF',
      '#EEF1F7': '#E8F0FE',
      '#0B0F19': '#091124',
      '#131A2A': '#111C38',
      '#1B2438': '#1A284C',
      '#172033': '#152242',
    },
  },
  {
    id: 'cyber-magenta',
    name: 'Cyber Magenta',
    subtitle: 'Neon fuchsia over ultra-deep plum',
    swatches: ['#DB2777', '#FDF2F8', '#831843', '#0D0614'],
    overrides: {
      '#4F46E5': '#DB2777',
      '#6366F1': '#EC4899',
      '#4338CA': '#BE185D',
      '#EEF2FF': '#FCE7F3',
      '#A5B4FC': '#F9A8D4',
      '#F7F8FC': '#FFF7FB',
      '#EEF1F7': '#FCE9F3',
      '#0B0F19': '#0D0614',
      '#131A2A': '#180D24',
      '#1B2438': '#231434',
      '#172033': '#1E102C',
    },
  },
  {
    id: 'forest-sage',
    name: 'Botanical Sage',
    subtitle: 'Organic leaf green & warm paper',
    swatches: ['#15803D', '#F7FEE7', '#14532D', '#0A150E'],
    overrides: {
      '#4F46E5': '#15803D',
      '#6366F1': '#16A34A',
      '#4338CA': '#166534',
      '#EEF2FF': '#DCFCE7',
      '#A5B4FC': '#86EFAC',
      '#F7F8FC': '#F7FBF6',
      '#EEF1F7': '#EBF3EA',
      '#0B0F19': '#0A150E',
      '#131A2A': '#112117',
      '#1B2438': '#192F21',
      '#172033': '#15281C',
    },
  },
  {
    id: 'terracotta-warm',
    name: 'Warm Terracotta',
    subtitle: 'Burnt clay accent & sandstone',
    swatches: ['#C2410C', '#FFF7ED', '#7C2D12', '#1A0E0A'],
    overrides: {
      '#4F46E5': '#C2410C',
      '#6366F1': '#EA580C',
      '#4338CA': '#9A3412',
      '#EEF2FF': '#FFEDD5',
      '#A5B4FC': '#FDBA74',
      '#F7F8FC': '#FFF9F5',
      '#EEF1F7': '#FAEDE3',
      '#0B0F19': '#1A0E0A',
      '#131A2A': '#261510',
      '#1B2438': '#331D16',
      '#172033': '#2C1812',
    },
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    subtitle: 'Champagne gold on pure onyx',
    swatches: ['#CA8A04', '#FEFCE8', '#713F12', '#0A0A0C'],
    overrides: {
      '#4F46E5': '#B45309',
      '#6366F1': '#CA8A04',
      '#4338CA': '#92400E',
      '#EEF2FF': '#FEF9C3',
      '#A5B4FC': '#FDE047',
      '#F7F8FC': '#FEFEF7',
      '#EEF1F7': '#F6F4E4',
      '#0B0F19': '#0A0A0C',
      '#131A2A': '#141418',
      '#1B2438': '#1E1E24',
      '#172033': '#18181D',
    },
  },
]
