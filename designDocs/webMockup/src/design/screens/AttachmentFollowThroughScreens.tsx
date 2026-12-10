import {
  ArrowLeft,
  BarChart3,
  Check,
  Crop,
  Download,
  Eye,
  Forward,
  Heart,
  MapPin,
  Navigation,
  PenTool,
  Plus,
  Reply,
  Send,
  Star,
  Type,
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
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

// ---------------------------------------------------------------------------
// 1. Multi-Photo Editor & Caption Pre-Send (Light & Dark)
// ---------------------------------------------------------------------------
function MediaMultiSelectEditorBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Media / Multi-Select Editor (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Edit Tools */}
      <div style={{ height: 54, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ padding: '4px 9px', borderRadius: 999, backgroundColor: p.brandPrimary }}>
            <SpecText id={`${artboardId}-hd-pill`} name="HD Quality Pill" variant="badge" color="#FFFFFF">
              HD
            </SpecText>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Crop size={16} color={p.textPrimary} />
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PenTool size={16} color={p.textPrimary} />
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Type size={16} color={p.textPrimary} />
          </div>
        </div>
      </div>

      {/* Main Preview Stage */}
      <div style={{ flex: 1, backgroundColor: isDark ? '#090D16' : p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          {...inspectAttrs({ id: `${artboardId}-canvas`, name: 'Selected Photo Canvas', role: 'surface', sizeHint: 'fillMaxWidth × flex 1' })}
          style={{
            flex: 1,
            borderRadius: 20,
            background: 'linear-gradient(145deg, #312E81 0%, #4F46E5 52%, #0D9488 100%)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ padding: '4px 10px', borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.55)' }}>
              <SpecText id={`${artboardId}-idx-badge`} name="Slide Counter" variant="badge" color="#FFFFFF">
                1 of 3 photos
              </SpecText>
            </div>
            <div style={{ padding: '4px 10px', borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.55)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Eye size={12} color="#A5B4FC" />
              <SpecText id={`${artboardId}-once-lbl`} name="1x View Once Toggle" variant="badge" color="#E0E7FF">
                1x Off
              </SpecText>
            </div>
          </div>

          <div style={{ alignSelf: 'center', padding: '10px 16px', borderRadius: 14, backgroundColor: 'rgba(15, 23, 42, 0.45)' }}>
            <SpecText id={`${artboardId}-photo-lbl`} name="Mockup Photo Subject" variant="titleMedium" color="#FFFFFF">
              UI_Design_Call_Mockup.png
            </SpecText>
          </div>
          <span />
        </div>

        {/* Filmstrip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {[
            { id: 'f1', bg: '#4F46E5', sel: true },
            { id: 'f2', bg: '#0D9488', sel: false },
            { id: 'f3', bg: '#7C3AED', sel: false },
          ].map((f) => (
            <div
              key={f.id}
              style={{
                width: 54,
                height: 54,
                borderRadius: 12,
                backgroundColor: f.bg,
                border: f.sel ? `2.5px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
              }}
            />
          ))}
          <div style={{ width: 54, height: 54, borderRadius: 12, border: `1.5px dashed ${p.textTertiary}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Plus size={18} color={p.textSecondary} />
          </div>
        </div>
      </div>

      {/* Caption & Send */}
      <div style={{ padding: '10px 14px', backgroundColor: p.bgCanvas, borderTop: `1px solid ${p.borderHairline}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ height: 42, borderRadius: 21, backgroundColor: p.surfaceSecondary, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <SpecText id={`${artboardId}-cap`} name="Caption Input" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Updated Figma call screen & dock tokens
          </SpecText>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ padding: '4px 10px', borderRadius: 999, backgroundColor: p.threadAccentBg }}>
            <SpecText id={`${artboardId}-recip`} name="Recipient Pill" variant="caption" color={p.threadAccentText} colorToken={p.threadAccentTextToken}>
              To: Maya Lin
            </SpecText>
          </div>
          <div style={{ height: 38, padding: '0 16px', borderRadius: 999, backgroundColor: p.brandPrimary, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Send size={15} color="#FFFFFF" />
            <SpecText id={`${artboardId}-send`} name="Send Media CTA" variant="labelMedium" color="#FFFFFF">
              Send (3)
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function MediaMultiSelectEditorLightScreen() {
  return <MediaMultiSelectEditorBase artboardId="attach-editor-light" palette={LIGHT_PALETTE} />
}
export function MediaMultiSelectEditorDarkScreen() {
  return <MediaMultiSelectEditorBase artboardId="attach-editor-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Create Poll Dialog (Light & Dark)
// ---------------------------------------------------------------------------
function CreatePollSheetBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const options = ['Voice Clarity (Default)', 'Adaptive Auto-Switch', 'Studio HD 48 kHz']
  return (
    <PhoneScreen artboardId={artboardId} title={`Attachment / Create Poll (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 54, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <X size={20} color={p.textPrimary} />
          <SpecText id={`${artboardId}-hdr`} name="Create Poll Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Create Poll
          </SpecText>
        </div>
        <BarChart3 size={18} color={p.brandPrimary} />
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SpecText id={`${artboardId}-q-lbl`} name="Question Label" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
            POLL QUESTION
          </SpecText>
          <div style={{ padding: 10, borderRadius: 12, backgroundColor: p.surfacePrimary, border: `1.5px solid ${p.brandPrimary}` }}>
            <SpecText id={`${artboardId}-q-txt`} name="Question Text" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Which audio call preset should be our team default?
            </SpecText>
          </div>
        </div>

        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SpecText id={`${artboardId}-opt-hdr`} name="Options Header" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            OPTIONS (3 OF 12)
          </SpecText>
          {options.map((opt, idx) => (
            <div key={opt} style={{ height: 42, borderRadius: 12, backgroundColor: p.surfacePrimary, border: `1px solid ${p.borderHairline}`, padding: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SpecText id={`${artboardId}-opt-${idx}`} name={`Option ${idx + 1}`} variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                {opt}
              </SpecText>
              <X size={14} color={p.textTertiary} />
            </div>
          ))}
          <div style={{ height: 38, borderRadius: 12, border: `1px dashed ${p.brandPrimary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Plus size={15} color={p.brandPrimary} />
            <SpecText id={`${artboardId}-add-opt`} name="Add Option" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
              Add option
            </SpecText>
          </div>
        </div>

        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <SpecText id={`${artboardId}-multi-lbl`} name="Allow Multiple Votes" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
            Allow multiple answers
          </SpecText>
          <div style={{ width: 42, height: 24, borderRadius: 999, backgroundColor: p.brandPrimary, padding: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: 18, height: 18, borderRadius: 999, backgroundColor: '#FFFFFF' }} />
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', backgroundColor: p.bgCanvas, borderTop: `1px solid ${p.borderHairline}` }}>
        <div style={{ height: 44, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Send size={16} color="#FFFFFF" />
          <SpecText id={`${artboardId}-send-poll`} name="Send Poll Button" variant="labelMedium" color="#FFFFFF">
            Send Poll to Design Guild
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function CreatePollSheetLightScreen() {
  return <CreatePollSheetBase artboardId="attach-poll-light" palette={LIGHT_PALETTE} />
}
export function CreatePollSheetDarkScreen() {
  return <CreatePollSheetBase artboardId="attach-poll-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. In-Chat Live Poll & Location Card Bubbles (Light & Dark)
// ---------------------------------------------------------------------------
function PollLocationBubblesBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const pollBars = [
    { id: 'v1', label: 'Voice Clarity (Default)', pct: 68, votes: 4, chosen: true },
    { id: 'v2', label: 'Adaptive Auto-Switch', pct: 25, votes: 2, chosen: false },
    { id: 'v3', label: 'Studio HD 48 kHz', pct: 12, votes: 1, chosen: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Chat / Poll & Location Bubbles (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 54, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <AvatarCircle id={`${artboardId}-av`} name="Design Guild" initials="DG" bgColor="#4F46E5" size={34} palette={p} />
        <SpecText id={`${artboardId}-hdr`} name="Group Header" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Design Guild
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Live Poll Bubble */}
        <div
          {...inspectAttrs({ id: `${artboardId}-poll-bubble`, name: 'Live Poll Message Bubble', role: 'bubble', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: '296 × wrapContent' })}
          style={{
            maxWidth: 296,
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <SpecText id={`${artboardId}-p-auth`} name="Poll Author" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              Maya Lin • Poll
            </SpecText>
            <SpecText id={`${artboardId}-p-sub`} name="Multi Vote Tag" variant="badge" color={p.textTertiary} colorToken={p.textTertiaryToken}>
              Multiple answers
            </SpecText>
          </div>
          <SpecText id={`${artboardId}-p-q`} name="Poll Question" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Which audio call preset should be default?
          </SpecText>
          {pollBars.map((b) => (
            <div key={b.id} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 15, height: 15, borderRadius: 999, backgroundColor: b.chosen ? p.brandPrimary : 'transparent', border: `1.5px solid ${b.chosen ? p.brandPrimary : p.textTertiary}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {b.chosen && <Check size={10} strokeWidth={3} color="#FFFFFF" />}
                  </div>
                  <SpecText id={`${artboardId}-pb-l-${b.id}`} name="Option Label" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                    {b.label}
                  </SpecText>
                </div>
                <SpecText id={`${artboardId}-pb-c-${b.id}`} name="Vote Count" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {b.votes}
                </SpecText>
              </div>
              <div style={{ height: 6, borderRadius: 999, backgroundColor: p.surfaceSecondary, overflow: 'hidden' }}>
                <div style={{ width: `${b.pct}%`, height: '100%', borderRadius: 999, backgroundColor: b.chosen ? p.brandPrimary : p.textTertiary }} />
              </div>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${p.borderHairline}`, paddingTop: 6, textAlign: 'center' }}>
            <SpecText id={`${artboardId}-p-view`} name="View Votes CTA" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
              View votes (7 total)
            </SpecText>
          </div>
        </div>

        {/* Shared Live Location Card Bubble */}
        <div
          {...inspectAttrs({ id: `${artboardId}-loc-bubble`, name: 'Live Location Message Bubble', role: 'bubble', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: '276 × wrapContent' })}
          style={{
            alignSelf: 'flex-end',
            width: 276,
            borderRadius: '18px 18px 4px 18px',
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          <div style={{ height: 112, background: isDark ? 'linear-gradient(135deg, #134E4A, #1E293B)' : 'linear-gradient(135deg, #CCFBF1, #E0E7FF)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 42, height: 42, borderRadius: 999, backgroundColor: 'rgba(79,70,229,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={22} color={p.brandPrimary} fill={p.brandPrimary} />
            </div>
            <div style={{ position: 'absolute', left: 10, top: 10, padding: '2px 8px', borderRadius: 999, backgroundColor: p.statusOnline }}>
              <SpecText id={`${artboardId}-live-tag`} name="Live Location Tag" variant="badge" color="#FFFFFF">
                LIVE • 48 min left
              </SpecText>
            </div>
          </div>
          <div style={{ padding: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <SpecText id={`${artboardId}-loc-t`} name="Place Title" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                Studio Campus • Gate 2
              </SpecText>
              <SpecText id={`${artboardId}-loc-s`} name="Live Sharing Sub" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                Updated just now
              </SpecText>
            </div>
            <SpecText id={`${artboardId}-loc-stop`} name="Stop Sharing CTA" variant="badge" color={p.statusDanger} colorToken={p.statusDangerToken}>
              Stop
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function PollLocationBubblesLightScreen() {
  return <PollLocationBubblesBase artboardId="attach-bubbles-light" palette={LIGHT_PALETTE} />
}
export function PollLocationBubblesDarkScreen() {
  return <PollLocationBubblesBase artboardId="attach-bubbles-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Location Picker Sheet (Light & Dark)
// ---------------------------------------------------------------------------
function LocationPickerBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Attachment / Location Picker (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <SpecText id={`${artboardId}-hdr`} name="Send Location Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Send Location
          </SpecText>
        </div>
        <Navigation size={18} color={p.brandPrimary} />
      </div>

      {/* Vector Map Preview */}
      <div style={{ height: 280, background: isDark ? 'linear-gradient(160deg, #0F172A, #1E293B)' : 'linear-gradient(160deg, #E0E7FF, #ECFDF5)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 390 280" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35 }}>
          <path d="M0 90 L390 140 M120 0 L180 280 M270 0 L240 280 M0 200 L390 180" stroke={p.textTertiary} strokeWidth="3" fill="none" />
        </svg>
        <div style={{ position: 'relative', width: 54, height: 54, borderRadius: 999, backgroundColor: 'rgba(79,70,229,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MapPin size={26} color={p.brandPrimary} fill={p.brandPrimary} />
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: p.bgCanvas, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ padding: 12, borderRadius: 14, backgroundColor: p.threadAccentBg, border: `1px solid ${p.brandPrimary}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Navigation size={18} color={p.brandPrimary} />
            <div>
              <SpecText id={`${artboardId}-live`} name="Live Location Option" variant="titleMedium" color={p.threadAccentText} colorToken={p.threadAccentTextToken}>
                Share Live Location
              </SpecText>
              <SpecText id={`${artboardId}-live-sub`} name="Duration Note" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                15 min · 1 hour · 8 hours
              </SpecText>
            </div>
          </div>
          <SpecText id={`${artboardId}-live-go`} name="Start CTA" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
            1 hour
          </SpecText>
        </div>

        <div style={{ padding: 12, borderRadius: 14, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <MapPin size={18} color={p.statusOnline} />
          <div>
            <SpecText id={`${artboardId}-cur`} name="Current Location Option" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
              Send Your Current Location
            </SpecText>
            <SpecText id={`${artboardId}-acc`} name="GPS Accuracy" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              Accurate to 8 meters
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function LocationPickerLightScreen() {
  return <LocationPickerBase artboardId="attach-loc-light" palette={LIGHT_PALETTE} />
}
export function LocationPickerDarkScreen() {
  return <LocationPickerBase artboardId="attach-loc-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 5. Full-Screen Media Lightbox Viewer (Light & Dark Chrome)
// ---------------------------------------------------------------------------
function MediaLightboxViewerBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Media / Full-Screen Lightbox (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: isDark ? '#050811' : p.surfacePrimary }}>
        <StatusBar artboardId={artboardId} palette={p} translucent />
        <div style={{ height: 54, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ArrowLeft size={20} color={p.textPrimary} />
            <div>
              <SpecText id={`${artboardId}-sender`} name="Sender Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Maya Lin
              </SpecText>
              <SpecText id={`${artboardId}-time`} name="Sent Timestamp" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                Today, 9:38 AM • HD 1.8 MB
              </SpecText>
            </div>
          </div>
          <Download size={19} color={p.textPrimary} />
        </div>

        <div style={{ flex: 1, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            {...inspectAttrs({ id: `${artboardId}-zoom-img`, name: 'Full-Screen Media Frame', role: 'surface', sizeHint: '362 × 460 dp' })}
            style={{
              width: '100%',
              height: 460,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #312E81 0%, #4F46E5 50%, #0EA5E9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <SpecText id={`${artboardId}-caption`} name="Zoomed Media Placeholder" variant="titleMedium" color="#FFFFFF" style={{ textAlign: 'center' }}>
              Call_Architecture_Diagram_v4.png
            </SpecText>
          </div>
        </div>

        <div style={{ padding: '12px 24px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-around', borderTop: `1px solid ${p.borderHairline}`, backgroundColor: p.bgCanvas }}>
          {[
            { id: 'rep', l: 'Reply', i: <Reply size={18} color={p.textPrimary} /> },
            { id: 'fwd', l: 'Forward', i: <Forward size={18} color={p.textPrimary} /> },
            { id: 'star', l: 'Star', i: <Star size={18} color={p.statusWarning} /> },
            { id: 'rx', l: 'React', i: <Heart size={18} color={p.statusDanger} /> },
          ].map((a) => (
            <div key={a.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              {a.i}
              <SpecText id={`${artboardId}-act-${a.id}`} name={a.l} variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                {a.l}
              </SpecText>
            </div>
          ))}
        </div>

        <GestureNavBar artboardId={artboardId} palette={p} />
      </div>
    </PhoneScreen>
  )
}

export function MediaLightboxLightScreen() {
  return <MediaLightboxViewerBase artboardId="attach-lightbox-light" palette={LIGHT_PALETTE} />
}
export function MediaLightboxDarkScreen() {
  return <MediaLightboxViewerBase artboardId="attach-lightbox-dark" palette={DARK_PALETTE} />
}
