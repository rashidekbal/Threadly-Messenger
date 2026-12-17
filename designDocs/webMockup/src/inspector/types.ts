export type NodeRole =
  | 'screen'
  | 'surface'
  | 'container'
  | 'row'
  | 'column'
  | 'text'
  | 'icon'
  | 'button'
  | 'input'
  | 'avatar'
  | 'badge'
  | 'bubble'
  | 'divider'
  | 'chip'
  | 'nav'
  | 'status-bar'

export interface ParsedColor {
  hex: string
  argb: string
  rgba: string
  r: number
  g: number
  b: number
  alpha: number
  alphaPercent: number
  isTransparent: boolean
  tokenName?: string
}

export interface BoxSpacingDp {
  top: number
  right: number
  bottom: number
  left: number
}

export interface RadiusSpecDp {
  tl: number
  tr: number
  br: number
  bl: number
  uniform: boolean
  summary: string
}

export interface TypographySpec {
  fontFamily: string
  fontSizeSp: number
  fontWeight: string
  fontWeightLabel: string
  fontStyle: string
  lineHeightSp: number
  lineHeightRatio: number
  letterSpacingSp: number
  textAlign: string
  textTransform: string
  textSample: string
  tokenName?: string
  maxLinesHint?: string
}

export interface BorderSpec {
  widthDp: number
  style: string
  color: ParsedColor | null
}

export interface ShadowSpec {
  raw: string
  elevationHintDp?: string
}

export interface BreadcrumbItem {
  id: string
  name: string
  role: NodeRole
}

export interface ExtractedSpec {
  id: string
  name: string
  role: NodeRole
  artboardId: string
  artboardTitle: string
  notes?: string
  sizeHint?: string
  widthDp: number
  heightDp: number
  xDp: number
  yDp: number
  padding: BoxSpacingDp
  margin: BoxSpacingDp
  gapDp: number
  radius: RadiusSpecDp
  background: ParsedColor
  gradientBg?: string
  parentBackground?: ParsedColor
  textColor?: ParsedColor
  elementOpacity: number
  elementOpacityPercent: number
  effectiveOpacityPercent: number
  contrastRatio?: number
  border: BorderSpec
  shadow?: ShadowSpec
  typography?: TypographySpec
  iconSpec?: {
    iconName: string
    sizeDp: number
    strokeWidthDp: number
  }
  breadcrumbs: BreadcrumbItem[]
}

export interface DistanceGuide {
  orientation: 'horizontal' | 'vertical'
  x1: number
  y1: number
  x2: number
  y2: number
  label: string
  extX1?: number
  extY1?: number
  extX2?: number
  extY2?: number
}

export interface LayerNode {
  id: string
  name: string
  role: NodeRole
  children: LayerNode[]
}

export interface ArtboardDefinition {
  id: string
  screenName: string
  stateName: string
  theme: 'light' | 'dark'
  kind?: 'phone' | 'component-sheet'
  widthDp: number
  heightDp: number
  description: string
  render: () => React.ReactNode
}

export interface ScreenFlowSection {
  id: string
  code: string
  title: string
  subtitle: string
  area?: 'screens' | 'components'
  artboards: ArtboardDefinition[]
}

