import {
  Ban,
  Camera,
  Check,
  FileText,
  Headphones,
  Image as ImageIcon,
  Mic,
  MicOff,
  Pencil,
  PhoneOff,
  Radio,
  SlidersHorizontal,
  Trash2,
  Video,
  Volume2,
  X,
} from 'lucide-react'
import { AvatarCircle, SpecText, inspectAttrs } from '../components/MobilePrimitives'
import { DoubleCheckIcon } from '../components/ThreadlyIcons'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'
import { ComponentSheet, StateSlot } from './ExtractedCardsArea'

// ---------------------------------------------------------------------------
// Sheet 1: Message Action Cards (Edited, Deleted, Poll, Group Pill)
// ---------------------------------------------------------------------------
function ExtractedPhase2MessagesBase({
  artboardId,
  palette: p,
}: {
  artboardId: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'
  return (
    <ComponentSheet
      artboardId={artboardId}
      title={`Phase 2 Message Cards (${isDark ? 'Dark' : 'Light'})`}
      xmlFile="item_msg_phase2.xml"
      subtitle="Edited bubbles, Delete tombstones, Group system pill & Live Poll card"
      palette={p}
    >
      <StateSlot code="M10" label="Edited Outgoing & Incoming" specNote="11 sp italic Edited tag + DoubleCheck" palette={p}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            {...inspectAttrs({ id: `${artboardId}-ed-out`, name: 'Edited Outgoing Bubble', role: 'bubble', bgToken: p.bubbleOutgoingToken, sizeHint: 'max 270 dp × wrapContent' })}
            style={{
              alignSelf: 'flex-end',
              maxWidth: 270,
              padding: '9px 13px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
            }}
          >
            <SpecText id={`${artboardId}-ed-o-txt`} name="Message Body" variant="bodyMessage" color="#FFFFFF">
              Pushed final Call Dock & XML card specs.
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 5, marginTop: 4 }}>
              <Pencil size={10} color="rgba(255,255,255,0.78)" />
              <SpecText id={`${artboardId}-ed-o-tag`} name="Edited Tag" variant="badge" color="rgba(255,255,255,0.78)" style={{ fontStyle: 'italic' }}>
                Edited • 9:42 AM
              </SpecText>
              <DoubleCheckIcon color="#A5F3FC" size={14} />
            </div>
          </div>

          <div
            {...inspectAttrs({ id: `${artboardId}-ed-in`, name: 'Edited Incoming Bubble', role: 'bubble', bgToken: p.bubbleIncomingToken, sizeHint: 'max 270 dp × wrapContent' })}
            style={{
              alignSelf: 'flex-start',
              maxWidth: 270,
              padding: '9px 13px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.bubbleIncoming,
            }}
          >
            <SpecText id={`${artboardId}-ed-i-txt`} name="Incoming Body" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Verified Dark Mode tokens on Pixel 8.
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
              <Pencil size={10} color={p.textTertiary} />
              <SpecText id={`${artboardId}-ed-i-tag`} name="Edited Tag" variant="badge" color={p.textTertiary} colorToken={p.textTertiaryToken} style={{ fontStyle: 'italic' }}>
                Edited • 9:44 AM
              </SpecText>
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M11" label="Deleted Tombstone Cards" specNote="Dashed hairline + italic recall notice" palette={p}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            {...inspectAttrs({ id: `${artboardId}-del-all`, name: 'Deleted for Everyone Tombstone', role: 'bubble', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'wrapContent × 36 dp' })}
            style={{
              alignSelf: 'flex-end',
              padding: '8px 12px',
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1px dashed ${p.borderHairline}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Ban size={13} color={p.textTertiary} />
            <SpecText id={`${artboardId}-del-all-t`} name="Tombstone Copy" variant="caption" color={p.textTertiary} colorToken={p.textTertiaryToken} style={{ fontStyle: 'italic' }}>
              You deleted this message for everyone
            </SpecText>
          </div>

          <div
            {...inspectAttrs({ id: `${artboardId}-del-me`, name: 'Deleted for Me Placeholder', role: 'bubble', bgToken: p.surfaceSecondaryToken, sizeHint: 'wrapContent × 36 dp' })}
            style={{
              alignSelf: 'flex-start',
              padding: '8px 12px',
              borderRadius: 14,
              backgroundColor: p.surfaceSecondary,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Trash2 size={13} color={p.textSecondary} />
            <SpecText id={`${artboardId}-del-me-t`} name="Local Delete Notice" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ fontStyle: 'italic' }}>
              Deleted on your device only
            </SpecText>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M12" label="Live Poll & Group Event Pill" specNote="Progress bar 6 dp + System 999 dp pill" palette={p}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ alignSelf: 'center', padding: '4px 12px', borderRadius: 999, backgroundColor: p.surfaceSecondary }}>
            <SpecText id={`${artboardId}-sys`} name="Group Event Pill" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              Maya Lin added Arjun Patel to Design Guild
            </SpecText>
          </div>

          <div
            {...inspectAttrs({ id: `${artboardId}-poll`, name: 'Poll Card Container', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × wrapContent' })}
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
            <SpecText id={`${artboardId}-pq`} name="Poll Question" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Default Call Audio Profile?
            </SpecText>
            {[
              { l: 'Voice Clarity', pct: 72, on: true },
              { l: 'Studio HD 48 kHz', pct: 28, on: false },
            ].map((o) => (
              <div key={o.l} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <SpecText id={`${artboardId}-po-${o.l}`} name="Option" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                    {o.l}
                  </SpecText>
                  <SpecText id={`${artboardId}-pp-${o.l}`} name="Pct" variant="badge" color={o.on ? p.brandPrimary : p.textSecondary}>
                    {o.pct}%
                  </SpecText>
                </div>
                <div style={{ height: 6, borderRadius: 999, backgroundColor: p.surfaceSecondary }}>
                  <div style={{ width: `${o.pct}%`, height: '100%', borderRadius: 999, backgroundColor: o.on ? p.brandPrimary : p.textTertiary }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </StateSlot>
    </ComponentSheet>
  )
}

export function ExtractedPhase2MessagesLightSheet() {
  return <ExtractedPhase2MessagesBase artboardId="ext-p2-msg-light" palette={LIGHT_PALETTE} />
}
export function ExtractedPhase2MessagesDarkSheet() {
  return <ExtractedPhase2MessagesBase artboardId="ext-p2-msg-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// Sheet 2: Call Dock, Attachment Tiles, Request Card & Audio Meter
// ---------------------------------------------------------------------------
function ExtractedPhase2ControlsBase({
  artboardId,
  palette: p,
}: {
  artboardId: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'
  return (
    <ComponentSheet
      artboardId={artboardId}
      title={`Call, Attach & People Cards (${isDark ? 'Dark' : 'Light'})`}
      xmlFile="item_controls_phase2.xml"
      subtitle="Call Action Dock, Squircle Attachment Tiles, Request Card & Audio dB Meter"
      palette={p}
    >
      <StateSlot code="C10" label="5-Button Call Action Dock" specNote="48 dp toggle circles + 54 dp End pill" palette={p}>
        <div
          {...inspectAttrs({ id: `${artboardId}-dock`, name: 'Call Action Dock', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × 78 dp' })}
          style={{
            borderRadius: 22,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          {[
            { id: 'spk', i: <Volume2 size={19} color={p.textPrimary} />, bg: p.surfaceSecondary },
            { id: 'vid', i: <Video size={19} color={p.textPrimary} />, bg: p.surfaceSecondary },
            { id: 'mic', i: <Mic size={19} color="#FFFFFF" />, bg: p.brandPrimary },
            { id: 'fx', i: <SlidersHorizontal size={18} color={p.textPrimary} />, bg: p.surfaceSecondary },
            { id: 'end', i: <PhoneOff size={20} color="#FFFFFF" />, bg: '#EF4444' },
          ].map((b) => (
            <div key={b.id} style={{ width: b.id === 'end' ? 50 : 44, height: b.id === 'end' ? 50 : 44, borderRadius: 999, backgroundColor: b.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {b.i}
            </div>
          ))}
        </div>
      </StateSlot>

      <StateSlot code="C11" label="Attachment Squircle Grid Tiles" specNote="52 × 52 dp, 16 dp radius" palette={p}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { l: 'Gallery', c: '#4F46E5', bg: isDark ? 'rgba(99,102,241,0.20)' : '#EEF2FF', i: ImageIcon },
            { l: 'Camera', c: '#E11D48', bg: isDark ? 'rgba(244,63,94,0.20)' : '#FFF1F2', i: Camera },
            { l: 'Document', c: '#7C3AED', bg: isDark ? 'rgba(139,92,246,0.20)' : '#F5F3FF', i: FileText },
            { l: 'Audio', c: '#D97706', bg: isDark ? 'rgba(245,158,11,0.20)' : '#FFFBEB', i: Headphones },
          ].map((t) => {
            const Icon = t.i
            return (
              <div key={t.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={21} color={t.c} />
                </div>
                <SpecText id={`${artboardId}-att-${t.l}`} name={t.l} variant="badge" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  {t.l}
                </SpecText>
              </div>
            )
          })}
        </div>
      </StateSlot>

      <StateSlot code="C12" label="Group Audio Speaker Tile & Request Row" specNote="Active speaker 2 dp border + degree badge" palette={p}>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ width: 138, height: 122, borderRadius: 18, backgroundColor: p.threadAccentBg, border: `2px solid ${p.brandPrimary}`, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
              <MicOff size={12} color={p.statusOnline} style={{ display: 'none' }} />
              <Mic size={13} color={p.statusOnline} />
            </div>
            <AvatarCircle id={`${artboardId}-ga`} name="Maya" initials="ML" bgColor="#4F46E5" size={44} palette={p} />
            <SpecText id={`${artboardId}-gan`} name="Speaker Name" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
              Maya Lin
            </SpecText>
          </div>

          <div style={{ flex: 1, borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AvatarCircle id={`${artboardId}-reqa`} name="Sana" initials="ST" bgColor="#0284C7" size={34} palette={p} />
              <div>
                <SpecText id={`${artboardId}-reqn`} name="Name" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  Sana Tariq
                </SpecText>
                <SpecText id={`${artboardId}-reqm`} name="Degree" variant="badge" color={p.brandPrimary}>
                  2nd • 3 mutuals
                </SpecText>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              <div style={{ height: 28, borderRadius: 8, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={13} color={p.textSecondary} />
              </div>
              <div style={{ height: 28, borderRadius: 8, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={13} color="#FFFFFF" />
              </div>
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="C13" label="Live Audio dBFS Mic Input Meter" specNote="16-segment meter bar (-18 dB)" palette={p}>
        <div style={{ height: 40, padding: '0 10px', borderRadius: 12, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Radio size={15} color={p.statusOnline} />
          <div style={{ flex: 1, display: 'flex', gap: 3 }}>
            {Array.from({ length: 14 }).map((_, idx) => (
              <span key={idx} style={{ flex: 1, height: 8, borderRadius: 2, backgroundColor: idx < 9 ? p.statusOnline : idx < 11 ? p.statusWarning : p.surfaceSecondary }} />
            ))}
          </div>
          <SpecText id={`${artboardId}-db`} name="dBFS Level" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
            -18 dB
          </SpecText>
        </div>
      </StateSlot>
    </ComponentSheet>
  )
}

export function ExtractedPhase2ControlsLightSheet() {
  return <ExtractedPhase2ControlsBase artboardId="ext-p2-ctrl-light" palette={LIGHT_PALETTE} />
}
export function ExtractedPhase2ControlsDarkSheet() {
  return <ExtractedPhase2ControlsBase artboardId="ext-p2-ctrl-dark" palette={DARK_PALETTE} />
}
