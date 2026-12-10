export interface ThreadlyPalette {
  mode: 'light' | 'dark'
  bgCanvas: string
  bgCanvasToken: string
  surfacePrimary: string
  surfacePrimaryToken: string
  surfaceSecondary: string
  surfaceSecondaryToken: string
  surfaceElevated: string
  surfaceElevatedToken: string
  brandPrimary: string
  brandPrimaryToken: string
  brandSoft: string
  brandSoftToken: string
  brandOnPrimary: string
  brandOnPrimaryToken: string
  bubbleIncoming: string
  bubbleIncomingToken: string
  bubbleOutgoing: string
  bubbleOutgoingToken: string
  threadAccentBg: string
  threadAccentBgToken: string
  threadAccentText: string
  threadAccentTextToken: string
  textPrimary: string
  textPrimaryToken: string
  textSecondary: string
  textSecondaryToken: string
  textTertiary: string
  textTertiaryToken: string
  borderHairline: string
  borderHairlineToken: string
  statusOnline: string
  statusOnlineToken: string
  statusDanger: string
  statusDangerToken: string
  statusWarning: string
  statusWarningToken: string
  navBarBg: string
  navBarBgToken: string
}

export const LIGHT_PALETTE: ThreadlyPalette = {
  mode: 'light',
  bgCanvas: '#FFFFFF',
  bgCanvasToken: 'Bg / Primary Light',
  surfacePrimary: '#F7F8FC',
  surfacePrimaryToken: 'Surface / Subtle Light',
  surfaceSecondary: '#EEF1F7',
  surfaceSecondaryToken: 'Surface / Input Light',
  surfaceElevated: '#FFFFFF',
  surfaceElevatedToken: 'Surface / Card Light',
  brandPrimary: '#4F46E5',
  brandPrimaryToken: 'Brand / Thread Indigo',
  brandSoft: 'rgba(79, 70, 229, 0.10)',
  brandSoftToken: 'Brand / Indigo Soft (10%)',
  brandOnPrimary: '#FFFFFF',
  brandOnPrimaryToken: 'Text / On Brand',
  bubbleIncoming: '#F1F4F9',
  bubbleIncomingToken: 'Bubble / Incoming Light',
  bubbleOutgoing: '#4F46E5',
  bubbleOutgoingToken: 'Bubble / Outgoing Indigo',
  threadAccentBg: '#EEF2FF',
  threadAccentBgToken: 'Thread / Pill Bg Light',
  threadAccentText: '#4338CA',
  threadAccentTextToken: 'Thread / Pill Text Light',
  textPrimary: '#0F172A',
  textPrimaryToken: 'Text / Primary Ink',
  textSecondary: '#475569',
  textSecondaryToken: 'Text / Secondary Slate',
  textTertiary: '#94A3B8',
  textTertiaryToken: 'Text / Muted Slate',
  borderHairline: 'rgba(15, 23, 42, 0.08)',
  borderHairlineToken: 'Border / Hairline (8%)',
  statusOnline: '#10B981',
  statusOnlineToken: 'Semantic / Online Green',
  statusDanger: '#EF4444',
  statusDangerToken: 'Semantic / Alert Red',
  statusWarning: '#F59E0B',
  statusWarningToken: 'Semantic / Pinned Amber',
  navBarBg: 'rgba(255, 255, 255, 0.94)',
  navBarBgToken: 'Nav / Translucent Light (94%)',
}

export const DARK_PALETTE: ThreadlyPalette = {
  mode: 'dark',
  bgCanvas: '#0B0F19',
  bgCanvasToken: 'Bg / Primary Dark',
  surfacePrimary: '#131A2A',
  surfacePrimaryToken: 'Surface / Subtle Dark',
  surfaceSecondary: '#1B2438',
  surfaceSecondaryToken: 'Surface / Input Dark',
  surfaceElevated: '#172033',
  surfaceElevatedToken: 'Surface / Card Dark',
  brandPrimary: '#6366F1',
  brandPrimaryToken: 'Brand / Thread Indigo Dark',
  brandSoft: 'rgba(99, 102, 241, 0.18)',
  brandSoftToken: 'Brand / Indigo Soft Dark (18%)',
  brandOnPrimary: '#FFFFFF',
  brandOnPrimaryToken: 'Text / On Brand',
  bubbleIncoming: '#1B2438',
  bubbleIncomingToken: 'Bubble / Incoming Dark',
  bubbleOutgoing: '#4F46E5',
  bubbleOutgoingToken: 'Bubble / Outgoing Indigo',
  threadAccentBg: 'rgba(99, 102, 241, 0.16)',
  threadAccentBgToken: 'Thread / Pill Bg Dark (16%)',
  threadAccentText: '#A5B4FC',
  threadAccentTextToken: 'Thread / Pill Text Dark',
  textPrimary: '#F8FAFC',
  textPrimaryToken: 'Text / Primary Dark',
  textSecondary: '#94A3B8',
  textSecondaryToken: 'Text / Secondary Dark',
  textTertiary: '#64748B',
  textTertiaryToken: 'Text / Muted Dark',
  borderHairline: 'rgba(248, 250, 252, 0.09)',
  borderHairlineToken: 'Border / Hairline Dark (9%)',
  statusOnline: '#10B981',
  statusOnlineToken: 'Semantic / Online Green',
  statusDanger: '#F87171',
  statusDangerToken: 'Semantic / Alert Red Dark',
  statusWarning: '#FBBF24',
  statusWarningToken: 'Semantic / Pinned Amber Dark',
  navBarBg: 'rgba(11, 15, 25, 0.92)',
  navBarBgToken: 'Nav / Translucent Dark (92%)',
}

export const TYPE_SCALE = {
  brandTitle: {
    token: 'Display / Brand Title',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  screenTitle: {
    token: 'Title / Screen Header',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontSize: 18,
    fontWeight: 700,
    lineHeight: 24,
    letterSpacing: -0.25,
  },
  titleMedium: {
    token: 'Title / Row Name',
    fontFamily: "'Inter', sans-serif",
    fontSize: 15,
    fontWeight: 600,
    lineHeight: 20,
    letterSpacing: -0.15,
  },
  bodyMessage: {
    token: 'Body / Message',
    fontFamily: "'Inter', sans-serif",
    fontSize: 14.5,
    fontWeight: 400,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  bodyPreview: {
    token: 'Body / Preview',
    fontFamily: "'Inter', sans-serif",
    fontSize: 13.5,
    fontWeight: 400,
    lineHeight: 18,
    letterSpacing: 0,
  },
  labelMedium: {
    token: 'Label / Chip & Button',
    fontFamily: "'Inter', sans-serif",
    fontSize: 13,
    fontWeight: 600,
    lineHeight: 16,
    letterSpacing: 0,
  },
  caption: {
    token: 'Caption / Timestamp',
    fontFamily: "'Inter', sans-serif",
    fontSize: 11.5,
    fontWeight: 500,
    lineHeight: 14,
    letterSpacing: 0.1,
  },
  badge: {
    token: 'Micro / Badge Count',
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 700,
    lineHeight: 12,
    letterSpacing: 0.1,
  },
} as const
