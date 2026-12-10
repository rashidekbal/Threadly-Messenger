import {
  ArrowLeft,
  Ban,
  Check,
  Flag,
  Lock,
  MessageSquareOff,
  MoreVertical,
  Phone,
  Search,
  ShieldAlert,
  Trash2,
  Unlock,
  UserPlus,
  Video,
} from 'lucide-react'
import {
  AvatarCircle,
  BottomNavBar,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

// ---------------------------------------------------------------------------
// 1. In-Chat Block Confirmation Dialog (Light & Dark)
// ---------------------------------------------------------------------------
function ChatBlockDialogBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Block / Chat Confirmation (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Thread Header */}
      <div style={{ height: 58, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, opacity: 0.45, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <AvatarCircle id={`${artboardId}-av`} name="Maya Lin" initials="ML" bgColor="#4F46E5" size={36} palette={p} />
          <div>
            <SpecText id={`${artboardId}-peer`} name="Peer Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Maya Lin
            </SpecText>
            <SpecText id={`${artboardId}-hand`} name="Peer Handle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              @maya.lin
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Phone size={18} color={p.textSecondary} />
          <Video size={19} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Dimmed Chat + Centered Block Dialog */}
      <div style={{ flex: 1, position: 'relative', backgroundColor: p.surfacePrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        {/* Scrim */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: isDark ? 'rgba(2, 6, 23, 0.72)' : 'rgba(15, 23, 42, 0.44)' }} />

        {/* Block Confirmation Dialog */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-dialog`,
            name: 'Block User Confirmation Dialog',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '16',
            sizeHint: '334 dp × wrapContent',
          })}
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            borderRadius: 24,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 20,
            boxShadow: '0 24px 48px rgba(0,0,0,0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(239, 68, 68, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Ban size={24} color={p.statusDanger} />
          </div>

          <div>
            <SpecText id={`${artboardId}-dlg-t`} name="Dialog Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Block Maya Lin (@maya.lin)?
            </SpecText>
            <SpecText id={`${artboardId}-dlg-d`} name="Dialog Body" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ marginTop: 6, lineHeight: '19px' }}>
              Blocked contacts cannot call you or send messages. They will not be notified, and you can unblock them anytime in Settings or this chat.
            </SpecText>
          </div>

          {/* Optional Report Checkbox Row */}
          <div style={{ padding: '10px 12px', borderRadius: 12, backgroundColor: p.surfacePrimary, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={12} strokeWidth={2.8} color="#FFFFFF" />
            </div>
            <div style={{ flex: 1 }}>
              <SpecText id={`${artboardId}-rpt-lbl`} name="Report Checkbox Label" variant="caption" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                Report contact & forward last 5 messages
              </SpecText>
            </div>
            <Flag size={14} color={p.statusDanger} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 2 }}>
            <div
              {...inspectAttrs({ id: `${artboardId}-cancel`, name: 'Cancel Button', role: 'button', bgToken: p.surfaceSecondaryToken, sizeHint: '140 × 42 dp' })}
              style={{ height: 42, borderRadius: 12, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <SpecText id={`${artboardId}-c-txt`} name="Cancel Label" variant="labelMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Cancel
              </SpecText>
            </div>
            <div
              {...inspectAttrs({ id: `${artboardId}-confirm`, name: 'Confirm Block Button', role: 'button', bgToken: p.statusDangerToken, sizeHint: '140 × 42 dp' })}
              style={{ height: 42, borderRadius: 12, backgroundColor: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
            >
              <Ban size={15} color="#FFFFFF" />
              <SpecText id={`${artboardId}-b-txt`} name="Block Label" variant="labelMedium" color="#FFFFFF">
                Block
              </SpecText>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatBlockDialogLightScreen() {
  return <ChatBlockDialogBase artboardId="block-chat-dlg-light" palette={LIGHT_PALETTE} />
}
export function ChatBlockDialogDarkScreen() {
  return <ChatBlockDialogBase artboardId="block-chat-dlg-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Blocked State Inside Chat Screen + Unblock Bar (Light & Dark)
// ---------------------------------------------------------------------------
function ChatBlockedUnblockBannerBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Block / In-Chat Blocked & Unblock (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div style={{ height: 58, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <AvatarCircle id={`${artboardId}-av`} name="Maya Lin" initials="ML" bgColor="#64748B" size={36} palette={p} />
          <div>
            <SpecText id={`${artboardId}-peer`} name="Peer Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Maya Lin
            </SpecText>
            <SpecText id={`${artboardId}-st`} name="Blocked Status" variant="badge" color={p.statusDanger} colorToken={p.statusDangerToken}>
              Blocked
            </SpecText>
          </div>
        </div>
        <MoreVertical size={18} color={p.textSecondary} />
      </div>

      {/* Top Alert Strip */}
      <div
        {...inspectAttrs({ id: `${artboardId}-top-alert`, name: 'Blocked Chat Top Strip', role: 'row', bgToken: 'Semantic / Red Soft', sizeHint: 'fillMaxWidth × 40 dp' })}
        style={{
          height: 40,
          padding: '0 14px',
          backgroundColor: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEF2F2',
          borderBottom: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Ban size={14} color={p.statusDanger} />
          <SpecText id={`${artboardId}-top-msg`} name="Blocked Banner Text" variant="caption" color={p.statusDanger} colorToken={p.statusDangerToken}>
            You blocked this contact
          </SpecText>
        </div>
        <SpecText id={`${artboardId}-top-unb`} name="Inline Unblock Link" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
          Unblock
        </SpecText>
      </div>

      {/* Chat History + Inline Blocked Notice Pill */}
      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ alignSelf: 'flex-start', maxWidth: 250, padding: '10px 14px', borderRadius: '18px 18px 18px 4px', backgroundColor: p.bubbleIncoming, opacity: 0.72 }}>
          <SpecText id={`${artboardId}-old-m`} name="Previous Message" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Let me know once you review the file.
          </SpecText>
        </div>

        {/* Inline System Block Pill */}
        <div
          {...inspectAttrs({ id: `${artboardId}-sys-pill`, name: 'In-Stream Block System Pill', role: 'badge', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'wrapContent × 30 dp' })}
          style={{
            alignSelf: 'center',
            marginTop: 'auto',
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Lock size={12} color={p.textTertiary} />
          <SpecText id={`${artboardId}-sys-txt`} name="System Block Notice" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            You blocked Maya Lin • Tap to unblock
          </SpecText>
        </div>
      </div>

      {/* Replaced Composer Bar: Unblock & Delete Chat */}
      <div
        {...inspectAttrs({ id: `${artboardId}-blocked-footer`, name: 'Blocked Composer Replacement Bar', role: 'surface', bgToken: p.bgCanvasToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × 92 dp' })}
        style={{
          padding: 14,
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <MessageSquareOff size={15} color={p.textTertiary} />
          <SpecText id={`${artboardId}-ftr-note`} name="Messaging Disabled Note" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Unblock Maya Lin to send messages or start a call.
          </SpecText>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ height: 40, borderRadius: 12, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Trash2 size={15} color={p.statusDanger} />
            <SpecText id={`${artboardId}-del-chat`} name="Delete Chat Button" variant="labelMedium" color={p.statusDanger} colorToken={p.statusDangerToken}>
              Delete Chat
            </SpecText>
          </div>
          <div style={{ height: 40, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Unlock size={15} color="#FFFFFF" />
            <SpecText id={`${artboardId}-unblock-btn`} name="Unblock Primary CTA" variant="labelMedium" color="#FFFFFF">
              Unblock
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatBlockedUnblockBannerLightScreen() {
  return <ChatBlockedUnblockBannerBase artboardId="block-chat-banner-light" palette={LIGHT_PALETTE} />
}
export function ChatBlockedUnblockBannerDarkScreen() {
  return <ChatBlockedUnblockBannerBase artboardId="block-chat-banner-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. History Screen Block & Unblock UI (Inbox / History Cards + Quick Sheet)
// ---------------------------------------------------------------------------
function HistoryBlockUnblockBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Block / History Screen Actions (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div style={{ height: 54, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <SpecText id={`${artboardId}-hdr`} name="Chats History Title" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Threadly
        </SpecText>
        <Search size={18} color={p.textSecondary} />
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 12, display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
        {/* Regular Row with Long-Press Selection & Block Action */}
        <div
          {...inspectAttrs({ id: `${artboardId}-hist-sel`, name: 'Selected History Card (With Block Option)', role: 'surface', bgToken: p.threadAccentBgToken, borderToken: p.brandPrimaryToken, sizeHint: 'fillMaxWidth × 72 dp' })}
          style={{
            padding: '10px 12px',
            borderRadius: 16,
            backgroundColor: p.threadAccentBg,
            border: `1.5px solid ${p.brandPrimary}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AvatarCircle id={`${artboardId}-h1-av`} name="Relay Bot" initials="RB" bgColor="#64748B" size={44} palette={p} />
            <div>
              <SpecText id={`${artboardId}-h1-n`} name="Sender Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Relay Updates
              </SpecText>
              <SpecText id={`${artboardId}-h1-m`} name="Message Snippet" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                @relay.bot04 • Promo link alert
              </SpecText>
            </div>
          </div>
          <div style={{ padding: '5px 10px', borderRadius: 10, backgroundColor: '#EF4444', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Ban size={12} color="#FFFFFF" />
            <SpecText id={`${artboardId}-h1-blk`} name="Quick Block Chip" variant="badge" color="#FFFFFF">
              Block
            </SpecText>
          </div>
        </div>

        {/* Already Blocked Row in History List */}
        <div
          {...inspectAttrs({ id: `${artboardId}-hist-blocked`, name: 'Blocked History Card State', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × 72 dp' })}
          style={{
            padding: '10px 12px',
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: 0.9,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: 999, backgroundColor: 'rgba(239,68,68,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ban size={19} color={p.statusDanger} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <SpecText id={`${artboardId}-h2-n`} name="Blocked User Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  Promo Alerts
                </SpecText>
                <div style={{ padding: '1px 6px', borderRadius: 999, backgroundColor: 'rgba(239,68,68,0.15)' }}>
                  <SpecText id={`${artboardId}-h2-tag`} name="Blocked Tag" variant="badge" color={p.statusDanger} colorToken={p.statusDangerToken}>
                    Blocked
                  </SpecText>
                </div>
              </div>
              <SpecText id={`${artboardId}-h2-m`} name="Blocked History Snippet" variant="caption" color={p.textTertiary} colorToken={p.textTertiaryToken}>
                @promo.alerts99 • Messages muted & blocked
              </SpecText>
            </div>
          </div>

          <div style={{ padding: '5px 10px', borderRadius: 10, border: `1px solid ${p.brandPrimary}`, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Unlock size={12} color={p.brandPrimary} />
            <SpecText id={`${artboardId}-h2-unb`} name="Inline Unblock Pill" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              Unblock
            </SpecText>
          </div>
        </div>

        {/* Floating Quick Unblock Action Sheet from History */}
        <div
          {...inspectAttrs({ id: `${artboardId}-unblock-sheet`, name: 'History Quick Unblock Action Sheet', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, elevationDp: '12', sizeHint: 'fillMaxWidth × wrapContent' })}
          style={{
            marginTop: 'auto',
            borderRadius: 20,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 16,
            boxShadow: '0 14px 36px rgba(15, 23, 42, 0.22)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldAlert size={18} color={p.brandPrimary} />
            <div>
              <SpecText id={`${artboardId}-sh-t`} name="Sheet Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Unblock @promo.alerts99?
              </SpecText>
              <SpecText id={`${artboardId}-sh-s`} name="Sheet Subtitle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                They will be able to message and call you again.
              </SpecText>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div style={{ height: 38, borderRadius: 10, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SpecText id={`${artboardId}-sh-del`} name="Delete History CTA" variant="caption" color={p.statusDanger} colorToken={p.statusDangerToken} style={{ fontWeight: 600 }}>
                Delete History
              </SpecText>
            </div>
            <div style={{ height: 38, borderRadius: 10, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Unlock size={14} color="#FFFFFF" />
              <SpecText id={`${artboardId}-sh-unb`} name="Confirm Unblock CTA" variant="caption" color="#FFFFFF" style={{ fontWeight: 600 }}>
                Unblock User
              </SpecText>
            </div>
          </div>
        </div>
      </div>

      <BottomNavBar artboardId={artboardId} activeTab="chats" palette={p} />
      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function HistoryBlockUnblockLightScreen() {
  return <HistoryBlockUnblockBase artboardId="block-hist-light" palette={LIGHT_PALETTE} />
}
export function HistoryBlockUnblockDarkScreen() {
  return <HistoryBlockUnblockBase artboardId="block-hist-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Settings -> Blocked Contacts with Unblock Confirmation Modal (Light & Dark)
// ---------------------------------------------------------------------------
function SettingsBlockedUnblockBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`Settings / Block & Unblock Dialog (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, opacity: 0.45, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <SpecText id={`${artboardId}-hdr`} name="Blocked Contacts Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Blocked Contacts
          </SpecText>
        </div>
        <UserPlus size={18} color={p.brandPrimary} />
      </div>

      <div style={{ flex: 1, position: 'relative', backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: isDark ? 'rgba(2, 6, 23, 0.72)' : 'rgba(15, 23, 42, 0.44)' }} />

        <div
          {...inspectAttrs({ id: `${artboardId}-dlg`, name: 'Settings Unblock Modal Dialog', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, elevationDp: '16', sizeHint: '334 dp × wrapContent' })}
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            borderRadius: 24,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 20,
            boxShadow: '0 24px 48px rgba(0,0,0,0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Unlock size={24} color={p.brandPrimary} />
          </div>

          <div>
            <SpecText id={`${artboardId}-t`} name="Unblock Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Unblock @promo.alerts99?
            </SpecText>
            <SpecText id={`${artboardId}-d`} name="Unblock Description" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ marginTop: 6, lineHeight: '19px' }}>
              Removing this account from your blocked list allows them to message or call you according to your Privacy settings.
            </SpecText>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ height: 42, borderRadius: 12, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SpecText id={`${artboardId}-can`} name="Cancel Button" variant="labelMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Cancel
              </SpecText>
            </div>
            <div style={{ height: 42, borderRadius: 12, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Unlock size={15} color="#FFFFFF" />
              <SpecText id={`${artboardId}-ok`} name="Unblock Confirm Button" variant="labelMedium" color="#FFFFFF">
                Unblock
              </SpecText>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function SettingsBlockedUnblockDialogLightScreen() {
  return <SettingsBlockedUnblockBase artboardId="block-settings-dlg-light" palette={LIGHT_PALETTE} />
}
export function SettingsBlockedUnblockDialogDarkScreen() {
  return <SettingsBlockedUnblockBase artboardId="block-settings-dlg-dark" palette={DARK_PALETTE} />
}
