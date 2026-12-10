import {
  ArrowLeft,
  Ban,
  BellOff,
  CheckCircle2,
  Copy,
  FileText,
  Flag,
  Image as ImageIcon,
  Link2,
  Lock,
  MoreVertical,
  Phone,
  Play,
  QrCode,
  Search,
  Share2,
  ShieldCheck,
  Timer,
  Video,
} from 'lucide-react'
import {
  AvatarCircle,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { ThreadlyLogoMark } from '../components/ThreadlyIcons'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

function QrVectorMatrix({ id, fg, bg }: { id: string; fg: string; bg: string }) {
  const blocks = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0], [7, 0], [8, 0],
    [0, 1], [2, 1], [5, 1], [6, 1], [8, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2],
    [3, 3], [5, 3],
    [0, 4], [2, 4], [6, 4], [8, 4],
    [1, 5], [7, 5],
    [0, 6], [1, 6], [2, 6], [4, 6], [6, 6], [8, 6],
    [0, 7], [2, 7], [5, 7], [7, 7],
    [0, 8], [1, 8], [2, 8], [4, 8], [6, 8], [7, 8], [8, 8],
  ]
  return (
    <svg id={id} viewBox="0 0 90 90" width="156" height="156" style={{ backgroundColor: bg, borderRadius: 12 }}>
      {blocks.map(([x, y], idx) => (
        <rect key={idx} x={x * 10 + 1} y={y * 10 + 1} width="8" height="8" rx="2" fill={fg} />
      ))}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// 1. Peer Contact Info Screen (Light & Dark)
// ---------------------------------------------------------------------------
function PeerContactInfoBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Profile / Peer Contact Info (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 50, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Header Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Contact Info
        </SpecText>
        <MoreVertical size={18} color={p.textSecondary} />
      </div>

      <div className="phone-scroll-area" style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        <div
          style={{
            borderRadius: 18,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <AvatarCircle id={`${artboardId}-av`} name="Maya Lin" initials="ML" bgColor="#4F46E5" size={76} online palette={p} />
          <SpecText id={`${artboardId}-name`} name="Contact Name" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Maya Lin
          </SpecText>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <SpecText id={`${artboardId}-handle`} name="Contact User ID" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              @maya.lin
            </SpecText>
            <div style={{ padding: '2px 8px', borderRadius: 999, backgroundColor: p.threadAccentBg }}>
              <SpecText id={`${artboardId}-deg`} name="Connection Degree" variant="badge" color={p.threadAccentText} colorToken={p.threadAccentTextToken}>
                1st Connection
              </SpecText>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, width: '100%', marginTop: 10 }}>
            {[
              { id: 'aud', l: 'Audio', i: <Phone size={17} color={p.brandPrimary} /> },
              { id: 'vid', l: 'Video', i: <Video size={17} color={p.brandPrimary} /> },
              { id: 'srch', l: 'Search', i: <Search size={17} color={p.brandPrimary} /> },
              { id: 'mute', l: 'Mute', i: <BellOff size={17} color={p.textSecondary} /> },
            ].map((b) => (
              <div
                key={b.id}
                style={{
                  padding: '8px 4px',
                  borderRadius: 12,
                  backgroundColor: p.surfacePrimary,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                {b.i}
                <SpecText id={`${artboardId}-qa-${b.id}`} name={b.l} variant="badge" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  {b.l}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* About & Shared Media */}
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SpecText id={`${artboardId}-bio-lbl`} name="About Header" variant="badge" color={p.textTertiary} colorToken={p.textTertiaryToken}>
            ABOUT
          </SpecText>
          <SpecText id={`${artboardId}-bio-txt`} name="Bio Text" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Staff Mobile Product Designer • Building clean Android & Jetpack Compose UIs.
          </SpecText>
          <div style={{ borderTop: `1px solid ${p.borderHairline}`, paddingTop: 10, marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <SpecText id={`${artboardId}-med-lbl`} name="Shared Media Label" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
              Media, Links & Docs
            </SpecText>
            <SpecText id={`${artboardId}-med-cnt`} name="Media Count" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              48 items
            </SpecText>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {['#4F46E5', '#0D9488', '#7C3AED', '#D97706'].map((col, idx) => (
              <div key={idx} style={{ height: 54, borderRadius: 10, backgroundColor: col, opacity: 0.85, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ImageIcon size={18} color="#FFFFFF" />
              </div>
            ))}
          </div>
        </div>

        {/* Security & Chat Controls */}
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {[
            { id: 'lock', title: 'Chat Lock', sub: 'Require fingerprint to open chat', icon: <Lock size={16} color={p.brandPrimary} /> },
            { id: 'timer', title: 'Disappearing Messages', sub: 'Set to 7 days', icon: <Timer size={16} color={p.statusOnline} /> },
            { id: 'enc', title: 'Encryption Safety Code', sub: 'Verify 60-digit E2EE keys with Maya', icon: <ShieldCheck size={16} color={p.statusOnline} /> },
          ].map((r, i) => (
            <div key={r.id} style={{ padding: '10px 12px', borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfacePrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {r.icon}
              </div>
              <div>
                <SpecText id={`${artboardId}-sec-t-${r.id}`} name={r.title} variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {r.title}
                </SpecText>
                <SpecText id={`${artboardId}-sec-s-${r.id}`} name="Subtitle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {r.sub}
                </SpecText>
              </div>
            </div>
          ))}
        </div>

        {/* Block & Report */}
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          <div style={{ padding: '11px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Ban size={16} color={p.statusDanger} />
            <SpecText id={`${artboardId}-blk`} name="Block Contact Action" variant="bodyPreview" color={p.statusDanger} colorToken={p.statusDangerToken} style={{ fontWeight: 600 }}>
              Block Maya Lin
            </SpecText>
          </div>
          <div style={{ padding: '11px 12px', borderTop: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Flag size={16} color={p.statusDanger} />
            <SpecText id={`${artboardId}-rpt`} name="Report Contact Action" variant="bodyPreview" color={p.statusDanger} colorToken={p.statusDangerToken} style={{ fontWeight: 600 }}>
              Report Maya Lin
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function PeerContactInfoLightScreen() {
  return <PeerContactInfoBase artboardId="peer-contact-light" palette={LIGHT_PALETTE} />
}
export function PeerContactInfoDarkScreen() {
  return <PeerContactInfoBase artboardId="peer-contact-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. My Profile & Shareable QR Card (Light & Dark)
// ---------------------------------------------------------------------------
function MyProfileQrBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Profile / My QR Card (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <SpecText id={`${artboardId}-hdr`} name="My Profile Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            My Profile & QR
          </SpecText>
        </div>
        <QrCode size={18} color={p.brandPrimary} />
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 16, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', justifyContent: 'center' }}>
        <div
          {...inspectAttrs({
            id: `${artboardId}-qr-card`,
            name: 'Shareable Threadly QR Pass',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '8',
            sizeHint: '342 × wrapContent',
          })}
          style={{
            width: '100%',
            borderRadius: 24,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 14px 36px rgba(15, 23, 42, 0.14)',
          }}
        >
          <AvatarCircle id={`${artboardId}-my-av`} name="Alex Rivera" initials="AR" bgColor="#0284C7" size={64} palette={p} />
          <SpecText id={`${artboardId}-my-name`} name="My Display Name" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Alex Rivera
          </SpecText>
          <SpecText id={`${artboardId}-my-id`} name="My User ID" variant="titleMedium" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
            @alex.rivera
          </SpecText>

          <div
            style={{
              marginTop: 6,
              padding: 16,
              borderRadius: 20,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <QrVectorMatrix id={`${artboardId}-qr-svg`} fg="#0F172A" bg="#FFFFFF" />
            <div style={{ position: 'absolute', padding: 5, borderRadius: 10, backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
              <ThreadlyLogoMark size={22} color="#4F46E5" />
            </div>
          </div>

          <SpecText id={`${artboardId}-qr-note`} name="QR Scan Prompt" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center', marginTop: 4 }}>
            Scan this QR code with Threadly camera to connect instantly.
          </SpecText>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '100%' }}>
          <div
            {...inspectAttrs({ id: `${artboardId}-copy-id`, name: 'Copy ID Button', role: 'button', bgToken: p.surfaceElevatedToken, sizeHint: '170 × 44 dp' })}
            style={{
              height: 44,
              borderRadius: 12,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Copy size={16} color={p.textPrimary} />
            <SpecText id={`${artboardId}-copy-txt`} name="Copy ID Text" variant="labelMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Copy ID
            </SpecText>
          </div>
          <div
            {...inspectAttrs({ id: `${artboardId}-share-qr`, name: 'Share QR Button', role: 'button', bgToken: p.brandPrimaryToken, sizeHint: '170 × 44 dp' })}
            style={{
              height: 44,
              borderRadius: 12,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Share2 size={16} color="#FFFFFF" />
            <SpecText id={`${artboardId}-share-txt`} name="Share QR Text" variant="labelMedium" color="#FFFFFF">
              Share QR
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function MyProfileQrLightScreen() {
  return <MyProfileQrBase artboardId="my-qr-light" palette={LIGHT_PALETTE} />
}
export function MyProfileQrDarkScreen() {
  return <MyProfileQrBase artboardId="my-qr-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. Shared Media Gallery (Media Tab Active - Light & Dark)
// ---------------------------------------------------------------------------
function SharedMediaGalleryBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const mediaGrid = [
    { id: 'm1', bg: '#4F46E5', video: false },
    { id: 'm2', bg: '#0D9488', video: true, dur: '0:42' },
    { id: 'm3', bg: '#7C3AED', video: false },
    { id: 'm4', bg: '#0284C7', video: false },
    { id: 'm5', bg: '#DB2777', video: true, dur: '1:18' },
    { id: 'm6', bg: '#D97706', video: false },
    { id: 'm7', bg: '#059669', video: false },
    { id: 'm8', bg: '#4338CA', video: false },
    { id: 'm9', bg: '#1D4ED8', video: true, dur: '0:19' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Shared Gallery / Media (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Peer Name" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Maya Lin
        </SpecText>
      </div>

      {/* 4 Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: 42, borderBottom: `1px solid ${p.borderHairline}`, backgroundColor: p.bgCanvas, flexShrink: 0 }}>
        {['Media', 'Docs', 'Links', 'Voice'].map((tab, i) => (
          <div
            key={tab}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderBottom: i === 0 ? `2.5px solid ${p.brandPrimary}` : '2.5px solid transparent',
            }}
          >
            <SpecText id={`${artboardId}-tab-${tab}`} name={tab} variant="labelMedium" color={i === 0 ? p.brandPrimary : p.textSecondary} colorToken={i === 0 ? p.brandPrimaryToken : p.textSecondaryToken}>
              {tab}
            </SpecText>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <SpecText id={`${artboardId}-m-lbl`} name="Month Label" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
          DECEMBER 2026 • 18 ITEMS
        </SpecText>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {mediaGrid.map((m) => (
            <div
              key={m.id}
              {...inspectAttrs({ id: `${artboardId}-cell-${m.id}`, name: 'Media Thumbnail Cell', role: 'surface', sizeHint: '116 × 116 dp' })}
              style={{
                height: 116,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${m.bg}, #0F172A)`,
                padding: 8,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {m.video && (
                  <div style={{ padding: '2px 6px', borderRadius: 999, backgroundColor: 'rgba(15,23,42,0.7)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Play size={10} color="#FFFFFF" fill="#FFFFFF" />
                    <SpecText id={`${artboardId}-dur-${m.id}`} name="Video Duration" variant="badge" color="#FFFFFF">
                      {m.dur}
                    </SpecText>
                  </div>
                )}
              </div>
              <CheckCircle2 size={14} color="rgba(255,255,255,0.65)" />
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function SharedMediaGalleryLightScreen() {
  return <SharedMediaGalleryBase artboardId="shared-media-light" palette={LIGHT_PALETTE} />
}
export function SharedMediaGalleryDarkScreen() {
  return <SharedMediaGalleryBase artboardId="shared-media-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Shared Docs & Links Screen (Light & Dark)
// ---------------------------------------------------------------------------
function PeerDocsLinksBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const docs = [
    { id: 'd1', name: 'Threadly_Specs_v4.pdf', meta: 'PDF • 4.2 MB • Today', col: '#EF4444' },
    { id: 'd2', name: 'Opus_Audio_DSP.docx', meta: 'DOCX • 890 KB • Yesterday', col: '#3B82F6' },
    { id: 'd3', name: 'Vector_Icons_Pack.zip', meta: 'ZIP • 12.4 MB • Dec 4', col: '#8B5CF6' },
  ]
  const links = [
    { id: 'l1', title: 'Threadly Figma System', url: 'https://figma.com/file/threadly-ui' },
    { id: 'l2', title: 'Opus Android Audio Guide', url: 'https://developer.android.com/opus-dsp' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Shared Gallery / Docs & Links (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Peer Name" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Maya Lin
        </SpecText>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: 42, borderBottom: `1px solid ${p.borderHairline}`, backgroundColor: p.bgCanvas, flexShrink: 0 }}>
        {['Media', 'Docs', 'Links', 'Voice'].map((tab, i) => (
          <div key={tab} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: i === 1 ? `2.5px solid ${p.brandPrimary}` : '2.5px solid transparent' }}>
            <SpecText id={`${artboardId}-tab-${tab}`} name={tab} variant="labelMedium" color={i === 1 ? p.brandPrimary : p.textSecondary} colorToken={i === 1 ? p.brandPrimaryToken : p.textSecondaryToken}>
              {tab}
            </SpecText>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SpecText id={`${artboardId}-docs-lbl`} name="Documents Section" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
          SHARED DOCUMENTS (3)
        </SpecText>
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {docs.map((d, i) => (
            <div key={d.id} style={{ padding: 12, borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: `${d.col}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={19} color={d.col} />
              </div>
              <div style={{ flex: 1 }}>
                <SpecText id={`${artboardId}-d-n-${d.id}`} name="File Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {d.name}
                </SpecText>
                <SpecText id={`${artboardId}-d-m-${d.id}`} name="File Meta" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {d.meta}
                </SpecText>
              </div>
            </div>
          ))}
        </div>

        <SpecText id={`${artboardId}-links-lbl`} name="Links Section" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
          RECENT LINKS (2)
        </SpecText>
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {links.map((lk, i) => (
            <div key={lk.id} style={{ padding: 12, borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Link2 size={18} color={p.brandPrimary} />
              </div>
              <div>
                <SpecText id={`${artboardId}-l-t-${lk.id}`} name="Link Title" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {lk.title}
                </SpecText>
                <SpecText id={`${artboardId}-l-u-${lk.id}`} name="Link URL" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
                  {lk.url}
                </SpecText>
              </div>
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function PeerDocsLinksLightScreen() {
  return <PeerDocsLinksBase artboardId="peer-docs-light" palette={LIGHT_PALETTE} />
}
export function PeerDocsLinksDarkScreen() {
  return <PeerDocsLinksBase artboardId="peer-docs-dark" palette={DARK_PALETTE} />
}
