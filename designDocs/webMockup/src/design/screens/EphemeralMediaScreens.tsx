import {
  ArrowLeft,
  Headphones,
  Image as ImageIcon,
  Mic,
  MoreVertical,
  Pause,
  Phone,
  Play,
  Send,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react'
import {
  AvatarCircle,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DoubleCheckIcon } from '../components/ThreadlyIcons'
import { LIGHT_PALETTE } from '../tokens'

function OneTimeIcon({
  size = 18,
  color = '#4F46E5',
  filled = false,
}: {
  size?: number
  color?: string
  filled?: boolean
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {filled && <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.16" />}
      <path
        d="M12 3a9 9 0 0 1 9 9"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M21 12a9 9 0 0 1-9 9"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="2.5 3.5"
      />
      <path
        d="M12 21a9 9 0 0 1-9-9"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M3 12a9 9 0 0 1 9-9"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="2.5 3.5"
      />
      <path
        d="M10.5 9.5L12.3 8.2V16"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EphemeralVoiceRecordScreen() {
  const abId = 'ephemeral-voice-record'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Ephemeral / Voice Recording (1x)" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top Bar */}
      <div
        style={{
          height: 58,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <AvatarCircle
            id={`${abId}-av`}
            name="Maya Lin"
            initials="ML"
            bgColor="#4F46E5"
            size={36}
            online
            palette={p}
          />
          <div>
            <SpecText
              id={`${abId}-peer`}
              name="Peer Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${abId}-status`}
              name="Online Label"
              variant="caption"
              color={p.statusOnline}
              colorToken={p.statusOnlineToken}
            >
              Online
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Phone size={18} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Chat Stream Context */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              maxWidth: 270,
              padding: '10px 14px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              fontSize: 14,
              lineHeight: '20px',
              color: p.textPrimary,
            }}
          >
            Can you send me the staging access voice note as listen-once?
          </div>

          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: 250,
              padding: '10px 14px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.brandPrimary,
              fontSize: 14,
              lineHeight: '20px',
              color: '#FFFFFF',
            }}
          >
            Recording it right now with 1x listen-once enabled.
          </div>
        </div>

        {/* Tooltip Banner above Recording Dock */}
        <div
          {...inspectAttrs({
            id: `${abId}-tooltip`,
            name: 'Listen-Once Active Tooltip',
            role: 'badge',
            bgToken: p.threadAccentBgToken,
            colorToken: p.threadAccentTextToken,
            sizeHint: 'fillMaxWidth × 34 dp',
          })}
          style={{
            padding: '8px 12px',
            borderRadius: 12,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <OneTimeIcon size={16} color={p.threadAccentText} filled />
          <SpecText
            id={`${abId}-tooltip-txt`}
            name="Listen-Once Tooltip Copy"
            variant="caption"
            color={p.threadAccentText}
            colorToken={p.threadAccentTextToken}
            style={{ fontWeight: 600 }}
          >
            Listen once active · Voice note deletes after playback
          </SpecText>
        </div>
      </div>

      {/* Active In-App Voice Recording Bar with Listen-Once (1) Toggle */}
      <div
        {...inspectAttrs({
          id: `${abId}-rec-dock`,
          name: 'Voice Recording Dock (1x Active)',
          role: 'surface',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 68 dp',
        })}
        style={{
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexShrink: 0,
        }}
      >
        {/* Discard Recording */}
        <div
          {...inspectAttrs({
            id: `${abId}-rec-trash`,
            name: 'Discard Recording Button',
            role: 'button',
            bgToken: 'Semantic / Red Soft',
            sizeHint: '38 × 38 dp',
          })}
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: '#FEE2E2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Trash2 size={17} color={p.statusDanger} />
        </div>

        {/* Waveform + Recording Timer Pill */}
        <div
          {...inspectAttrs({
            id: `${abId}-rec-pill`,
            name: 'Live Recording Waveform Pill',
            role: 'surface',
            bgToken: p.surfaceSecondaryToken,
            sizeHint: 'flex 1 × 42 dp',
          })}
          style={{
            flex: 1,
            height: 42,
            borderRadius: 21,
            backgroundColor: p.surfaceSecondary,
            paddingLeft: 12,
            paddingRight: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-rec-dot`,
              name: 'Recording Red Pulse Dot',
              role: 'badge',
              bgToken: p.statusDangerToken,
              sizeHint: '8 × 8 dp',
            })}
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: p.statusDanger,
              flexShrink: 0,
            }}
          />
          <span
            {...inspectAttrs({
              id: `${abId}-rec-timer`,
              name: 'Recording Duration Timer',
              role: 'text',
              colorToken: p.textPrimaryToken,
              typeToken: 'Mono / Timer',
            })}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              color: p.textPrimary,
            }}
          >
            0:14
          </span>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2.5, height: 18 }}>
            {[6, 12, 16, 9, 15, 11, 7, 17, 13, 8, 15, 10, 14, 8].map((h, i) => (
              <div
                key={i}
                style={{
                  width: 2.5,
                  height: h,
                  borderRadius: 999,
                  backgroundColor: p.brandPrimary,
                }}
              />
            ))}
          </div>
        </div>

        {/* Listen-Once (1) Toggle Chip */}
        <div
          {...inspectAttrs({
            id: `${abId}-1x-toggle`,
            name: 'Listen-Once (1x) Toggle (Active)',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            sizeHint: '38 × 38 dp',
          })}
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <OneTimeIcon size={19} color="#FFFFFF" />
        </div>

        {/* Send Recording */}
        <div
          {...inspectAttrs({
            id: `${abId}-rec-send`,
            name: 'Send Listen-Once Audio CTA',
            role: 'button',
            bgToken: p.statusOnlineToken,
            sizeHint: '40 × 40 dp',
          })}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            backgroundColor: p.statusOnline,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Send size={17} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function EphemeralPreSendScreen() {
  const abId = 'ephemeral-presend'
  const darkBg = '#090D16'

  return (
    <PhoneScreen
      artboardId={abId}
      title="Ephemeral / Pre-Send Media (1x)"
      palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
    >
      <div
        {...inspectAttrs({
          id: `${abId}-canvas`,
          name: 'Media Pre-Send Dark Canvas',
          role: 'surface',
          bgToken: 'Media / Viewer Backdrop',
          sizeHint: '390 × 844 dp',
        })}
        style={{
          flex: 1,
          backgroundColor: darkBg,
          color: '#F8FAFC',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: 14,
        }}
      >
        <StatusBar
          artboardId={abId}
          palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
          translucent
        />

        {/* Top Bar */}
        <div
          style={{
            height: 48,
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.10)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} color="#FFFFFF" />
          </div>
          <span
            {...inspectAttrs({
              id: `${abId}-mode-pill`,
              name: '1x Ephemeral Mode Pill',
              role: 'badge',
              bgToken: 'Brand / Indigo Soft Dark',
            })}
            style={{
              padding: '5px 11px',
              borderRadius: 999,
              backgroundColor: 'rgba(99, 102, 241, 0.24)',
              color: '#C7D2FE',
              fontSize: 12,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <OneTimeIcon size={15} color="#C7D2FE" />
            View &amp; Listen Once Enabled
          </span>
        </div>

        {/* Center Attachments Preview */}
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* View-Once Image Card */}
          <div
            {...inspectAttrs({
              id: `${abId}-img-preview`,
              name: 'View-Once Image Preview Card',
              role: 'surface',
              bgToken: 'Media / Indigo Frame',
              sizeHint: 'fillMaxWidth × 290 dp',
            })}
            style={{
              height: 290,
              borderRadius: 20,
              backgroundColor: '#172033',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                padding: '4px 9px',
                borderRadius: 999,
                backgroundColor: 'rgba(79, 70, 229, 0.90)',
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <OneTimeIcon size={14} color="#FFFFFF" />
              View Once
            </div>
            <ImageIcon size={44} strokeWidth={1.6} color="#818CF8" />
            <SpecText
              id={`${abId}-img-name`}
              name="Image Filename"
              variant="titleMedium"
              color="#F8FAFC"
              colorToken="Text / Primary Dark"
            >
              Architecture_Secret_Key.png
            </SpecText>
            <SpecText
              id={`${abId}-img-dim`}
              name="Image Resolution"
              variant="caption"
              color="#94A3B8"
              colorToken="Text / Secondary Dark"
            >
              1080 × 1920 · Auto-expires after 1 view
            </SpecText>
          </div>

          {/* Listen-Once Audio File Card */}
          <div
            {...inspectAttrs({
              id: `${abId}-audio-attach`,
              name: 'Listen-Once Audio File Card',
              role: 'surface',
              bgToken: 'Surface / Card Dark',
              sizeHint: 'fillMaxWidth × 68 dp',
            })}
            style={{
              padding: '12px 14px',
              borderRadius: 16,
              backgroundColor: '#172033',
              border: '1px solid rgba(99, 102, 241, 0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 11,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: 'rgba(99, 102, 241, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Headphones size={19} color="#A5B4FC" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <SpecText
                id={`${abId}-aud-name`}
                name="Audio Filename"
                variant="titleMedium"
                color="#F8FAFC"
                colorToken="Text / Primary Dark"
                style={{ fontSize: 13.5 }}
              >
                Studio_Voice_Brief.m4a
              </SpecText>
              <SpecText
                id={`${abId}-aud-meta`}
                name="Audio Listen-Once Meta"
                variant="caption"
                color="#94A3B8"
                colorToken="Text / Secondary Dark"
              >
                1:42 · Listen once enabled for any audio file
              </SpecText>
            </div>
            <OneTimeIcon size={19} color="#818CF8" filled />
          </div>
        </div>

        {/* Bottom Caption + (1) Toggle + Send */}
        <div
          style={{
            padding: '12px 16px 18px',
            backgroundColor: '#111827',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-caption-input`,
              name: 'Media Caption Field',
              role: 'input',
              bgToken: 'Surface / Input Dark',
              sizeHint: 'flex 1 × 42 dp',
            })}
            style={{
              flex: 1,
              height: 42,
              borderRadius: 21,
              backgroundColor: '#1E293B',
              paddingLeft: 14,
              paddingRight: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 13.5, color: '#94A3B8' }}>Add a caption...</span>
            <div
              {...inspectAttrs({
                id: `${abId}-caption-1x-chip`,
                name: 'View / Listen Once Chip (ON)',
                role: 'button',
                bgToken: 'Brand / Indigo',
                sizeHint: '28 × 28 dp',
              })}
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                backgroundColor: '#4F46E5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <OneTimeIcon size={16} color="#FFFFFF" />
            </div>
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-send-btn`,
              name: 'Send 1x Media CTA',
              role: 'button',
              bgToken: 'Brand / Indigo',
              sizeHint: '42 × 42 dp',
            })}
            style={{
              width: 42,
              height: 42,
              borderRadius: 999,
              backgroundColor: '#4F46E5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Send size={17} color="#FFFFFF" />
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={{ ...LIGHT_PALETTE, bgCanvas: '#111827', textPrimary: '#F8FAFC' }} bgColor="#111827" />
    </PhoneScreen>
  )
}

export function EphemeralBubblesScreen() {
  const abId = 'ephemeral-bubbles'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Ephemeral / 1x Chat Bubbles" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 54,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <SpecText
          id={`${abId}-header`}
          name="Header Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
          style={{ fontSize: 16 }}
        >
          View-Once &amp; Listen-Once Bubbles
        </SpecText>
        <span style={{ fontSize: 11, color: p.textTertiary }}>Unopened vs Opened</span>
      </div>

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 13,
          overflowY: 'auto',
        }}
      >
        {/* 1. Incoming View-Once Image (Unopened) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Incoming View-Once Photo (Unopened)
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-in-photo-unopened`,
              name: 'Incoming View-Once Photo (Unopened)',
              role: 'bubble',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: '220 × 46 dp',
            })}
            style={{
              width: 220,
              height: 46,
              padding: '0 12px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.surfaceElevated,
              border: `1.5px solid ${p.brandPrimary}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <OneTimeIcon size={18} color={p.brandPrimary} filled />
              <ImageIcon size={15} color={p.brandPrimary} />
              <SpecText
                id={`${abId}-in-p-lbl`}
                name="Photo Label"
                variant="labelMedium"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
              >
                Photo
              </SpecText>
            </div>
            <SpecText
              id={`${abId}-in-p-time`}
              name="Bubble Time"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              9:31 AM
            </SpecText>
          </div>
        </div>

        {/* 2. Outgoing View-Once Image (Opened) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Outgoing View-Once Photo (Opened)
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-out-photo-opened`,
              name: 'Outgoing View-Once Photo (Opened)',
              role: 'bubble',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: '192 × 42 dp',
            })}
            style={{
              width: 192,
              height: 42,
              padding: '0 12px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.surfaceSecondary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <OneTimeIcon size={16} color={p.textTertiary} />
              <SpecText
                id={`${abId}-out-p-lbl`}
                name="Opened Label"
                variant="bodyPreview"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
                style={{ fontStyle: 'italic' }}
              >
                Opened
              </SpecText>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <SpecText
                id={`${abId}-out-p-time`}
                name="Opened Time"
                variant="caption"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
              >
                9:32 AM
              </SpecText>
              <DoubleCheckIcon size={13} color={p.brandPrimary} />
            </div>
          </div>
        </div>

        {/* 3. Incoming Listen-Once Voice Recording (Unopened) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Incoming Listen-Once Voice Recording (Unopened)
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-in-voice-unopened`,
              name: 'Incoming Listen-Once Voice (Unopened)',
              role: 'bubble',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: '264 × 52 dp',
            })}
            style={{
              width: 264,
              height: 52,
              padding: '0 12px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.surfaceElevated,
              border: `1.5px solid ${p.brandPrimary}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 999,
                  backgroundColor: p.brandPrimary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={12} fill="#FFFFFF" color="#FFFFFF" />
              </div>
              <OneTimeIcon size={17} color={p.brandPrimary} filled />
              <Mic size={14} color={p.brandPrimary} />
              <SpecText
                id={`${abId}-in-v-lbl`}
                name="Voice Recording Label"
                variant="labelMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Voice · 0:18
              </SpecText>
            </div>
            <SpecText
              id={`${abId}-in-v-time`}
              name="Voice Time"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              9:35 AM
            </SpecText>
          </div>
        </div>

        {/* 4. Outgoing Listen-Once Audio File (Unopened) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Outgoing Listen-Once Audio File (Unopened)
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-out-audio-unopened`,
              name: 'Outgoing Listen-Once Audio File',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '272 × 54 dp',
            })}
            style={{
              width: 272,
              height: 54,
              padding: '0 12px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <OneTimeIcon size={18} color="#FFFFFF" />
              <Headphones size={15} color="#E0E7FF" />
              <div style={{ minWidth: 0 }}>
                <SpecText
                  id={`${abId}-out-a-name`}
                  name="Audio File Title"
                  variant="labelMedium"
                  color="#FFFFFF"
                  colorToken={p.brandOnPrimaryToken}
                  style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  Track_Mix_v2.m4a
                </SpecText>
                <SpecText
                  id={`${abId}-out-a-dur`}
                  name="Audio Duration"
                  variant="caption"
                  color="rgba(255,255,255,0.78)"
                  colorToken="Text / On Brand Muted"
                >
                  1:42 · Listen once
                </SpecText>
              </div>
            </div>
            <DoubleCheckIcon size={14} color="rgba(255,255,255,0.8)" />
          </div>
        </div>

        {/* 5. Incoming Listen-Once Audio (Listened / Expired) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Incoming Listen-Once Audio / Voice (Listened &amp; Expired)
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-in-audio-listened`,
              name: 'Incoming Listen-Once Audio (Listened)',
              role: 'bubble',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: '236 × 44 dp',
            })}
            style={{
              width: 236,
              height: 44,
              padding: '0 12px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.surfaceSecondary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <OneTimeIcon size={16} color={p.textTertiary} />
              <SpecText
                id={`${abId}-in-a-exp`}
                name="Listened Expired Text"
                variant="bodyPreview"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
                style={{ fontStyle: 'italic' }}
              >
                Listened · Audio expired
              </SpecText>
            </div>
            <SpecText
              id={`${abId}-in-a-exp-t`}
              name="Expired Time"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              9:36 AM
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function EphemeralViewerPlaybackScreen() {
  const abId = 'ephemeral-viewer'
  const darkBg = '#090D16'

  return (
    <PhoneScreen
      artboardId={abId}
      title="Ephemeral / 1x Viewer & Player"
      palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: darkBg,
          color: '#F8FAFC',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: 14,
        }}
      >
        <StatusBar
          artboardId={abId}
          palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
          translucent
        />

        {/* Viewer Top Header */}
        <div
          style={{
            height: 52,
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AvatarCircle
              id={`${abId}-av`}
              name="Maya"
              initials="ML"
              bgColor="#4F46E5"
              size={34}
              palette={LIGHT_PALETTE}
            />
            <div>
              <SpecText
                id={`${abId}-sender`}
                name="Sender Name"
                variant="titleMedium"
                color="#FFFFFF"
                colorToken="Text / Primary Dark"
                style={{ fontSize: 14 }}
              >
                Maya Lin
              </SpecText>
              <SpecText
                id={`${abId}-time`}
                name="Sent Time"
                variant="caption"
                color="#94A3B8"
                colorToken="Text / Secondary Dark"
              >
                9:35 AM · View once
              </SpecText>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              {...inspectAttrs({
                id: `${abId}-sec-pill`,
                name: 'Screenshots Blocked Pill',
                role: 'badge',
                bgToken: 'Semantic / Red Soft Dark',
              })}
              style={{
                padding: '4px 8px',
                borderRadius: 999,
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                color: '#FCA5A5',
                fontSize: 10.5,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <ShieldAlert size={11} />
              No screenshots
            </span>
            <X size={20} color="#E2E8F0" />
          </div>
        </div>

        {/* View-Once Image Viewport */}
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-photo-view`,
              name: 'View-Once Full Image Frame',
              role: 'surface',
              bgToken: 'Media / Indigo Frame',
              sizeHint: 'fillMaxWidth × 330 dp',
            })}
            style={{
              height: 330,
              borderRadius: 20,
              backgroundColor: '#131A2A',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              position: 'relative',
            }}
          >
            <ImageIcon size={46} strokeWidth={1.6} color="#818CF8" />
            <SpecText
              id={`${abId}-photo-lbl`}
              name="View-Once Photo Caption"
              variant="titleMedium"
              color="#F8FAFC"
              colorToken="Text / Primary Dark"
            >
              Viewing 1x Image
            </SpecText>
            <SpecText
              id={`${abId}-photo-sub`}
              name="Disappear Hint"
              variant="caption"
              color="#94A3B8"
              colorToken="Text / Secondary Dark"
            >
              Image will disappear permanently when you close
            </SpecText>
          </div>

          {/* Active Listen-Once Audio Player Card */}
          <div
            {...inspectAttrs({
              id: `${abId}-audio-player`,
              name: 'Listen-Once Audio Player Card',
              role: 'surface',
              bgToken: 'Surface / Card Dark',
              borderToken: 'Brand / Indigo',
              sizeHint: 'fillMaxWidth × 116 dp',
            })}
            style={{
              padding: 14,
              borderRadius: 18,
              backgroundColor: '#172033',
              border: '1.5px solid #6366F1',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <OneTimeIcon size={17} color="#A5B4FC" filled />
                <SpecText
                  id={`${abId}-player-title`}
                  name="Audio Player Title"
                  variant="labelMedium"
                  color="#F8FAFC"
                  colorToken="Text / Primary Dark"
                >
                  Listen-Once Audio Playback
                </SpecText>
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5,
                  fontWeight: 600,
                  color: '#A5B4FC',
                }}
              >
                0:07 / 0:18
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                {...inspectAttrs({
                  id: `${abId}-pause-btn`,
                  name: 'Pause Playback Button',
                  role: 'button',
                  bgToken: 'Brand / Indigo',
                  sizeHint: '40 × 40 dp',
                })}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  backgroundColor: '#4F46E5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Pause size={17} fill="#FFFFFF" color="#FFFFFF" />
              </div>

              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 3, height: 22 }}>
                {[8, 14, 18, 11, 17, 13, 9, 19, 15, 10, 17, 12, 16, 9, 14, 10, 15, 8].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: h,
                      borderRadius: 999,
                      backgroundColor: i < 7 ? '#818CF8' : 'rgba(255,255,255,0.22)',
                    }}
                  />
                ))}
              </div>
            </div>

            <SpecText
              id={`${abId}-player-warn`}
              name="Auto-Delete Warning"
              variant="caption"
              color="#94A3B8"
              colorToken="Text / Secondary Dark"
            >
              Audio &amp; voice file will be removed immediately after playback completes
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }} bgColor={darkBg} />
    </PhoneScreen>
  )
}
