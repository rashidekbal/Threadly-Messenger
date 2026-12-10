import React from 'react'
import {
  ArrowLeft,
  Bluetooth,
  Check,
  ChevronDown,
  Hand,
  Headphones,
  LayoutGrid,
  Link2,
  Lock,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  Palette,
  Phone,
  PhoneOff,
  Radio,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
  Users,
  Video,
  VideoOff,
  Volume2,
  Wifi,
} from 'lucide-react'
import {
  AvatarCircle,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

function VoiceWaveSvg({
  id,
  activeColor = '#818CF8',
  colorToken = 'Brand / Indigo Highlight',
  heights = [8, 16, 11, 18, 9],
}: {
  id: string
  activeColor?: string
  colorToken?: string
  heights?: number[]
}) {
  return (
    <div
      {...inspectAttrs({
        id,
        name: 'Active Voice Equalizer SVG',
        role: 'icon',
        colorToken,
        sizeHint: `${heights.length * 5} × 20 dp`,
      })}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 2.5, height: 20 }}
    >
      {heights.map((h, idx) => (
        <span
          key={idx}
          style={{
            width: 3,
            height: h,
            borderRadius: 999,
            backgroundColor: activeColor,
            display: 'block',
          }}
        />
      ))}
    </div>
  )
}

function CallTopBar({
  artboardId,
  palette: p,
  title,
  subtitle,
  rightAction,
}: {
  artboardId: string
  palette: ThreadlyPalette
  title: string
  subtitle: string
  rightAction?: React.ReactNode
}) {
  const isDark = p.mode === 'dark'
  const glassBtnBg = isDark ? 'rgba(248, 250, 252, 0.10)' : 'rgba(15, 23, 42, 0.06)'
  const glassBtnToken = isDark ? 'Call / Glass Button Dark (10%)' : 'Call / Glass Button Light (6%)'

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-top-hud`,
        name: 'Call Header HUD',
        role: 'row',
        sizeHint: 'fillMaxWidth × 54 dp',
      })}
      style={{
        height: 54,
        paddingLeft: 14,
        paddingRight: 14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        zIndex: 2,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${artboardId}-min-btn`,
          name: 'Minimize Call Button',
          role: 'button',
          bgToken: glassBtnToken,
          sizeHint: '38 × 38 dp',
        })}
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          backgroundColor: glassBtnBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ChevronDown size={20} strokeWidth={2} color={p.textPrimary} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <div
          {...inspectAttrs({
            id: `${artboardId}-e2ee-pill`,
            name: 'E2EE Encrypted Pill',
            role: 'badge',
            bgToken: isDark ? 'Call / E2EE Dark (14%)' : 'Call / E2EE Light (12%)',
            sizeHint: 'wrapContent × 22 dp',
          })}
          style={{
            paddingLeft: 10,
            paddingRight: 10,
            height: 22,
            borderRadius: 999,
            backgroundColor: isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.12)',
            border: `1px solid ${isDark ? 'rgba(16, 185, 129, 0.28)' : 'rgba(5, 150, 105, 0.28)'}`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Lock size={11} strokeWidth={2.2} color={isDark ? '#34D399' : '#059669'} />
          <SpecText
            id={`${artboardId}-e2ee-text`}
            name="Call Security Subtitle"
            variant="caption"
            color={isDark ? '#A7F3D0' : '#047857'}
            colorToken={p.statusOnlineToken}
          >
            {subtitle}
          </SpecText>
        </div>
        <SpecText
          id={`${artboardId}-call-title`}
          name="Call Title"
          variant="caption"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          {title}
        </SpecText>
      </div>

      {rightAction ?? (
        <div
          {...inspectAttrs({
            id: `${artboardId}-add-peer-btn`,
            name: 'Add Participant Button',
            role: 'button',
            bgToken: glassBtnToken,
            sizeHint: '38 × 38 dp',
          })}
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: glassBtnBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <UserPlus size={18} strokeWidth={2} color={p.textPrimary} />
        </div>
      )}
    </div>
  )
}

interface DockButtonSpec {
  id: string
  label: string
  icon: React.ReactNode
  active?: boolean
  danger?: boolean
}

function CallControlDock({
  artboardId,
  palette: p,
  buttons,
  forceDarkOverlay = false,
}: {
  artboardId: string
  palette: ThreadlyPalette
  buttons: DockButtonSpec[]
  forceDarkOverlay?: boolean
}) {
  const isDark = forceDarkOverlay || p.mode === 'dark'
  const dockBg = isDark ? 'rgba(23, 32, 51, 0.90)' : 'rgba(255, 255, 255, 0.94)'
  const dockToken = isDark ? 'Call / Translucent Dock Dark (90%)' : 'Call / Translucent Dock Light (94%)'

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-dock`,
        name: 'Call Action Dock',
        role: 'surface',
        bgToken: dockToken,
        borderToken: p.borderHairlineToken,
        elevationDp: '10',
        sizeHint: 'fillMaxWidth × 92 dp',
      })}
      style={{
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 8,
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 12,
        paddingBottom: 12,
        borderRadius: 26,
        backgroundColor: dockBg,
        border: `1px solid ${isDark ? 'rgba(248, 250, 252, 0.10)' : 'rgba(15, 23, 42, 0.08)'}`,
        boxShadow: isDark ? undefined : '0 10px 28px rgba(15, 23, 42, 0.10)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        flexShrink: 0,
        zIndex: 3,
      }}
    >
      {buttons.map((b) => {
        const bg = b.danger
          ? '#EF4444'
          : b.active
            ? isDark
              ? '#F8FAFC'
              : p.brandPrimary
            : isDark
              ? 'rgba(248, 250, 252, 0.12)'
              : p.surfaceSecondary
        const bgToken = b.danger
          ? 'Semantic / Alert Red'
          : b.active
            ? isDark
              ? 'Call / Active Toggle White'
              : p.brandPrimaryToken
            : isDark
              ? 'Call / Idle Control Dark (12%)'
              : p.surfaceSecondaryToken
        return (
          <div
            key={b.id}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}
          >
            <div
              {...inspectAttrs({
                id: `${artboardId}-dock-${b.id}`,
                name: `${b.label} Control Button`,
                role: 'button',
                bgToken,
                sizeHint: b.danger ? '54 × 54 dp' : '48 × 48 dp',
              })}
              style={{
                width: b.danger ? 54 : 48,
                height: b.danger ? 54 : 48,
                borderRadius: 999,
                backgroundColor: bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {b.icon}
            </div>
            <SpecText
              id={`${artboardId}-dock-${b.id}-lbl`}
              name={`${b.label} Label`}
              variant="badge"
              color={
                b.danger
                  ? isDark
                    ? '#FCA5A5'
                    : '#DC2626'
                  : isDark
                    ? '#CBD5E1'
                    : p.textSecondary
              }
              colorToken={b.danger ? p.statusDangerToken : p.textSecondaryToken}
            >
              {b.label}
            </SpecText>
          </div>
        )
      })}
    </div>
  )
}

function VideoSilhouetteBackdrop({
  id,
  tintTop,
  tintBottom,
  accent,
}: {
  id: string
  tintTop: string
  tintBottom: string
  accent: string
}) {
  return (
    <svg
      id={id}
      viewBox="0 0 200 260"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tintTop} />
          <stop offset="100%" stopColor={tintBottom} />
        </linearGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#${id}-grad)`} />
      <circle cx="100" cy="86" r="34" fill={accent} fillOpacity="0.28" />
      <path d="M36 250 C36 178, 164 178, 164 250 Z" fill={accent} fillOpacity="0.24" />
    </svg>
  )
}

function TogglePill({
  id,
  on,
  palette,
}: {
  id: string
  on: boolean
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id,
        name: on ? 'Switch On' : 'Switch Off',
        role: 'button',
        bgToken: on ? palette.brandPrimaryToken : palette.surfaceSecondaryToken,
        sizeHint: '44 × 24 dp',
      })}
      style={{
        width: 44,
        height: 24,
        borderRadius: 999,
        backgroundColor: on ? palette.brandPrimary : palette.surfaceSecondary,
        padding: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.22)',
        }}
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// 1. Incoming Call Screen (Light & Dark)
// ---------------------------------------------------------------------------
function CallIncomingBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Call / Incoming (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div
        {...inspectAttrs({
          id: `${artboardId}-ambient-canvas`,
          name: 'Incoming Call Ambient Backdrop',
          role: 'container',
          bgToken: isDark ? 'Call / Radial Slate Dark' : 'Call / Soft Indigo Light',
          sizeHint: '390 × 844 dp',
        })}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: isDark
            ? 'linear-gradient(180deg, #0B0F19 0%, #151F38 55%, #0F172A 100%)'
            : 'linear-gradient(180deg, #FFFFFF 0%, #EEF2FF 55%, #F8FAFC 100%)',
        }}
      >
        <StatusBar artboardId={artboardId} palette={p} translucent />

        <div style={{ paddingTop: 12, display: 'flex', justifyContent: 'center' }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-badge`,
              name: 'Incoming Call Type Badge',
              role: 'badge',
              bgToken: p.threadAccentBgToken,
              sizeHint: 'wrapContent × 26 dp',
            })}
            style={{
              height: 26,
              paddingLeft: 12,
              paddingRight: 12,
              borderRadius: 999,
              backgroundColor: p.threadAccentBg,
              border: `1px solid ${isDark ? 'rgba(165, 180, 252, 0.28)' : 'rgba(79, 70, 229, 0.18)'}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Lock size={12} strokeWidth={2.2} color={p.threadAccentText} />
            <SpecText
              id={`${artboardId}-badge-txt`}
              name="Encrypted Call Badge Text"
              variant="caption"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
            >
              Threadly Audio Call • E2EE
            </SpecText>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 24,
            paddingRight: 24,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${artboardId}-pulse-wrap`,
              name: 'Ringing Pulse Halo Container',
              role: 'container',
              sizeHint: '188 × 188 dp',
            })}
            style={{
              width: 188,
              height: 188,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            <svg viewBox="0 0 188 188" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <circle cx="94" cy="94" r="91" fill="none" stroke={p.brandPrimary} strokeOpacity="0.20" strokeWidth="1.5" />
              <circle cx="94" cy="94" r="73" fill="none" stroke={p.brandPrimary} strokeOpacity="0.38" strokeWidth="2" />
            </svg>
            <AvatarCircle
              id={`${artboardId}-caller-avatar`}
              name="Caller Avatar"
              initials="ML"
              bgColor="#4F46E5"
              bgToken="Avatar / Indigo"
              size={108}
              palette={p}
            />
          </div>

          <SpecText
            id={`${artboardId}-caller-name`}
            name="Caller Name"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontSize: 26, lineHeight: '32px' }}
          >
            Maya Lin
          </SpecText>
          <SpecText
            id={`${artboardId}-caller-handle`}
            name="Caller Handle & State"
            variant="bodyMessage"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ marginTop: 6 }}
          >
            @maya.lin • Incoming audio call...
          </SpecText>

          <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
            {[
              { id: 'msg', label: 'Message', icon: <MessageSquare size={15} color={p.textPrimary} /> },
              { id: 'silence', label: 'Silence', icon: <MicOff size={15} color={p.textPrimary} /> },
              { id: 'video', label: 'Answer Video', icon: <Video size={15} color={p.brandPrimary} /> },
            ].map((q) => (
              <div
                key={q.id}
                {...inspectAttrs({
                  id: `${artboardId}-quick-${q.id}`,
                  name: `${q.label} Quick Pill`,
                  role: 'button',
                  bgToken: p.surfaceElevatedToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: 'wrapContent × 36 dp',
                })}
                style={{
                  height: 36,
                  paddingLeft: 12,
                  paddingRight: 12,
                  borderRadius: 999,
                  backgroundColor: isDark ? 'rgba(248, 250, 252, 0.08)' : '#FFFFFF',
                  border: `1px solid ${p.borderHairline}`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {q.icon}
                <SpecText
                  id={`${artboardId}-quick-${q.id}-txt`}
                  name={`${q.label} Pill Text`}
                  variant="caption"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {q.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            paddingLeft: 44,
            paddingRight: 44,
            paddingBottom: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-decline-btn`,
                name: 'Decline Call Button',
                role: 'button',
                bgToken: p.statusDangerToken,
                elevationDp: '8',
                sizeHint: '68 × 68 dp',
              })}
              style={{
                width: 68,
                height: 68,
                borderRadius: 999,
                backgroundColor: '#EF4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(239, 68, 68, 0.30)',
              }}
            >
              <PhoneOff size={26} strokeWidth={2} color="#FFFFFF" />
            </div>
            <SpecText id={`${artboardId}-decline-lbl`} name="Decline Label" variant="bodyPreview" color={p.statusDanger} colorToken={p.statusDangerToken}>
              Decline
            </SpecText>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-accept-btn`,
                name: 'Accept Audio Call Button',
                role: 'button',
                bgToken: p.statusOnlineToken,
                elevationDp: '8',
                sizeHint: '68 × 68 dp',
              })}
              style={{
                width: 68,
                height: 68,
                borderRadius: 999,
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(16, 185, 129, 0.30)',
              }}
            >
              <Phone size={26} strokeWidth={2} color="#FFFFFF" />
            </div>
            <SpecText id={`${artboardId}-accept-lbl`} name="Accept Label" variant="bodyPreview" color={p.statusOnline} colorToken={p.statusOnlineToken}>
              Accept
            </SpecText>
          </div>
        </div>

        <GestureNavBar artboardId={artboardId} palette={p} bgColor="transparent" bgToken="Transparent" />
      </div>
    </PhoneScreen>
  )
}

export function CallIncomingDarkScreen() {
  return <CallIncomingBase artboardId="call-incoming-dark" palette={DARK_PALETTE} />
}
export function CallIncomingLightScreen() {
  return <CallIncomingBase artboardId="call-incoming-light" palette={LIGHT_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Active 1:1 Audio Call Screen (Light & Dark, Customized Style)
// ---------------------------------------------------------------------------
function CallActiveAudioBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Call / Active 1:1 Audio (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: isDark
            ? 'linear-gradient(180deg, #0B0F19 0%, #161E35 55%, #0B0F19 100%)'
            : 'linear-gradient(180deg, #FFFFFF 0%, #F1F5FF 55%, #F8FAFC 100%)',
        }}
      >
        <StatusBar artboardId={artboardId} palette={p} translucent />
        <CallTopBar
          artboardId={artboardId}
          palette={p}
          title="1:1 Audio • Indigo Aurora"
          subtitle="End-to-end encrypted"
          rightAction={
            <div
              {...inspectAttrs({
                id: `${artboardId}-customize-shortcut`,
                name: 'Customize Call Screen Button',
                role: 'button',
                bgToken: p.threadAccentBgToken,
                sizeHint: '38 × 38 dp',
              })}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: p.threadAccentBg,
                border: `1px solid ${isDark ? 'rgba(165, 180, 252, 0.30)' : 'rgba(79, 70, 229, 0.20)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Palette size={18} strokeWidth={2} color={p.threadAccentText} />
            </div>
          }
        />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 24,
            paddingRight: 24,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${artboardId}-avatar-ring`,
              name: 'Active Speaker Indigo Ring',
              role: 'container',
              borderToken: p.brandPrimaryToken,
              sizeHint: '140 × 140 dp',
            })}
            style={{
              width: 140,
              height: 140,
              borderRadius: 999,
              border: `3px solid ${p.brandPrimary}`,
              padding: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 36px ${isDark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(79, 70, 229, 0.16)'}`,
              marginBottom: 18,
            }}
          >
            <AvatarCircle
              id={`${artboardId}-peer-avatar`}
              name="Maya Lin Avatar"
              initials="ML"
              bgColor="#4F46E5"
              bgToken="Avatar / Indigo"
              size={122}
              palette={p}
            />
          </div>

          <SpecText
            id={`${artboardId}-peer-name`}
            name="Peer Name"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontSize: 25, lineHeight: '30px' }}
          >
            Maya Lin
          </SpecText>

          <SpecText
            id={`${artboardId}-timer`}
            name="Elapsed Call Timer"
            variant="titleMedium"
            color={p.threadAccentText}
            colorToken={p.threadAccentTextToken}
            style={{ marginTop: 6, fontVariantNumeric: 'tabular-nums' }}
          >
            04:28
          </SpecText>

          <div
            {...inspectAttrs({
              id: `${artboardId}-quality-chip`,
              name: 'Audio Codec & Quality Chip',
              role: 'badge',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'wrapContent × 34 dp',
            })}
            style={{
              marginTop: 18,
              height: 34,
              paddingLeft: 12,
              paddingRight: 14,
              borderRadius: 999,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <VoiceWaveSvg
              id={`${artboardId}-wave-svg`}
              activeColor={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              heights={[7, 14, 10, 16, 8]}
            />
            <SpecText id={`${artboardId}-codec-txt`} name="Codec Quality Label" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              HD Opus • 48 kHz • Voice Clarity
            </SpecText>
          </div>

          <div
            {...inspectAttrs({
              id: `${artboardId}-route-card`,
              name: 'Active Audio Output Strip',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'wrapContent × 38 dp',
            })}
            style={{
              marginTop: 12,
              height: 38,
              paddingLeft: 14,
              paddingRight: 14,
              borderRadius: 12,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Bluetooth size={15} strokeWidth={2} color={p.statusOnline} />
            <SpecText id={`${artboardId}-route-txt`} name="Audio Route Text" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Bluetooth: Pixel Buds Pro • ANC On
            </SpecText>
          </div>
        </div>

        <CallControlDock
          artboardId={artboardId}
          palette={p}
          buttons={[
            { id: 'speaker', label: 'Speaker', icon: <Volume2 size={21} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'video', label: 'Video', icon: <Video size={21} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'mute', label: 'Mute', icon: <Mic size={21} strokeWidth={2} color={p.textPrimary} /> },
            {
              id: 'fx',
              label: 'Audio FX',
              active: true,
              icon: <SlidersHorizontal size={20} strokeWidth={2} color={isDark ? '#0F172A' : '#FFFFFF'} />,
            },
            { id: 'end', label: 'End', danger: true, icon: <PhoneOff size={22} strokeWidth={2} color="#FFFFFF" /> },
          ]}
        />
        <GestureNavBar artboardId={artboardId} palette={p} bgColor="transparent" bgToken="Transparent" />
      </div>
    </PhoneScreen>
  )
}

export function CallActiveAudioDarkScreen() {
  return <CallActiveAudioBase artboardId="call-audio-active-dark" palette={DARK_PALETTE} />
}
export function CallActiveAudioLightScreen() {
  return <CallActiveAudioBase artboardId="call-audio-active-light" palette={LIGHT_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. Customize Audio Call Screen UI (Light & Dark)
// ---------------------------------------------------------------------------
function CallCustomizeLayoutBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const themes = [
    { id: 'aurora', label: 'Indigo Aurora', top: '#312E81', bot: '#1E1B4B', active: true },
    { id: 'clean', label: 'Clean Surface', top: '#E0E7FF', bot: '#F8FAFC', active: false },
    { id: 'oled', label: 'OLED Black', top: '#090D16', bot: '#020617', active: false },
    { id: 'weave', label: 'Thread Weave', top: '#134E4A', bot: '#0F172A', active: false },
  ]
  const visualizers = ['Equalizer Bars', 'Pulse Rings', 'Minimal Halo', 'Hidden']
  const hudItems = [
    { id: 'codec', label: 'Show HD Opus Codec Chip', sub: '48 kHz bitrate & preset pill', on: true },
    { id: 'route', label: 'Show Output Route Banner', sub: 'Bluetooth / ANC quick indicator', on: true },
    { id: 'largeav', label: 'Hero Avatar Mode (140 dp)', sub: 'Enlarge caller portrait during 1:1', on: true },
    { id: 'blur', label: 'Glass Blur Control Dock', sub: 'Translucent pill behind call buttons', on: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Calls / Customize Call Screen (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'Customize Call Screen Header',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 54 dp',
        })}
        style={{
          height: 54,
          paddingLeft: 14,
          paddingRight: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} strokeWidth={2} color={p.textPrimary} />
          <SpecText id={`${artboardId}-title`} name="Screen Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Customize Call Screen
          </SpecText>
        </div>
        <SpecText id={`${artboardId}-apply`} name="Apply CTA" variant="bodyPreview" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 700 }}>
          Apply
        </SpecText>
      </div>

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          overflowY: 'auto',
        }}
      >
        {/* Live Mini Preview of Customized Audio Call Screen */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-live-preview`,
            name: 'Customized Audio Call Mini Preview',
            role: 'surface',
            bgToken: 'Call / Indigo Aurora Preview',
            borderToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × 176 dp',
          })}
          style={{
            height: 176,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 55%, #0F172A 100%)',
            border: `1.5px solid ${p.brandPrimary}`,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <SpecText id={`${artboardId}-prev-badge`} name="Preview Label" variant="badge" color="#C7D2FE">
              LIVE PREVIEW
            </SpecText>
            <SpecText id={`${artboardId}-prev-time`} name="Preview Timer" variant="badge" color="#A7F3D0">
              04:28 • E2EE
            </SpecText>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ padding: 3, borderRadius: 999, border: '2px solid #818CF8' }}>
              <AvatarCircle id={`${artboardId}-prev-av`} name="Preview Avatar" initials="ML" bgColor="#4F46E5" size={56} palette={DARK_PALETTE} />
            </div>
            <div>
              <SpecText id={`${artboardId}-prev-name`} name="Preview Caller" variant="titleMedium" color="#FFFFFF">
                Maya Lin
              </SpecText>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <VoiceWaveSvg id={`${artboardId}-prev-wave`} activeColor="#A5B4FC" heights={[6, 12, 8, 13]} />
                <SpecText id={`${artboardId}-prev-codec`} name="Preview Codec" variant="badge" color="#CBD5E1">
                  Opus 48 kHz
                </SpecText>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {[Volume2, Video, Mic, SlidersHorizontal, PhoneOff].map((Icon, i) => (
              <div
                key={i}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: i === 4 ? '#EF4444' : 'rgba(248,250,252,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={13} color="#FFFFFF" />
              </div>
            ))}
          </div>
        </div>

        {/* Screen Backdrop Theme */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-themes-card`,
            name: 'Call Screen Backdrop Section',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <SpecText id={`${artboardId}-themes-hdr`} name="Backdrop Theme Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Audio Call Backdrop Style
          </SpecText>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {themes.map((t) => (
              <div
                key={t.id}
                {...inspectAttrs({
                  id: `${artboardId}-th-${t.id}`,
                  name: `${t.label} Backdrop Swatch`,
                  role: 'button',
                  borderToken: t.active ? p.brandPrimaryToken : p.borderHairlineToken,
                  sizeHint: '76 × 72 dp',
                })}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}
              >
                <div
                  style={{
                    width: '100%',
                    height: 52,
                    borderRadius: 12,
                    background: `linear-gradient(160deg, ${t.top}, ${t.bot})`,
                    border: t.active ? `2px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {t.active && <Check size={16} strokeWidth={2.5} color="#FFFFFF" />}
                </div>
                <SpecText id={`${artboardId}-th-lbl-${t.id}`} name="Theme Label" variant="badge" color={t.active ? p.brandPrimary : p.textSecondary} colorToken={t.active ? p.brandPrimaryToken : p.textSecondaryToken} style={{ textAlign: 'center' }}>
                  {t.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Visualizer Style */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-viz-card`,
            name: 'Voice Visualizer Selector',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <SpecText id={`${artboardId}-viz-hdr`} name="Visualizer Style Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Voice Visualizer Style
          </SpecText>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {visualizers.map((v, idx) => {
              const sel = idx === 0
              return (
                <div
                  key={v}
                  {...inspectAttrs({
                    id: `${artboardId}-viz-${idx}`,
                    name: `${v} Chip`,
                    role: 'button',
                    bgToken: sel ? p.threadAccentBgToken : p.surfacePrimaryToken,
                    borderToken: sel ? p.brandPrimaryToken : p.borderHairlineToken,
                    sizeHint: '164 × 36 dp',
                  })}
                  style={{
                    height: 36,
                    borderRadius: 10,
                    padding: '0 10px',
                    backgroundColor: sel ? p.threadAccentBg : p.surfacePrimary,
                    border: sel ? `1.5px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <SpecText id={`${artboardId}-viz-lbl-${idx}`} name={v} variant="caption" color={sel ? p.threadAccentText : p.textPrimary} colorToken={sel ? p.threadAccentTextToken : p.textPrimaryToken}>
                    {v}
                  </SpecText>
                  {sel && <Check size={14} strokeWidth={2.4} color={p.brandPrimary} />}
                </div>
              )
            })}
          </div>
        </div>

        {/* HUD Toggles */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-hud-card`,
            name: 'Visible HUD Elements List',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {hudItems.map((h, i) => (
            <div
              key={h.id}
              style={{
                padding: '10px 12px',
                borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div>
                <SpecText id={`${artboardId}-hud-t-${h.id}`} name={h.label} variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {h.label}
                </SpecText>
                <SpecText id={`${artboardId}-hud-s-${h.id}`} name="HUD Option Detail" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {h.sub}
                </SpecText>
              </div>
              <TogglePill id={`${artboardId}-hud-sw-${h.id}`} on={h.on} palette={p} />
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function CallCustomizeLayoutLightScreen() {
  return <CallCustomizeLayoutBase artboardId="call-customize-light" palette={LIGHT_PALETTE} />
}
export function CallCustomizeLayoutDarkScreen() {
  return <CallCustomizeLayoutBase artboardId="call-customize-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Active 1:1 Video Call Screen (Light & Dark Chrome)
// ---------------------------------------------------------------------------
function CallActiveVideoBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Call / Active 1:1 Video (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div
        {...inspectAttrs({
          id: `${artboardId}-video-stage`,
          name: 'Remote Peer Video Feed Stage',
          role: 'container',
          bgToken: isDark ? 'Call / Video Stage Dark' : 'Call / Video Stage Soft Light',
          sizeHint: '390 × 844 dp',
        })}
        style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: isDark ? '#0F172A' : '#E2E8F0',
          overflow: 'hidden',
        }}
      >
        <VideoSilhouetteBackdrop
          id={`${artboardId}-remote-feed`}
          tintTop={isDark ? '#1E293B' : '#CBD5E1'}
          tintBottom={isDark ? '#090D16' : '#94A3B8'}
          accent="#6366F1"
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <StatusBar artboardId={artboardId} palette={p} translucent />
          <CallTopBar
            artboardId={artboardId}
            palette={p}
            title="Maya Lin • 06:14"
            subtitle="HD 1080p • E2EE"
            rightAction={
              <div
                {...inspectAttrs({
                  id: `${artboardId}-signal-pill`,
                  name: 'Video Quality Signal Pill',
                  role: 'badge',
                  bgToken: p.surfaceElevatedToken,
                  sizeHint: '64 × 32 dp',
                })}
                style={{
                  height: 32,
                  paddingLeft: 10,
                  paddingRight: 10,
                  borderRadius: 999,
                  backgroundColor: isDark ? 'rgba(15, 23, 42, 0.55)' : 'rgba(255, 255, 255, 0.85)',
                  border: `1px solid ${p.borderHairline}`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Wifi size={14} strokeWidth={2} color={p.statusOnline} />
                <SpecText id={`${artboardId}-signal-txt`} name="FPS Text" variant="badge" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  60fps
                </SpecText>
              </div>
            }
          />
        </div>

        <div style={{ position: 'relative', flex: 1, zIndex: 2 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-pip-card`,
              name: 'Self-View PiP Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              elevationDp: '12',
              sizeHint: '104 × 148 dp',
            })}
            style={{
              position: 'absolute',
              right: 16,
              bottom: 14,
              width: 104,
              height: 148,
              borderRadius: 18,
              overflow: 'hidden',
              backgroundColor: '#1E293B',
              border: '2px solid rgba(255, 255, 255, 0.72)',
              boxShadow: '0 12px 28px rgba(2, 6, 23, 0.40)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 8,
            }}
          >
            <VideoSilhouetteBackdrop id={`${artboardId}-self-feed`} tintTop="#312E81" tintBottom="#1E1B4B" accent="#A5B4FC" />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ width: 24, height: 24, borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RotateCcw size={12} strokeWidth={2.2} color="#F8FAFC" />
              </div>
            </div>
            <SpecText id={`${artboardId}-pip-lbl`} name="Self PiP Name" variant="badge" color="#F8FAFC" style={{ position: 'relative' }}>
              You
            </SpecText>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <CallControlDock
            artboardId={artboardId}
            palette={p}
            buttons={[
              { id: 'flip', label: 'Flip', icon: <RotateCcw size={20} strokeWidth={2} color={p.textPrimary} /> },
              { id: 'cam', label: 'Camera', active: true, icon: <Video size={20} strokeWidth={2} color={isDark ? '#0F172A' : '#FFFFFF'} /> },
              { id: 'speaker', label: 'Speaker', icon: <Volume2 size={20} strokeWidth={2} color={p.textPrimary} /> },
              { id: 'mute', label: 'Mute', icon: <Mic size={20} strokeWidth={2} color={p.textPrimary} /> },
              { id: 'end', label: 'End', danger: true, icon: <PhoneOff size={22} strokeWidth={2} color="#FFFFFF" /> },
            ]}
          />
          <GestureNavBar artboardId={artboardId} palette={p} bgColor="transparent" bgToken="Transparent" />
        </div>
      </div>
    </PhoneScreen>
  )
}

export function CallActiveVideoDarkScreen() {
  return <CallActiveVideoBase artboardId="call-video-active-dark" palette={DARK_PALETTE} />
}
export function CallActiveVideoLightScreen() {
  return <CallActiveVideoBase artboardId="call-video-active-light" palette={LIGHT_PALETTE} />
}

// ---------------------------------------------------------------------------
// 5. Group Audio Call Screen (Light & Dark)
// ---------------------------------------------------------------------------
function CallGroupAudioBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const participants = [
    { id: 'p1', name: 'Maya Lin', initials: 'ML', bg: '#4F46E5', role: 'Speaking', speaking: true, muted: false },
    { id: 'p2', name: 'Arjun Patel', initials: 'AP', bg: '#0D9488', role: 'Listening', speaking: false, muted: false },
    { id: 'p3', name: 'Elena Rostova', initials: 'ER', bg: '#DB2777', role: 'Muted', speaking: false, muted: true },
    { id: 'p4', name: 'Marcus Vance', initials: 'MV', bg: '#D97706', role: 'Muted', speaking: false, muted: true },
    { id: 'p5', name: 'You (Host)', initials: 'YN', bg: '#0284C7', role: 'Mic On', speaking: false, muted: false },
    { id: 'p6', name: 'Noah Kim', initials: 'NK', bg: '#7C3AED', role: 'Connecting', speaking: false, muted: true },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Group Call / Audio (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: isDark ? '#0B0F19' : p.surfacePrimary,
        }}
      >
        <StatusBar artboardId={artboardId} palette={p} translucent />
        <CallTopBar
          artboardId={artboardId}
          palette={p}
          title="Design Guild • 6 on call"
          subtitle="08:42 • Group E2EE"
          rightAction={
            <div
              {...inspectAttrs({
                id: `${artboardId}-audio-cfg-btn`,
                name: 'Group Audio Settings Button',
                role: 'button',
                bgToken: isDark ? 'Call / Glass Button Dark (10%)' : 'Call / Glass Button Light (6%)',
                sizeHint: '38 × 38 dp',
              })}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: isDark ? 'rgba(248, 250, 252, 0.10)' : 'rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SlidersHorizontal size={18} strokeWidth={2} color={p.textPrimary} />
            </div>
          }
        />

        <div
          style={{
            flex: 1,
            padding: '10px 16px 8px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            alignContent: 'start',
          }}
        >
          {participants.map((pt) => (
            <div
              key={pt.id}
              {...inspectAttrs({
                id: `${artboardId}-tile-${pt.id}`,
                name: `${pt.name} Audio Tile`,
                role: 'surface',
                bgToken: pt.speaking ? p.threadAccentBgToken : p.surfaceElevatedToken,
                borderToken: pt.speaking ? p.brandPrimaryToken : p.borderHairlineToken,
                sizeHint: '174 × 154 dp',
              })}
              style={{
                height: 154,
                borderRadius: 20,
                backgroundColor: pt.speaking ? p.threadAccentBg : p.surfaceElevated,
                border: pt.speaking ? `2px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {pt.speaking ? <VoiceWaveSvg id={`${artboardId}-wave-${pt.id}`} activeColor={p.brandPrimary} heights={[6, 13, 9, 15]} /> : <span />}
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: pt.muted ? 'rgba(239, 68, 68, 0.16)' : 'rgba(16, 185, 129, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {pt.muted ? <MicOff size={12} strokeWidth={2.2} color={p.statusDanger} /> : <Mic size={12} strokeWidth={2.2} color={p.statusOnline} />}
                </div>
              </div>

              <AvatarCircle id={`${artboardId}-av-${pt.id}`} name={`${pt.name} Avatar`} initials={pt.initials} bgColor={pt.bg} size={60} palette={p} />

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <SpecText id={`${artboardId}-name-${pt.id}`} name="Participant Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {pt.name}
                </SpecText>
                <SpecText id={`${artboardId}-role-${pt.id}`} name="Participant Status" variant="badge" color={pt.speaking ? p.threadAccentText : p.textSecondary} colorToken={pt.speaking ? p.threadAccentTextToken : p.textSecondaryToken}>
                  {pt.role}
                </SpecText>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '4px 16px 10px', display: 'flex', justifyContent: 'center', gap: 8 }}>
          {[
            { id: 'hand', label: 'Raise Hand', icon: <Hand size={14} color={p.textPrimary} /> },
            { id: 'link', label: 'Invite Link', icon: <Link2 size={14} color={p.brandPrimary} /> },
            { id: 'chat', label: 'Call Chat', icon: <MessageSquare size={14} color={p.textPrimary} /> },
          ].map((a) => (
            <div
              key={a.id}
              {...inspectAttrs({
                id: `${artboardId}-strip-${a.id}`,
                name: `${a.label} Action Pill`,
                role: 'button',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'wrapContent × 32 dp',
              })}
              style={{
                height: 32,
                paddingLeft: 12,
                paddingRight: 12,
                borderRadius: 999,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {a.icon}
              <SpecText id={`${artboardId}-strip-${a.id}-txt`} name={`${a.label} Label`} variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                {a.label}
              </SpecText>
            </div>
          ))}
        </div>

        <CallControlDock
          artboardId={artboardId}
          palette={p}
          buttons={[
            { id: 'speaker', label: 'Speaker', active: true, icon: <Volume2 size={20} strokeWidth={2} color={isDark ? '#0F172A' : '#FFFFFF'} /> },
            { id: 'video', label: 'Video', icon: <Video size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'mute', label: 'Mute', icon: <Mic size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'people', label: 'People', icon: <Users size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'leave', label: 'Leave', danger: true, icon: <PhoneOff size={22} strokeWidth={2} color="#FFFFFF" /> },
          ]}
        />
        <GestureNavBar artboardId={artboardId} palette={p} bgColor="transparent" bgToken="Transparent" />
      </div>
    </PhoneScreen>
  )
}

export function CallGroupAudioDarkScreen() {
  return <CallGroupAudioBase artboardId="call-group-audio-dark" palette={DARK_PALETTE} />
}
export function CallGroupAudioLightScreen() {
  return <CallGroupAudioBase artboardId="call-group-audio-light" palette={LIGHT_PALETTE} />
}

// ---------------------------------------------------------------------------
// 6. Group Video Call Screen (Light & Dark)
// ---------------------------------------------------------------------------
function CallGroupVideoBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const videoTiles = [
    { id: 'v1', name: 'Maya Lin', top: isDark ? '#312E81' : '#C7D2FE', bot: isDark ? '#1E1B4B' : '#A5B4FC', accent: '#6366F1', speaking: true, muted: false },
    { id: 'v2', name: 'Arjun Patel', top: isDark ? '#134E4A' : '#CCFBF1', bot: isDark ? '#042F2E' : '#99F6E4', accent: '#0D9488', speaking: false, muted: false },
    { id: 'v3', name: 'Elena Rostova', top: isDark ? '#4C1D95' : '#EDE9FE', bot: isDark ? '#2E1065' : '#DDD6FE', accent: '#7C3AED', speaking: false, muted: true },
    { id: 'v4', name: 'You (Self)', top: isDark ? '#1E293B' : '#E2E8F0', bot: isDark ? '#0F172A' : '#CBD5E1', accent: '#3B82F6', speaking: false, muted: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Group Call / Video Grid (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: isDark ? '#090D16' : p.surfacePrimary }}>
        <StatusBar artboardId={artboardId} palette={p} translucent />
        <CallTopBar
          artboardId={artboardId}
          palette={p}
          title="Product Sync • 6 joined"
          subtitle="14:05 • HD Grid"
          rightAction={
            <div
              {...inspectAttrs({
                id: `${artboardId}-layout-btn`,
                name: 'Switch Layout Button',
                role: 'button',
                bgToken: isDark ? 'Call / Glass Button Dark (10%)' : 'Call / Glass Button Light (6%)',
                sizeHint: '38 × 38 dp',
              })}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: isDark ? 'rgba(248, 250, 252, 0.10)' : 'rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LayoutGrid size={18} strokeWidth={2} color={p.textPrimary} />
            </div>
          }
        />

        <div
          style={{
            flex: 1,
            padding: '8px 12px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 8,
          }}
        >
          {videoTiles.map((vt) => (
            <div
              key={vt.id}
              {...inspectAttrs({
                id: `${artboardId}-vtile-${vt.id}`,
                name: `${vt.name} Video Tile`,
                role: 'surface',
                bgToken: 'Call / Video Feed Tile',
                borderToken: vt.speaking ? p.brandPrimaryToken : p.borderHairlineToken,
                sizeHint: '179 × 242 dp',
              })}
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                position: 'relative',
                border: vt.speaking ? `2.5px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 10,
              }}
            >
              <VideoSilhouetteBackdrop id={`${artboardId}-feed-${vt.id}`} tintTop={vt.top} tintBottom={vt.bot} accent={vt.accent} />

              <div style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
                {vt.speaking && (
                  <div style={{ padding: '4px 8px', borderRadius: 999, backgroundColor: p.brandPrimary, display: 'inline-flex', alignItems: 'center' }}>
                    <VoiceWaveSvg id={`${artboardId}-vw-${vt.id}`} activeColor="#FFFFFF" heights={[5, 11, 7, 12]} />
                  </div>
                )}
              </div>

              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    height: 26,
                    paddingLeft: 8,
                    paddingRight: 8,
                    borderRadius: 8,
                    backgroundColor: 'rgba(9, 13, 22, 0.65)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  {vt.muted ? <MicOff size={12} strokeWidth={2.2} color="#F87171" /> : <Mic size={12} strokeWidth={2.2} color="#34D399" />}
                  <SpecText id={`${artboardId}-lbl-${vt.id}`} name="Tile Member Name" variant="caption" color="#F8FAFC">
                    {vt.name}
                  </SpecText>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-overflow-strip`,
            name: 'Audio-Only Overflow Strip',
            role: 'row',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 42 dp',
          })}
          style={{
            marginLeft: 12,
            marginRight: 12,
            marginBottom: 8,
            height: 42,
            paddingLeft: 12,
            paddingRight: 12,
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <VideoOff size={15} strokeWidth={2} color={p.textSecondary} />
            <SpecText id={`${artboardId}-overflow-txt`} name="Overflow Members Text" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              +2 listening (Marcus Vance, Noah Kim)
            </SpecText>
          </div>
          <SpecText id={`${artboardId}-overflow-cta`} name="View All CTA" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
            View all
          </SpecText>
        </div>

        <CallControlDock
          artboardId={artboardId}
          palette={p}
          buttons={[
            { id: 'cam', label: 'Camera', active: true, icon: <Video size={20} strokeWidth={2} color={isDark ? '#0F172A' : '#FFFFFF'} /> },
            { id: 'mute', label: 'Mute', icon: <Mic size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'share', label: 'Share', icon: <MonitorUp size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'people', label: 'People (6)', icon: <Users size={20} strokeWidth={2} color={p.textPrimary} /> },
            { id: 'end', label: 'End', danger: true, icon: <PhoneOff size={22} strokeWidth={2} color="#FFFFFF" /> },
          ]}
        />
        <GestureNavBar artboardId={artboardId} palette={p} bgColor="transparent" bgToken="Transparent" />
      </div>
    </PhoneScreen>
  )
}

export function CallGroupVideoDarkScreen() {
  return <CallGroupVideoBase artboardId="call-group-video-dark" palette={DARK_PALETTE} />
}
export function CallGroupVideoLightScreen() {
  return <CallGroupVideoBase artboardId="call-group-video-light" palette={LIGHT_PALETTE} />
}

// ---------------------------------------------------------------------------
// 7. Custom Audio Call Settings Screen (Light & Dark)
// ---------------------------------------------------------------------------
function CallCustomAudioSettingsBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'

  const presets = [
    { id: 'adaptive', title: 'Adaptive', desc: 'Auto switch', active: false },
    { id: 'clarity', title: 'Voice Clarity', desc: 'Crisp speech', active: true },
    { id: 'studio', title: 'Studio HD', desc: '48 kHz raw', active: false },
    { id: 'lowdata', title: 'Low Data', desc: '24 kbps', active: false },
  ]
  const noiseLevels = ['Off', 'Standard', 'Strong AI']
  const outputs = [
    { id: 'earpiece', label: 'Earpiece', active: false },
    { id: 'speaker', label: 'Speaker', active: false },
    { id: 'bt', label: 'Pixel Buds Pro', active: true },
  ]
  const dspToggles = [
    { id: 'aec', title: 'Acoustic Echo Cancellation', sub: 'Suppress room feedback on speakerphone', on: true },
    { id: 'agc', title: 'Auto Gain Control (AGC)', sub: 'Normalize soft and loud speech automatically', on: true },
    { id: 'iso', title: 'Voice Isolation Focus', sub: 'Prioritize near-field voice over background crowd', on: true },
    { id: 'lowbw', title: 'Use Less Data on Cellular', sub: 'Cap Opus audio bitrate to 24 kbps on metered SIM', on: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Calls / Custom Audio Settings (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'Custom Audio Settings Header',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 54 dp',
        })}
        style={{
          height: 54,
          paddingLeft: 14,
          paddingRight: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} strokeWidth={2} color={p.textPrimary} />
          <SpecText id={`${artboardId}-title`} name="Audio Call Settings Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Audio Call Settings
          </SpecText>
        </div>
        <SpecText id={`${artboardId}-reset`} name="Reset Audio Defaults CTA" variant="bodyPreview" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
          Reset
        </SpecText>
      </div>

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          overflowY: 'auto',
        }}
      >
        <div
          {...inspectAttrs({
            id: `${artboardId}-preset-card`,
            name: 'Audio Profile Preset Section',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={15} strokeWidth={2} color={p.brandPrimary} />
              <SpecText id={`${artboardId}-preset-hdr`} name="Profile Header" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Audio Profile Preset
              </SpecText>
            </div>
            <SpecText id={`${artboardId}-codec-tag`} name="Active Codec Tag" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              Opus 48 kHz
            </SpecText>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {presets.map((pr) => (
              <div
                key={pr.id}
                {...inspectAttrs({
                  id: `${artboardId}-preset-${pr.id}`,
                  name: `${pr.title} Preset Card`,
                  role: 'button',
                  bgToken: pr.active ? p.threadAccentBgToken : p.surfacePrimaryToken,
                  borderToken: pr.active ? p.brandPrimaryToken : p.borderHairlineToken,
                  sizeHint: '164 × 52 dp',
                })}
                style={{
                  borderRadius: 12,
                  padding: '8px 10px',
                  backgroundColor: pr.active ? p.threadAccentBg : p.surfacePrimary,
                  border: pr.active ? `1.5px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <SpecText id={`${artboardId}-pr-t-${pr.id}`} name="Preset Name" variant="bodyPreview" color={pr.active ? p.threadAccentText : p.textPrimary} colorToken={pr.active ? p.threadAccentTextToken : p.textPrimaryToken} style={{ fontWeight: 600 }}>
                    {pr.title}
                  </SpecText>
                  <SpecText id={`${artboardId}-pr-d-${pr.id}`} name="Preset Subtitle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                    {pr.desc}
                  </SpecText>
                </div>
                {pr.active && <Check size={15} strokeWidth={2.5} color={p.brandPrimary} />}
              </div>
            ))}
          </div>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-ns-card`,
            name: 'Noise Suppression Level Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <SpecText id={`${artboardId}-ns-title`} name="Noise Suppression Label" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                AI Noise Suppression
              </SpecText>
              <SpecText id={`${artboardId}-ns-sub`} name="Noise Suppression Description" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                Filter fan, traffic & keyboard noise
              </SpecText>
            </div>
            <TogglePill id={`${artboardId}-ns-toggle`} on={true} palette={p} />
          </div>

          <div
            style={{
              height: 34,
              padding: 3,
              borderRadius: 10,
              backgroundColor: p.surfaceSecondary,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 3,
            }}
          >
            {noiseLevels.map((lvl) => {
              const sel = lvl === 'Strong AI'
              return (
                <div
                  key={lvl}
                  style={{
                    borderRadius: 8,
                    backgroundColor: sel ? (isDark ? p.surfaceElevated : p.bgCanvas) : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SpecText id={`${artboardId}-ns-${lvl}-txt`} name={`${lvl} Text`} variant="caption" color={sel ? p.brandPrimary : p.textSecondary} colorToken={sel ? p.brandPrimaryToken : p.textSecondaryToken} style={{ fontWeight: sel ? 600 : 500 }}>
                    {lvl}
                  </SpecText>
                </div>
              )
            })}
          </div>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-gain-card`,
            name: 'Mic Gain and Live Level Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Headphones size={15} strokeWidth={2} color={p.brandPrimary} />
              <SpecText id={`${artboardId}-gain-title`} name="Mic Gain Label" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Mic Input Gain & Routing
              </SpecText>
            </div>
            <SpecText id={`${artboardId}-gain-val`} name="Mic Gain dB Value" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 700 }}>
              +4.0 dB
            </SpecText>
          </div>

          <div style={{ height: 8, borderRadius: 999, backgroundColor: p.surfaceSecondary, position: 'relative', margin: '4px 0' }}>
            <div style={{ width: '64%', height: '100%', borderRadius: 999, backgroundColor: p.brandPrimary }} />
            <div
              style={{
                position: 'absolute',
                left: '64%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 18,
                height: 18,
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: `2.5px solid ${p.brandPrimary}`,
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {outputs.map((out) => (
              <div
                key={out.id}
                style={{
                  height: 28,
                  paddingLeft: 10,
                  paddingRight: 10,
                  borderRadius: 999,
                  backgroundColor: out.active ? p.threadAccentBg : p.surfacePrimary,
                  border: out.active ? `1px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <SpecText id={`${artboardId}-out-${out.id}-txt`} name={`${out.label} Text`} variant="caption" color={out.active ? p.threadAccentText : p.textSecondary} colorToken={out.active ? p.threadAccentTextToken : p.textSecondaryToken}>
                  {out.label}
                </SpecText>
              </div>
            ))}
          </div>

          <div
            style={{
              height: 38,
              paddingLeft: 10,
              paddingRight: 10,
              borderRadius: 10,
              backgroundColor: p.surfacePrimary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <Radio size={15} strokeWidth={2} color={p.statusOnline} />
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 3 }}>
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    flex: 1,
                    height: 8,
                    borderRadius: 2,
                    backgroundColor: idx < 10 ? p.statusOnline : idx < 13 ? p.statusWarning : p.surfaceSecondary,
                    display: 'block',
                  }}
                />
              ))}
            </div>
            <SpecText id={`${artboardId}-test-mic-btn`} name="Test Mic Trigger" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
              Test Mic (-18 dB)
            </SpecText>
          </div>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-dsp-list`,
            name: 'Audio DSP Settings List',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {dspToggles.map((row, idx) => (
            <div
              key={row.id}
              style={{
                padding: '10px 12px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ flex: 1 }}>
                <SpecText id={`${artboardId}-dsp-t-${row.id}`} name="Setting Title" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {row.title}
                </SpecText>
                <SpecText id={`${artboardId}-dsp-s-${row.id}`} name="Setting Subtitle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {row.sub}
                </SpecText>
              </div>
              <TogglePill id={`${artboardId}-dsp-sw-${row.id}`} on={row.on} palette={p} />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, paddingTop: 2 }}>
          <ShieldCheck size={13} color={p.textTertiary} />
          <SpecText id={`${artboardId}-e2ee-note`} name="DSP Local Processing Note" variant="badge" color={p.textTertiary} colorToken={p.textTertiaryToken}>
            All audio DSP runs locally on-device before encryption.
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function CallCustomAudioSettingsLightScreen() {
  return <CallCustomAudioSettingsBase artboardId="call-audio-settings-light" palette={LIGHT_PALETTE} />
}
export function CallCustomAudioSettingsDarkScreen() {
  return <CallCustomAudioSettingsBase artboardId="call-audio-settings-dark" palette={DARK_PALETTE} />
}
