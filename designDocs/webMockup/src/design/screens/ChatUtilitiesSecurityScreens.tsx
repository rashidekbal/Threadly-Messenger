import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  Pin,
  QrCode,
  Search,
  ShieldCheck,
  Smartphone,
  Timer,
  X,
} from 'lucide-react'
import {
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

// ---------------------------------------------------------------------------
// 1. In-Chat Search & Pinned Message Banner (Light & Dark)
// ---------------------------------------------------------------------------
function InChatSearchPinnedBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Utilities / In-Chat Search & Pinned (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Search Toolbar */}
      <div
        {...inspectAttrs({ id: `${artboardId}-search-bar`, name: 'In-Chat Search Header', role: 'row', bgToken: p.bgCanvasToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × 56 dp' })}
        style={{ height: 56, padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}
      >
        <ArrowLeft size={20} color={p.textPrimary} />
        <div style={{ flex: 1, height: 36, borderRadius: 10, backgroundColor: p.surfaceSecondary, padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <SpecText id={`${artboardId}-query`} name="Search Keyword" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Opus
          </SpecText>
          <SpecText id={`${artboardId}-cnt`} name="Match Counter" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
            2 of 9
          </SpecText>
        </div>
        <ChevronUp size={18} color={p.textPrimary} />
        <ChevronDown size={18} color={p.textPrimary} />
        <Calendar size={18} color={p.brandPrimary} />
      </div>

      {/* Pinned Message Banner */}
      <div
        {...inspectAttrs({ id: `${artboardId}-pin-bar`, name: 'Pinned Message Banner', role: 'row', bgToken: p.threadAccentBgToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × 48 dp' })}
        style={{
          height: 48,
          padding: '0 14px',
          backgroundColor: p.threadAccentBg,
          borderBottom: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <Pin size={15} color={p.brandPrimary} />
          <div style={{ minWidth: 0 }}>
            <SpecText id={`${artboardId}-pin-lbl`} name="Pinned Label" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              PINNED MESSAGE • 1 OF 2
            </SpecText>
            <SpecText id={`${artboardId}-pin-txt`} name="Pinned Content" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Release build freeze tonight at 8:00 PM IST
            </SpecText>
          </div>
        </div>
        <X size={15} color={p.textSecondary} />
      </div>

      {/* Messages with Highlighted Keyword Matches */}
      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ alignSelf: 'flex-start', maxWidth: 270, padding: '10px 14px', borderRadius: '18px 18px 18px 4px', backgroundColor: p.bubbleIncoming }}>
          <SpecText id={`${artboardId}-m1`} name="Incoming Match Bubble" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Please switch the default codec to{' '}
            <span style={{ backgroundColor: '#FDE047', color: '#0F172A', fontWeight: 700, padding: '0 3px', borderRadius: 4 }}>
              Opus
            </span>{' '}
            48 kHz for Voice Clarity.
          </SpecText>
        </div>

        <div style={{ alignSelf: 'flex-end', maxWidth: 270, padding: '10px 14px', borderRadius: '18px 18px 4px 18px', backgroundColor: p.bubbleOutgoing, boxShadow: `0 0 0 2px ${p.statusWarning}` }}>
          <SpecText id={`${artboardId}-m2`} name="Active Search Focus Bubble" variant="bodyMessage" color="#FFFFFF">
            Done!{' '}
            <span style={{ backgroundColor: '#FDE047', color: '#0F172A', fontWeight: 700, padding: '0 3px', borderRadius: 4 }}>
              Opus
            </span>{' '}
            DSP preset & custom audio settings are ready in Settings.
          </SpecText>
        </div>

        {/* Jump-to-date Pill Hint */}
        <div style={{ marginTop: 'auto', alignSelf: 'center', padding: '6px 14px', borderRadius: 999, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Search size={13} color={p.brandPrimary} />
          <SpecText id={`${artboardId}-jump`} name="Calendar Date Jump Hint" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Tap calendar icon to jump by date
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function InChatSearchPinnedLightScreen() {
  return <InChatSearchPinnedBase artboardId="util-search-light" palette={LIGHT_PALETTE} />
}
export function InChatSearchPinnedDarkScreen() {
  return <InChatSearchPinnedBase artboardId="util-search-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Disappearing Messages Timer (Light & Dark)
// ---------------------------------------------------------------------------
function DisappearingMessagesBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const timers = [
    { id: '24h', title: '24 Hours', sub: 'Best for quick ephemeral threads', sel: false },
    { id: '7d', title: '7 Days', sub: 'Recommended for active conversations', sel: true },
    { id: '90d', title: '90 Days', sub: 'Long-term quarterly cleanup', sel: false },
    { id: 'off', title: 'Off', sub: 'Keep messages permanently', sel: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Privacy / Disappearing Messages (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Disappearing Messages Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Disappearing Messages
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ padding: 16, borderRadius: 18, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Timer size={26} color={p.brandPrimary} />
          </div>
          <SpecText id={`${artboardId}-hero-t`} name="Feature Headline" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Auto-Delete New Messages
          </SpecText>
          <SpecText id={`${artboardId}-hero-s`} name="Feature Explanation" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center' }}>
            For added privacy, new messages in this chat will disappear after the selected duration once seen.
          </SpecText>
        </div>

        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {timers.map((t, i) => (
            <div
              key={t.id}
              style={{
                padding: '12px 14px',
                borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <SpecText id={`${artboardId}-tm-t-${t.id}`} name={t.title} variant="titleMedium" color={t.sel ? p.brandPrimary : p.textPrimary} colorToken={t.sel ? p.brandPrimaryToken : p.textPrimaryToken}>
                  {t.title}
                </SpecText>
                <SpecText id={`${artboardId}-tm-s-${t.id}`} name="Timer Note" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {t.sub}
                </SpecText>
              </div>
              <div style={{ width: 20, height: 20, borderRadius: 999, border: `2px solid ${t.sel ? p.brandPrimary : p.textTertiary}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {t.sel && <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: p.brandPrimary }} />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function DisappearingMessagesLightScreen() {
  return <DisappearingMessagesBase artboardId="util-timer-light" palette={LIGHT_PALETTE} />
}
export function DisappearingMessagesDarkScreen() {
  return <DisappearingMessagesBase artboardId="util-timer-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. E2EE Security Safety Number Verification (Light & Dark)
// ---------------------------------------------------------------------------
function SecuritySafetyCodeBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const blocks = ['48291', '90412', '77310', '19482', '65033', '81204', '33910', '54827', '10294', '73821', '99104', '62048']
  return (
    <PhoneScreen artboardId={artboardId} title={`Security / E2EE Safety Code (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Safety Code Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Verify Security Code
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 16, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
        <div style={{ width: '100%', padding: 16, borderRadius: 20, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, backgroundColor: 'rgba(16, 185, 129, 0.14)' }}>
            <ShieldCheck size={14} color={p.statusOnline} />
            <SpecText id={`${artboardId}-match`} name="Verification Status" variant="badge" color={p.statusOnline} colorToken={p.statusOnlineToken}>
              Keys Match • Maya Lin (@maya.lin)
            </SpecText>
          </div>

          <div style={{ padding: 14, borderRadius: 16, backgroundColor: '#FFFFFF', border: `1px solid ${p.borderHairline}` }}>
            <QrCode size={126} color="#0F172A" strokeWidth={1.6} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, width: '100%', marginTop: 4 }}>
            {blocks.map((num, idx) => (
              <div key={idx} style={{ textAlign: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: p.textPrimary }}>
                {num}
              </div>
            ))}
          </div>
        </div>

        <SpecText id={`${artboardId}-explain`} name="Safety Explanation" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center' }}>
          If the 60-digit safety number above matches Maya Lin&apos;s device, your messages and calls are verified end-to-end encrypted.
        </SpecText>

        <div style={{ width: '100%', height: 44, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Check size={17} color="#FFFFFF" />
          <SpecText id={`${artboardId}-scan-cta`} name="Scan Code Button" variant="labelMedium" color="#FFFFFF">
            Scan Friend&apos;s QR Code
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function SecuritySafetyCodeLightScreen() {
  return <SecuritySafetyCodeBase artboardId="util-e2ee-light" palette={LIGHT_PALETTE} />
}
export function SecuritySafetyCodeDarkScreen() {
  return <SecuritySafetyCodeBase artboardId="util-e2ee-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Linked Devices & Web Sessions (Light & Dark)
// ---------------------------------------------------------------------------
function LinkedDevicesBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const sessions = [
    { id: 's1', dev: 'Windows Desktop • Threadly v2.4', sub: 'Active now • Bengaluru, IN', active: true },
    { id: 's2', dev: 'MacBook Pro • Chrome 131', sub: 'Last active today at 8:14 AM', active: false },
    { id: 's3', dev: 'iPad Air • Threadly Tablet', sub: 'Last active Dec 8', active: false },
  ]
  return (
    <PhoneScreen artboardId={artboardId} title={`Account / Linked Devices (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Linked Devices Header" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Linked Devices
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ borderRadius: 18, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Laptop size={24} color={p.brandPrimary} />
          </div>
          <SpecText id={`${artboardId}-sub`} name="Multi-Device Subtitle" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center' }}>
            Use Threadly simultaneously on up to 4 desktop, web, or tablet sessions with E2EE sync.
          </SpecText>
          <div style={{ width: '100%', height: 42, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <QrCode size={16} color="#FFFFFF" />
            <SpecText id={`${artboardId}-link-btn`} name="Link Device Button" variant="labelMedium" color="#FFFFFF">
              Link a Device
            </SpecText>
          </div>
        </div>

        <SpecText id={`${artboardId}-list-lbl`} name="Active Sessions Header" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
          LINKED SESSIONS (3)
        </SpecText>
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {sessions.map((s, idx) => (
            <div key={s.id} style={{ padding: 12, borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: s.active ? p.threadAccentBg : p.surfacePrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Laptop size={18} color={s.active ? p.brandPrimary : p.textSecondary} />
              </div>
              <div style={{ flex: 1 }}>
                <SpecText id={`${artboardId}-sn-${s.id}`} name="Device Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {s.dev}
                </SpecText>
                <SpecText id={`${artboardId}-ss-${s.id}`} name="Session Status" variant="badge" color={s.active ? p.statusOnline : p.textSecondary} colorToken={s.active ? p.statusOnlineToken : p.textSecondaryToken}>
                  {s.sub}
                </SpecText>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 44, borderRadius: 14, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <LogOut size={16} color={p.statusDanger} />
          <SpecText id={`${artboardId}-logout-all`} name="Log Out All Devices" variant="bodyPreview" color={p.statusDanger} colorToken={p.statusDangerToken} style={{ fontWeight: 600 }}>
            Log out from all linked devices
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function LinkedDevicesLightScreen() {
  return <LinkedDevicesBase artboardId="util-devices-light" palette={LIGHT_PALETTE} />
}
export function LinkedDevicesDarkScreen() {
  return <LinkedDevicesBase artboardId="util-devices-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 5. Two-Step Verification (2FA PIN Setup - Light & Dark)
// ---------------------------------------------------------------------------
function TwoFactorPinBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Security / Two-Step PIN (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="2FA Header" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Two-Step Verification
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <div style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <KeyRound size={28} color={p.brandPrimary} />
        </div>

        <SpecText id={`${artboardId}-title`} name="Create PIN Headline" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ textAlign: 'center' }}>
          Create a 6-Digit PIN
        </SpecText>
        <SpecText id={`${artboardId}-sub`} name="PIN Description" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center' }}>
          This PIN will be required when registering @maya.lin on a new device.
        </SpecText>

        {/* 6 PIN Digit Boxes */}
        <div style={{ display: 'flex', gap: 8, margin: '8px 0' }}>
          {[1, 2, 3, 4, 5, 6].map((slot) => {
            const filled = slot <= 4
            const active = slot === 5
            return (
              <div
                key={slot}
                style={{
                  width: 42,
                  height: 50,
                  borderRadius: 12,
                  backgroundColor: p.surfaceElevated,
                  border: active ? `2px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {filled && <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: p.brandPrimary }} />}
              </div>
            )
          })}
        </div>

        <div style={{ width: '100%', padding: 10, borderRadius: 12, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Lock size={15} color={p.statusOnline} />
          <SpecText id={`${artboardId}-rec`} name="Recovery Email Note" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Recovery email linked: m***@threadly.app
          </SpecText>
        </div>

        <div style={{ width: '100%', height: 46, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
          <Smartphone size={17} color="#FFFFFF" />
          <SpecText id={`${artboardId}-save`} name="Enable 2FA Button" variant="labelMedium" color="#FFFFFF">
            Continue & Enable 2FA
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function TwoFactorPinLightScreen() {
  return <TwoFactorPinBase artboardId="util-2fa-light" palette={LIGHT_PALETTE} />
}
export function TwoFactorPinDarkScreen() {
  return <TwoFactorPinBase artboardId="util-2fa-dark" palette={DARK_PALETTE} />
}
