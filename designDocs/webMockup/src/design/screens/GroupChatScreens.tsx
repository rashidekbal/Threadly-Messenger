import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  BellOff,
  Camera,
  Check,
  Image as ImageIcon,
  Link2,
  LogOut,
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Timer,
  Users,
  Video,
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

function MiniSwitch({ id, on, palette: p }: { id: string; on: boolean; palette: ThreadlyPalette }) {
  return (
    <div
      {...inspectAttrs({
        id,
        name: on ? 'Toggle On' : 'Toggle Off',
        role: 'button',
        bgToken: on ? p.brandPrimaryToken : p.surfaceSecondaryToken,
        sizeHint: '42 × 24 dp',
      })}
      style={{
        width: 42,
        height: 24,
        borderRadius: 999,
        backgroundColor: on ? p.brandPrimary : p.surfaceSecondary,
        padding: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
        flexShrink: 0,
      }}
    >
      <div style={{ width: 18, height: 18, borderRadius: 999, backgroundColor: '#FFFFFF' }} />
    </div>
  )
}

// ---------------------------------------------------------------------------
// 1. Select Group Members
// ---------------------------------------------------------------------------
function GroupSelectMembersBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const contacts = [
    { id: 'c1', name: 'Maya Lin', handle: '@maya.lin', init: 'ML', bg: '#4F46E5', selected: true },
    { id: 'c2', name: 'Arjun Patel', handle: '@arjun.patel', init: 'AP', bg: '#0D9488', selected: true },
    { id: 'c3', name: 'Elena Rostova', handle: '@elena.r', init: 'ER', bg: '#DB2777', selected: true },
    { id: 'c4', name: 'Marcus Vance', handle: '@marcus.v', init: 'MV', bg: '#D97706', selected: false },
    { id: 'c5', name: 'Noah Kim', handle: '@noah.kim', init: 'NK', bg: '#7C3AED', selected: false },
    { id: 'c6', name: 'Sana Tariq', handle: '@sana.t', init: 'ST', bg: '#0284C7', selected: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`New Group / Select Members (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'New Group Header',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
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
          <div>
            <SpecText id={`${artboardId}-title`} name="Screen Title" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              New Group
            </SpecText>
            <SpecText id={`${artboardId}-sub`} name="Selected Count" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
              3 of 256 members selected
            </SpecText>
          </div>
        </div>
        <Search size={19} color={p.textSecondary} />
      </div>

      {/* Selected Members Chip Strip */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-selected-strip`,
          name: 'Selected Members Horizontal Strip',
          role: 'row',
          bgToken: p.surfacePrimaryToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 76 dp',
        })}
        style={{
          padding: '10px 14px',
          backgroundColor: p.surfacePrimary,
          borderBottom: `1px solid ${p.borderHairline}`,
          display: 'flex',
          gap: 14,
          flexShrink: 0,
        }}
      >
        {contacts
          .filter((c) => c.selected)
          .map((c) => (
            <div key={c.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, position: 'relative' }}>
              <div style={{ position: 'relative' }}>
                <AvatarCircle id={`${artboardId}-sel-av-${c.id}`} name={c.name} initials={c.init} bgColor={c.bg} size={42} palette={p} />
                <div
                  style={{
                    position: 'absolute',
                    right: -2,
                    bottom: -2,
                    width: 16,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: p.surfaceElevated,
                    border: `1px solid ${p.borderHairline}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={10} strokeWidth={2.5} color={p.textSecondary} />
                </div>
              </div>
              <SpecText id={`${artboardId}-sel-n-${c.id}`} name="Selected First Name" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                {c.name.split(' ')[0]}
              </SpecText>
            </div>
          ))}
      </div>

      {/* Contacts Checklist */}
      <div className="phone-scroll-area" style={{ flex: 1, backgroundColor: p.bgCanvas, padding: '8px 14px', position: 'relative', overflowY: 'auto' }}>
        <SpecText id={`${artboardId}-dir-lbl`} name="Connections Header" variant="caption" color={p.textTertiary} colorToken={p.textTertiaryToken} style={{ marginBottom: 6 }}>
          CONNECTIONS
        </SpecText>

        {contacts.map((c) => (
          <div
            key={c.id}
            {...inspectAttrs({
              id: `${artboardId}-row-${c.id}`,
              name: `${c.name} Select Row`,
              role: 'row',
              sizeHint: 'fillMaxWidth × 60 dp',
            })}
            style={{
              height: 60,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AvatarCircle id={`${artboardId}-av-${c.id}`} name={c.name} initials={c.init} bgColor={c.bg} size={42} palette={p} />
              <div>
                <SpecText id={`${artboardId}-n-${c.id}`} name="Member Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  {c.name}
                </SpecText>
                <SpecText id={`${artboardId}-h-${c.id}`} name="Member Handle" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {c.handle}
                </SpecText>
              </div>
            </div>

            <div
              {...inspectAttrs({
                id: `${artboardId}-chk-${c.id}`,
                name: c.selected ? 'Checked Box' : 'Unchecked Box',
                role: 'button',
                bgToken: c.selected ? p.brandPrimaryToken : 'Transparent',
                borderToken: c.selected ? p.brandPrimaryToken : p.borderHairlineToken,
                sizeHint: '22 × 22 dp',
              })}
              style={{
                width: 22,
                height: 22,
                borderRadius: 7,
                backgroundColor: c.selected ? p.brandPrimary : 'transparent',
                border: c.selected ? `1.5px solid ${p.brandPrimary}` : `1.5px solid ${p.textTertiary}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {c.selected && <Check size={14} strokeWidth={2.6} color="#FFFFFF" />}
            </div>
          </div>
        ))}

        {/* Next FAB */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-next-fab`,
            name: 'Proceed to Group Setup FAB',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            elevationDp: '8',
            sizeHint: '54 × 54 dp',
          })}
          style={{
            position: 'absolute',
            right: 18,
            bottom: 18,
            width: 54,
            height: 54,
            borderRadius: 16,
            backgroundColor: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(79, 70, 229, 0.35)',
          }}
        >
          <ArrowRight size={22} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function GroupSelectMembersLightScreen() {
  return <GroupSelectMembersBase artboardId="group-select-light" palette={LIGHT_PALETTE} />
}
export function GroupSelectMembersDarkScreen() {
  return <GroupSelectMembersBase artboardId="group-select-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Group Name, Avatar & Permissions Setup
// ---------------------------------------------------------------------------
function GroupSetupInfoBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  return (
    <PhoneScreen artboardId={artboardId} title={`New Group / Setup Info (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div
        style={{
          height: 54,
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
          <SpecText id={`${artboardId}-hdr`} name="Setup Header" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Group Details
          </SpecText>
        </div>
        <SpecText id={`${artboardId}-create`} name="Create Button" variant="labelMedium" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
          Create
        </SpecText>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Group Icon & Name Card */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-name-card`,
            name: 'Group Identity Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-cam-avatar`,
                name: 'Upload Group Icon Button',
                role: 'button',
                bgToken: p.threadAccentBgToken,
                sizeHint: '60 × 60 dp',
              })}
              style={{
                width: 60,
                height: 60,
                borderRadius: 20,
                backgroundColor: p.threadAccentBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Camera size={24} color={p.brandPrimary} />
            </div>
            <div style={{ flex: 1 }}>
              <SpecText id={`${artboardId}-gname-lbl`} name="Group Name Label" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
                GROUP NAME
              </SpecText>
              <div style={{ marginTop: 4, paddingBottom: 6, borderBottom: `1.5px solid ${p.brandPrimary}` }}>
                <SpecText id={`${artboardId}-gname-val`} name="Group Name Input" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  Design Guild
                </SpecText>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 10,
              borderRadius: 12,
              backgroundColor: p.surfacePrimary,
              border: `1px solid ${p.borderHairline}`,
            }}
          >
            <SpecText id={`${artboardId}-desc-val`} name="Group Description" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              Weekly mobile UI critiques, design tokens, and Android XML builds.
            </SpecText>
          </div>
        </div>

        {/* Permissions Card */}
        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {[
            { id: 'disappear', title: 'Disappearing Messages', sub: 'Auto-delete after 7 days', on: false, icon: <Timer size={16} color={p.brandPrimary} /> },
            { id: 'approve', title: 'Approve New Members', sub: 'Admins must approve link joins', on: true, icon: <ShieldCheck size={16} color={p.statusOnline} /> },
          ].map((item, idx) => (
            <div
              key={item.id}
              style={{
                padding: 12,
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfacePrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.icon}
                </div>
                <div>
                  <SpecText id={`${artboardId}-perm-t-${item.id}`} name={item.title} variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                    {item.title}
                  </SpecText>
                  <SpecText id={`${artboardId}-perm-s-${item.id}`} name="Permission Note" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                    {item.sub}
                  </SpecText>
                </div>
              </div>
              <MiniSwitch id={`${artboardId}-perm-sw-${item.id}`} on={item.on} palette={p} />
            </div>
          ))}
        </div>

        {/* Selected Participants Preview */}
        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 12,
          }}
        >
          <SpecText id={`${artboardId}-mems-hdr`} name="Members Count Header" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ marginBottom: 10 }}>
            PARTICIPANTS: 3 SELECTED + YOU
          </SpecText>
          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { n: 'You', i: 'YN', c: '#0284C7' },
              { n: 'Maya', i: 'ML', c: '#4F46E5' },
              { n: 'Arjun', i: 'AP', c: '#0D9488' },
              { n: 'Elena', i: 'ER', c: '#DB2777' },
            ].map((m) => (
              <div key={m.n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <AvatarCircle id={`${artboardId}-m-${m.n}`} name={m.n} initials={m.i} bgColor={m.c} size={40} palette={p} />
                <SpecText id={`${artboardId}-mn-${m.n}`} name="Member Label" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {m.n}
                </SpecText>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', backgroundColor: p.bgCanvas, borderTop: `1px solid ${p.borderHairline}` }}>
        <div
          {...inspectAttrs({
            id: `${artboardId}-create-btn`,
            name: 'Create Group Primary Button',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × 44 dp',
          })}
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
          <Check size={18} color="#FFFFFF" />
          <SpecText id={`${artboardId}-create-txt`} name="Create Button Text" variant="labelMedium" color="#FFFFFF">
            Create Group (4 members)
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function GroupSetupInfoLightScreen() {
  return <GroupSetupInfoBase artboardId="group-setup-light" palette={LIGHT_PALETTE} />
}
export function GroupSetupInfoDarkScreen() {
  return <GroupSetupInfoBase artboardId="group-setup-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. Group Chat Thread with @Mention Autocomplete
// ---------------------------------------------------------------------------
function GroupChatThreadBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const mentions = [
    { id: 'm1', name: 'Arjun Patel', handle: '@arjun.patel', init: 'AP', bg: '#0D9488' },
    { id: 'm2', name: 'Elena Rostova', handle: '@elena.r', init: 'ER', bg: '#DB2777' },
    { id: 'm3', name: 'Notify Everyone', handle: '@all • 6 members', init: 'ALL', bg: '#4F46E5' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Group Chat / Thread & @Mention (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Group Top Bar */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'Group Chat Top Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 60 dp',
        })}
        style={{
          height: 60,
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
          <AvatarCircle id={`${artboardId}-g-av`} name="Design Guild Icon" initials="DG" bgColor="#4F46E5" size={38} palette={p} />
          <div>
            <SpecText id={`${artboardId}-g-title`} name="Group Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
              Design Guild
            </SpecText>
            <SpecText id={`${artboardId}-g-sub`} name="Member Online Summary" variant="caption" color={p.statusOnline} colorToken={p.statusOnlineToken}>
              6 members • 4 online
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Phone size={18} color={p.textPrimary} />
          <Video size={19} color={p.textPrimary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Group Messages Stream */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          position: 'relative',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* System Pill */}
          <div style={{ alignSelf: 'center', padding: '4px 12px', borderRadius: 999, backgroundColor: p.surfaceSecondary }}>
            <SpecText id={`${artboardId}-sys-pill`} name="Group System Pill" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              Maya Lin created group Design Guild
            </SpecText>
          </div>

          {/* Sender 1 Bubble */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            <AvatarCircle id={`${artboardId}-s1-av`} name="Maya Avatar" initials="ML" bgColor="#4F46E5" size={28} palette={p} />
            <div
              {...inspectAttrs({
                id: `${artboardId}-b1`,
                name: 'Group Incoming Bubble (Maya)',
                role: 'bubble',
                bgToken: p.bubbleIncomingToken,
                sizeHint: 'max 258 dp × wrapContent',
              })}
              style={{
                maxWidth: 258,
                padding: '8px 12px',
                borderRadius: '16px 16px 16px 4px',
                backgroundColor: p.bubbleIncoming,
              }}
            >
              <SpecText id={`${artboardId}-s1-name`} name="Colored Sender Name" variant="badge" color="#4F46E5">
                Maya Lin • Admin
              </SpecText>
              <SpecText id={`${artboardId}-s1-txt`} name="Message Text" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ marginTop: 2 }}>
                Uploaded the Call Dock XML and Audio Preset specs. Ready for review!
              </SpecText>
            </div>
          </div>

          {/* Sender 2 Bubble */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            <AvatarCircle id={`${artboardId}-s2-av`} name="Arjun Avatar" initials="AP" bgColor="#0D9488" size={28} palette={p} />
            <div
              style={{
                maxWidth: 258,
                padding: '8px 12px',
                borderRadius: '16px 16px 16px 4px',
                backgroundColor: p.bubbleIncoming,
              }}
            >
              <SpecText id={`${artboardId}-s2-name`} name="Sender 2 Name" variant="badge" color="#0D9488">
                Arjun Patel
              </SpecText>
              <SpecText id={`${artboardId}-s2-txt`} name="Message Text" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ marginTop: 2 }}>
                Looks crisp! Checking Dark Mode tokens on my Pixel now.
              </SpecText>
            </div>
          </div>
        </div>

        {/* Mention Autocomplete Popup Card */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-mention-tray`,
            name: '@Mention Autocomplete Tray',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '8',
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.16)',
            overflow: 'hidden',
          }}
        >
          {mentions.map((m, idx) => (
            <div
              key={m.id}
              style={{
                padding: '8px 12px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: idx === 0 ? p.threadAccentBg : 'transparent',
              }}
            >
              <AvatarCircle id={`${artboardId}-m-av-${m.id}`} name={m.name} initials={m.init} bgColor={m.bg} size={30} palette={p} />
              <div style={{ flex: 1 }}>
                <SpecText id={`${artboardId}-m-n-${m.id}`} name="Mention Member Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                  {m.name}
                </SpecText>
                <SpecText id={`${artboardId}-m-h-${m.id}`} name="Mention Handle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {m.handle}
                </SpecText>
              </div>
              <AtSign size={14} color={idx === 0 ? p.brandPrimary : p.textTertiary} />
            </div>
          ))}
        </div>
      </div>

      {/* Group Composer typing @ar */}
      <div style={{ padding: '10px 12px', backgroundColor: p.bgCanvas, borderTop: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Paperclip size={18} color={p.textSecondary} />
        </div>
        <div style={{ flex: 1, height: 40, borderRadius: 20, backgroundColor: p.surfaceSecondary, padding: '0 14px', display: 'flex', alignItems: 'center' }}>
          <SpecText id={`${artboardId}-input-txt`} name="Draft with Mention" variant="bodyMessage" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Sending updated XML to <span style={{ color: p.brandPrimary, fontWeight: 600 }}>@ar</span>
          </SpecText>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Send size={17} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function GroupChatThreadLightScreen() {
  return <GroupChatThreadBase artboardId="group-thread-light" palette={LIGHT_PALETTE} />
}
export function GroupChatThreadDarkScreen() {
  return <GroupChatThreadBase artboardId="group-thread-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Group Info & Admin Controls
// ---------------------------------------------------------------------------
function GroupInfoAdminBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const members = [
    { id: 'u1', name: 'You (Alex Rivera)', sub: '@alex.rivera', init: 'AR', bg: '#0284C7', admin: true },
    { id: 'u2', name: 'Maya Lin', sub: '@maya.lin', init: 'ML', bg: '#4F46E5', admin: true },
    { id: 'u3', name: 'Arjun Patel', sub: '@arjun.patel', init: 'AP', bg: '#0D9488', admin: false },
    { id: 'u4', name: 'Elena Rostova', sub: '@elena.r', init: 'ER', bg: '#DB2777', admin: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Group Info & Admin (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Screen Header" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Group Info
        </SpecText>
        <MoreVertical size={18} color={p.textSecondary} />
      </div>

      <div className="phone-scroll-area" style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        {/* Group Hero Card */}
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
          <AvatarCircle id={`${artboardId}-hero-av`} name="Design Guild" initials="DG" bgColor="#4F46E5" size={72} palette={p} />
          <SpecText id={`${artboardId}-gname`} name="Group Title" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Design Guild
          </SpecText>
          <SpecText id={`${artboardId}-gmeta`} name="Group Member Count" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Group • 6 members
          </SpecText>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, width: '100%', marginTop: 10 }}>
            {[
              { id: 'aud', label: 'Audio', icon: <Phone size={17} color={p.brandPrimary} /> },
              { id: 'vid', label: 'Video', icon: <Video size={17} color={p.brandPrimary} /> },
              { id: 'srch', label: 'Search', icon: <Search size={17} color={p.brandPrimary} /> },
              { id: 'mute', label: 'Mute', icon: <BellOff size={17} color={p.textSecondary} /> },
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
                {b.icon}
                <SpecText id={`${artboardId}-qa-${b.id}`} name={b.label} variant="badge" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                  {b.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Media & Settings Strip */}
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ImageIcon size={16} color={p.brandPrimary} />
              <SpecText id={`${artboardId}-media-lbl`} name="Media Strip Title" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                Media, Docs & Links
              </SpecText>
            </div>
            <SpecText id={`${artboardId}-media-cnt`} name="Media Count" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
              32 items
            </SpecText>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, borderTop: `1px solid ${p.borderHairline}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} color={p.statusOnline} />
              <SpecText id={`${artboardId}-admin-appr`} name="Admin Approval Setting" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Approve new members
              </SpecText>
            </div>
            <MiniSwitch id={`${artboardId}-appr-sw`} on={true} palette={p} />
          </div>
        </div>

        {/* Member List with Admin Badges */}
        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          <div style={{ padding: '10px 12px', borderBottom: `1px solid ${p.borderHairline}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={15} color={p.brandPrimary} />
              <SpecText id={`${artboardId}-mem-hdr`} name="Members Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                6 Participants
              </SpecText>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Link2 size={14} color={p.brandPrimary} />
              <SpecText id={`${artboardId}-inv-link`} name="Invite via Link" variant="caption" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ fontWeight: 600 }}>
                Invite link
              </SpecText>
            </div>
          </div>

          {members.map((m, idx) => (
            <div
              key={m.id}
              style={{
                padding: '9px 12px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <AvatarCircle id={`${artboardId}-mem-av-${m.id}`} name={m.name} initials={m.init} bgColor={m.bg} size={36} palette={p} />
                <div>
                  <SpecText id={`${artboardId}-mem-n-${m.id}`} name="Member Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                    {m.name}
                  </SpecText>
                  <SpecText id={`${artboardId}-mem-s-${m.id}`} name="Member Handle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                    {m.sub}
                  </SpecText>
                </div>
              </div>
              {m.admin && (
                <div style={{ padding: '3px 8px', borderRadius: 999, backgroundColor: p.threadAccentBg }}>
                  <SpecText id={`${artboardId}-adm-${m.id}`} name="Admin Badge" variant="badge" color={p.threadAccentText} colorToken={p.threadAccentTextToken}>
                    Admin
                  </SpecText>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Exit Group Action */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-exit-btn`,
            name: 'Exit Group Button',
            role: 'button',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 44 dp',
          })}
          style={{
            height: 44,
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: '0 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <LogOut size={17} color={p.statusDanger} />
          <SpecText id={`${artboardId}-exit-txt`} name="Exit Group Text" variant="bodyPreview" color={p.statusDanger} colorToken={p.statusDangerToken} style={{ fontWeight: 600 }}>
            Exit Group
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function GroupInfoAdminLightScreen() {
  return <GroupInfoAdminBase artboardId="group-info-light" palette={LIGHT_PALETTE} />
}
export function GroupInfoAdminDarkScreen() {
  return <GroupInfoAdminBase artboardId="group-info-dark" palette={DARK_PALETTE} />
}
