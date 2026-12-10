import {
  ArrowLeft,
  AtSign,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  MessageCircle,
  Network,
  QrCode,
  Search,
  Send,
  UserPlus,
  Users,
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
import { DARK_PALETTE, LIGHT_PALETTE, TYPE_SCALE, type ThreadlyPalette } from '../tokens'

type NewChatTab = 'connections' | 'add-id' | 'discover'

function NewChatHeader({
  artboardId,
  activeTab,
  palette: p,
}: {
  artboardId: string
  activeTab: NewChatTab
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'
  const tabs: Array<{ key: NewChatTab; label: string }> = [
    { key: 'connections', label: 'Connections' },
    { key: 'add-id', label: 'Add by ID' },
    { key: 'discover', label: 'Discover 2nd/3rd' },
  ]

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-top-wrap`,
        name: 'New Chat Header & Tabs',
        role: 'column',
        bgToken: p.bgCanvasToken,
        borderToken: p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × wrapContent',
      })}
      style={{
        backgroundColor: p.bgCanvas,
        borderBottom: `1px solid ${p.borderHairline}`,
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        flexShrink: 0,
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-back-btn`,
              name: 'Close / Back Button',
              role: 'button',
              bgToken: p.surfacePrimaryToken,
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: p.surfacePrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={18} strokeWidth={2} color={p.textPrimary} />
          </div>
          <SpecText
            id={`${artboardId}-title`}
            name="Sheet Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            New Message
          </SpecText>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-qr-scan`,
            name: 'Scan QR ID Button',
            role: 'button',
            bgToken: p.brandSoftToken,
            sizeHint: '36 × 36 dp',
          })}
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: p.brandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <QrCode size={17} strokeWidth={2} color={p.brandPrimary} />
        </div>
      </div>

      {/* 3-Tab Segmented Switcher */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-tab-bar`,
          name: 'New Message Mode Tabs',
          role: 'row',
          bgToken: p.surfaceSecondaryToken,
          sizeHint: 'fillMaxWidth × 36 dp',
        })}
        style={{
          height: 36,
          padding: 3,
          borderRadius: 11,
          backgroundColor: p.surfaceSecondary,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1.25fr',
          gap: 3,
        }}
      >
        {tabs.map((tab) => {
          const active = tab.key === activeTab
          return (
            <div
              key={tab.key}
              {...inspectAttrs({
                id: `${artboardId}-tab-${tab.key}`,
                name: `Tab / ${tab.label}`,
                role: 'button',
                bgToken: active ? p.surfaceElevatedToken : 'Transparent',
                colorToken: active ? p.textPrimaryToken : p.textSecondaryToken,
                sizeHint: 'flex 1 × 30 dp',
              })}
              style={{
                borderRadius: 8,
                backgroundColor: active
                  ? isDark
                    ? p.surfaceElevated
                    : '#FFFFFF'
                  : 'transparent',
                boxShadow: active && !isDark ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SpecText
                id={`${artboardId}-tab-${tab.key}-lbl`}
                name={`${tab.label} Tab Label`}
                variant="badge"
                color={active ? p.textPrimary : p.textSecondary}
                colorToken={active ? p.textPrimaryToken : p.textSecondaryToken}
                style={{ fontSize: 11.5, fontWeight: active ? 700 : 500 }}
              >
                {tab.label}
              </SpecText>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function NewMessageConnectionsScreen() {
  const abId = 'new-msg-connections'
  const p = LIGHT_PALETTE

  const connections = [
    {
      id: 'c1',
      name: 'Maya Lin',
      handle: '@maya.lin',
      role: 'Product Designer · Threadly',
      initials: 'ML',
      bg: '#4F46E5',
      online: true,
    },
    {
      id: 'c2',
      name: 'Arjun Kapoor',
      handle: '@arjun.k',
      role: 'Mobile Lead · Android XML',
      initials: 'AK',
      bg: '#0EA5E9',
      online: true,
    },
    {
      id: 'c3',
      name: 'Noah Patel',
      handle: '@noah.p',
      role: 'Backend Systems · Go',
      initials: 'NP',
      bg: '#10B981',
      online: false,
    },
    {
      id: 'c4',
      name: 'Priya Sharma',
      handle: '@priya.s',
      role: 'QA & Release Engineering',
      initials: 'PS',
      bg: '#F59E0B',
      online: true,
    },
    {
      id: 'c5',
      name: 'Sora Takahashi',
      handle: '@sora.t',
      role: 'Audio/Video WebRTC',
      initials: 'ST',
      bg: '#EC4899',
      online: false,
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="New Chat / Existing Connections" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <NewChatHeader artboardId={abId} activeTab="connections" palette={p} />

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
        {/* Search Connections */}
        <div
          {...inspectAttrs({
            id: `${abId}-search-box`,
            name: 'Search Connections Input',
            role: 'input',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 42 dp',
          })}
          style={{
            height: 42,
            borderRadius: 12,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            paddingLeft: 12,
            paddingRight: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <Search size={16} color={p.textTertiary} />
          <SpecText
            id={`${abId}-search-ph`}
            name="Search Placeholder"
            variant="bodyPreview"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
          >
            Search 1st-degree connections or @handle
          </SpecText>
        </div>

        {/* Quick Entry Shortcuts Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-actions-card`,
            name: 'New Conversation Shortcuts Card',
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
            flexShrink: 0,
          }}
        >
          {[
            {
              id: 'grp',
              title: 'New Group Conversation',
              sub: 'Add up to 256 connections',
              icon: <Users size={16} color={p.brandPrimary} />,
              bg: p.brandSoft,
              badge: undefined,
            },
            {
              id: 'byid',
              title: 'Add Connection by User ID',
              sub: 'Connect directly using @handle',
              icon: <AtSign size={16} color="#0EA5E9" />,
              bg: '#EFF6FF',
              badge: undefined,
            },
            {
              id: 'disc',
              title: 'Discover 2nd & 3rd Connections',
              sub: 'Browse people via mutual connections',
              icon: <Compass size={16} color="#8B5CF6" />,
              bg: '#F5F3FF',
              badge: '22 near you',
            },
          ].map((act, idx) => (
            <div
              key={act.id}
              {...inspectAttrs({
                id: `${abId}-shortcut-${act.id}`,
                name: `Shortcut / ${act.title}`,
                role: 'row',
                sizeHint: 'fillMaxWidth × 56 dp',
              })}
              style={{
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : 'none',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  backgroundColor: act.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {act.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <SpecText
                  id={`${abId}-sc-${act.id}-t`}
                  name="Shortcut Title"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                  style={{ fontSize: 13.5 }}
                >
                  {act.title}
                </SpecText>
                <SpecText
                  id={`${abId}-sc-${act.id}-s`}
                  name="Shortcut Subtitle"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  {act.sub}
                </SpecText>
              </div>
              {act.badge && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 600,
                    padding: '2px 7px',
                    borderRadius: 999,
                    backgroundColor: p.threadAccentBg,
                    color: p.threadAccentText,
                  }}
                >
                  {act.badge}
                </span>
              )}
              <ChevronRight size={15} color={p.textTertiary} />
            </div>
          ))}
        </div>

        {/* 1st-Degree Existing Connections */}
        <SpecText
          id={`${abId}-conn-lbl`}
          name="Connections Section Label"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ paddingLeft: 4, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
        >
          EXISTING CONNECTIONS · 1ST DEGREE (5)
        </SpecText>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {connections.map((c) => (
            <div
              key={c.id}
              {...inspectAttrs({
                id: `${abId}-conn-${c.id}`,
                name: `Connection Row / ${c.name}`,
                role: 'surface',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × 66 dp',
              })}
              style={{
                padding: '10px 12px',
                borderRadius: 15,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                gap: 11,
              }}
            >
              <AvatarCircle
                id={`${abId}-conn-${c.id}-av`}
                name={c.name}
                initials={c.initials}
                bgColor={c.bg}
                size={42}
                online={c.online}
                palette={p}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <SpecText
                    id={`${abId}-conn-${c.id}-name`}
                    name="Connection Name"
                    variant="titleMedium"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                    style={{ fontSize: 14 }}
                  >
                    {c.name}
                  </SpecText>
                  <span
                    {...inspectAttrs({
                      id: `${abId}-conn-${c.id}-deg`,
                      name: '1st Degree Pill',
                      role: 'badge',
                      bgToken: 'Degree / 1st Green Soft',
                    })}
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: 999,
                      backgroundColor: '#ECFDF5',
                      color: '#059669',
                    }}
                  >
                    1st
                  </span>
                </div>
                <SpecText
                  id={`${abId}-conn-${c.id}-sub`}
                  name="Handle & Role"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{
                    fontWeight: 400,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {c.handle} · {c.role}
                </SpecText>
              </div>
              <div
                {...inspectAttrs({
                  id: `${abId}-conn-${c.id}-msg`,
                  name: 'Message Connection Button',
                  role: 'button',
                  bgToken: p.brandSoftToken,
                  sizeHint: '34 × 34 dp',
                })}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  backgroundColor: p.brandSoft,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <MessageCircle size={16} strokeWidth={2} color={p.brandPrimary} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function NewMessageAddByIdScreen() {
  const abId = 'new-msg-add-id'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="New Chat / Add Connection by ID" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <NewChatHeader artboardId={abId} activeTab="add-id" palette={p} />

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <SpecText
              id={`${abId}-id-label`}
              name="User ID Lookup Label"
              variant="labelMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Find &amp; connect by Threadly User ID
            </SpecText>
            <SpecText
              id={`${abId}-id-hint`}
              name="User ID Lookup Hint"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              Enter an exact @handle to connect or start a direct message.
            </SpecText>
          </div>

          {/* @userid Input Field */}
          <div
            {...inspectAttrs({
              id: `${abId}-id-input`,
              name: 'Add by User ID Input',
              role: 'input',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: 'fillMaxWidth × 50 dp',
            })}
            style={{
              height: 50,
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1.5px solid ${p.brandPrimary}`,
              boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.10)',
              paddingLeft: 10,
              paddingRight: 12,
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
                  borderRadius: 9,
                  backgroundColor: p.threadAccentBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AtSign size={15} strokeWidth={2.4} color={p.threadAccentText} />
              </div>
              <span
                {...inspectAttrs({
                  id: `${abId}-id-query`,
                  name: 'Entered User ID Query',
                  role: 'text',
                  colorToken: p.textPrimaryToken,
                  typeToken: 'Mono / User ID Value',
                })}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 600,
                  color: p.textPrimary,
                }}
              >
                elena.rostova
              </span>
            </div>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: p.surfaceSecondary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={12} color={p.textSecondary} />
            </div>
          </div>

          {/* Matched User Result Card */}
          <div
            {...inspectAttrs({
              id: `${abId}-match-card`,
              name: 'Matched User Profile Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              padding: 16,
              borderRadius: 18,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AvatarCircle
                id={`${abId}-match-avatar`}
                name="Elena Rostova Avatar"
                initials="ER"
                bgColor="#8B5CF6"
                bgToken="Avatar / Violet"
                size={52}
                online
                palette={p}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <SpecText
                    id={`${abId}-match-name`}
                    name="Matched User Name"
                    variant="screenTitle"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                    style={{ fontSize: 16 }}
                  >
                    Elena Rostova
                  </SpecText>
                  <span
                    {...inspectAttrs({
                      id: `${abId}-match-degree`,
                      name: '2nd Degree Badge',
                      role: 'badge',
                      bgToken: p.threadAccentBgToken,
                      colorToken: p.threadAccentTextToken,
                    })}
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 999,
                      backgroundColor: p.threadAccentBg,
                      color: p.threadAccentText,
                    }}
                  >
                    2nd
                  </span>
                </div>
                <SpecText
                  id={`${abId}-match-handle`}
                  name="Matched Handle"
                  variant="caption"
                  color={p.brandPrimary}
                  colorToken={p.brandPrimaryToken}
                  style={{ fontWeight: 600 }}
                >
                  @elena.rostova
                </SpecText>
                <SpecText
                  id={`${abId}-match-bio`}
                  name="Matched Bio"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  Staff Distributed Systems · Zurich
                </SpecText>
              </div>
            </div>

            {/* Mutual Connection Row */}
            <div
              {...inspectAttrs({
                id: `${abId}-mutual-pill`,
                name: 'Mutual Connections Bar',
                role: 'row',
                bgToken: p.surfacePrimaryToken,
                sizeHint: 'fillMaxWidth × 34 dp',
              })}
              style={{
                padding: '7px 10px',
                borderRadius: 10,
                backgroundColor: p.surfacePrimary,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Network size={14} color={p.brandPrimary} />
              <SpecText
                id={`${abId}-mutual-text`}
                name="Mutual Connections Copy"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 500 }}
              >
                2 mutual connections · Maya Lin, Noah Patel
              </SpecText>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div
                {...inspectAttrs({
                  id: `${abId}-add-conn-btn`,
                  name: 'Add Connection CTA',
                  role: 'button',
                  bgToken: p.brandSoftToken,
                  colorToken: p.brandPrimaryToken,
                  sizeHint: 'flex 1 × 44 dp',
                })}
                style={{
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: p.brandSoft,
                  color: p.brandPrimary,
                  fontSize: 13.5,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <UserPlus size={15} strokeWidth={2.2} />
                <span>Add Connection</span>
              </div>

              <div
                {...inspectAttrs({
                  id: `${abId}-send-msg-btn`,
                  name: 'Send Direct Message CTA',
                  role: 'button',
                  bgToken: p.brandPrimaryToken,
                  colorToken: p.brandOnPrimaryToken,
                  sizeHint: 'flex 1 × 44 dp',
                })}
                style={{
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: p.brandPrimary,
                  color: '#FFFFFF',
                  fontSize: 13.5,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Send size={14.5} strokeWidth={2.2} />
                <span>Message</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Share Own User ID Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-own-id-card`,
            name: 'My Shareable User ID Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 66 dp',
          })}
          style={{
            padding: 12,
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${abId}-own-lbl`}
              name="Own ID Label"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              Your Threadly ID
            </SpecText>
            <SpecText
              id={`${abId}-own-val`}
              name="Own User ID Handle"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              @maya.lin
            </SpecText>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-copy-id-btn`,
                name: 'Copy Own ID Button',
                role: 'button',
                bgToken: p.surfaceSecondaryToken,
                sizeHint: 'wrapContent × 34 dp',
              })}
              style={{
                height: 34,
                paddingLeft: 10,
                paddingRight: 10,
                borderRadius: 10,
                backgroundColor: p.surfaceSecondary,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12,
                fontWeight: 600,
                color: p.textPrimary,
              }}
            >
              <Copy size={13} />
              <span>Copy ID</span>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

function DiscoverBase({
  artboardId,
  title,
  palette: p,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'

  const degreeChips = [
    { key: 'all', label: 'All Degrees', active: true },
    { key: '2nd', label: '2nd Degree · 8', active: false },
    { key: '3rd', label: '3rd Degree · 14', active: false },
  ]

  const candidates = [
    {
      id: 'd1',
      name: 'Liam Chen',
      handle: '@liam.chen',
      role: 'Senior Android Engineer · Kotlin & Compose',
      initials: 'LC',
      bg: '#06B6D4',
      degree: '2nd' as const,
      path: 'Connected via Maya Lin & 3 mutuals',
      mutualInitials: ['ML', 'NP'],
      pending: false,
    },
    {
      id: 'd2',
      name: 'Hannah Brooks',
      handle: '@hannah.b',
      role: 'Design Systems Lead · Threadly Partner',
      initials: 'HB',
      bg: '#8B5CF6',
      degree: '2nd' as const,
      path: 'Connected via Arjun Kapoor',
      mutualInitials: ['AK'],
      pending: true,
    },
    {
      id: 'd3',
      name: 'Marcus Vance',
      handle: '@m.vance',
      role: 'Security Architect · E2EE Protocols',
      initials: 'MV',
      bg: '#F97316',
      degree: '3rd' as const,
      path: '3rd degree · Path: Noah → Sora → Marcus',
      mutualInitials: ['NP', 'ST'],
      pending: false,
    },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <NewChatHeader artboardId={artboardId} activeTab="discover" palette={p} />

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
        {/* Degree Filter Chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
          {degreeChips.map((chip) => (
            <div
              key={chip.key}
              {...inspectAttrs({
                id: `${artboardId}-deg-chip-${chip.key}`,
                name: `Degree Filter / ${chip.label}`,
                role: 'chip',
                bgToken: chip.active ? p.brandPrimaryToken : p.surfaceElevatedToken,
                colorToken: chip.active ? p.brandOnPrimaryToken : p.textSecondaryToken,
                typeToken: TYPE_SCALE.labelMedium.token,
                borderToken: chip.active ? undefined : p.borderHairlineToken,
                sizeHint: 'wrapContent × 30 dp',
              })}
              style={{
                height: 30,
                paddingLeft: 11,
                paddingRight: 11,
                borderRadius: 999,
                backgroundColor: chip.active ? p.brandPrimary : p.surfaceElevated,
                border: chip.active ? 'none' : `1px solid ${p.borderHairline}`,
                color: chip.active ? '#FFFFFF' : p.textSecondary,
                fontSize: 12,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {chip.label}
            </div>
          ))}
        </div>

        {/* LinkedIn-style Network Discovery Banner */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-network-banner`,
            name: 'Network Graph Discovery Banner',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: '10px 12px',
            borderRadius: 14,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            flexShrink: 0,
          }}
        >
          <Compass size={18} strokeWidth={2} color={p.threadAccentText} style={{ flexShrink: 0 }} />
          <SpecText
            id={`${artboardId}-banner-copy`}
            name="Discovery Explanation Copy"
            variant="caption"
            color={p.threadAccentText}
            colorToken={p.threadAccentTextToken}
            style={{ fontWeight: 500, lineHeight: '16px' }}
          >
            People in your extended network (2nd &amp; 3rd degree) based on your existing connections.
          </SpecText>
        </div>

        {/* Discovery Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {candidates.map((person) => {
            const is2nd = person.degree === '2nd'
            return (
              <div
                key={person.id}
                {...inspectAttrs({
                  id: `${artboardId}-card-${person.id}`,
                  name: `Discover Card / ${person.name} (${person.degree})`,
                  role: 'surface',
                  bgToken: p.surfaceElevatedToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: 'fillMaxWidth × wrapContent',
                })}
                style={{
                  padding: 13,
                  borderRadius: 16,
                  backgroundColor: p.surfaceElevated,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  flexShrink: 0,
                }}
              >
                {/* Header Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <AvatarCircle
                    id={`${artboardId}-${person.id}-av`}
                    name={person.name}
                    initials={person.initials}
                    bgColor={person.bg}
                    size={46}
                    palette={p}
                  />
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <SpecText
                        id={`${artboardId}-${person.id}-name`}
                        name="Candidate Name"
                        variant="titleMedium"
                        color={p.textPrimary}
                        colorToken={p.textPrimaryToken}
                      >
                        {person.name}
                      </SpecText>
                      <span
                        {...inspectAttrs({
                          id: `${artboardId}-${person.id}-deg-badge`,
                          name: `${person.degree} Degree Badge`,
                          role: 'badge',
                          bgToken: is2nd ? p.threadAccentBgToken : p.surfaceSecondaryToken,
                          colorToken: is2nd ? p.threadAccentTextToken : p.textSecondaryToken,
                        })}
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '1px 7px',
                          borderRadius: 999,
                          backgroundColor: is2nd ? p.threadAccentBg : p.surfaceSecondary,
                          color: is2nd ? p.threadAccentText : p.textSecondary,
                        }}
                      >
                        {person.degree}
                      </span>
                    </div>
                    <SpecText
                      id={`${artboardId}-${person.id}-role`}
                      name="Handle & Role"
                      variant="caption"
                      color={p.textSecondary}
                      colorToken={p.textSecondaryToken}
                      style={{
                        fontWeight: 400,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {person.handle} · {person.role}
                    </SpecText>
                  </div>
                </div>

                {/* Mutual Path Row */}
                <div
                  {...inspectAttrs({
                    id: `${artboardId}-${person.id}-path`,
                    name: 'Connection Degree Path',
                    role: 'row',
                    bgToken: p.surfacePrimaryToken,
                    sizeHint: 'fillMaxWidth × 28 dp',
                  })}
                  style={{
                    padding: '5px 9px',
                    borderRadius: 9,
                    backgroundColor: p.surfacePrimary,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {person.mutualInitials.map((m, idx) => (
                      <div
                        key={m}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          backgroundColor: idx === 0 ? p.brandPrimary : '#10B981',
                          border: `1.5px solid ${p.surfacePrimary}`,
                          marginLeft: idx > 0 ? -5 : 0,
                          fontSize: 8,
                          fontWeight: 700,
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                  <SpecText
                    id={`${artboardId}-${person.id}-path-txt`}
                    name="Mutual Path Text"
                    variant="caption"
                    color={p.textSecondary}
                    colorToken={p.textSecondaryToken}
                    style={{ fontWeight: 500, fontSize: 11 }}
                  >
                    {person.path}
                  </SpecText>
                </div>

                {/* Action Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div
                    {...inspectAttrs({
                      id: `${artboardId}-${person.id}-connect-btn`,
                      name: person.pending ? 'Request Sent Button' : 'Connect Button',
                      role: 'button',
                      bgToken: person.pending ? p.surfaceSecondaryToken : p.brandSoftToken,
                      colorToken: person.pending ? p.textSecondaryToken : p.brandPrimaryToken,
                      sizeHint: 'flex 1 × 36 dp',
                    })}
                    style={{
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: person.pending ? p.surfaceSecondary : p.brandSoft,
                      color: person.pending ? p.textSecondary : p.brandPrimary,
                      fontSize: 12.5,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                    }}
                  >
                    {person.pending ? <Clock size={13.5} /> : <UserPlus size={13.5} />}
                    <span>{person.pending ? 'Request Sent' : 'Connect'}</span>
                  </div>

                  <div
                    {...inspectAttrs({
                      id: `${artboardId}-${person.id}-msg-btn`,
                      name: is2nd ? 'Direct Message Button' : 'Message Request Button',
                      role: 'button',
                      bgToken: is2nd ? p.brandPrimaryToken : p.surfaceElevatedToken,
                      borderToken: is2nd ? undefined : p.borderHairlineToken,
                      sizeHint: 'flex 1 × 36 dp',
                    })}
                    style={{
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: is2nd
                        ? p.brandPrimary
                        : isDark
                          ? p.surfaceSecondary
                          : '#FFFFFF',
                      border: is2nd ? 'none' : `1px solid ${p.borderHairline}`,
                      color: is2nd ? '#FFFFFF' : p.textPrimary,
                      fontSize: 12.5,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                    }}
                  >
                    <Send size={13} />
                    <span>{is2nd ? 'Message' : 'Intro Request'}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function NewMessageDiscoverScreen() {
  return (
    <DiscoverBase
      artboardId="new-msg-discover"
      title="New Chat / Discover 2nd & 3rd"
      palette={LIGHT_PALETTE}
    />
  )
}

export function NewMessageDiscoverDarkScreen() {
  return (
    <DiscoverBase
      artboardId="new-msg-discover-dark"
      title="New Chat / Discover (Dark Mode)"
      palette={DARK_PALETTE}
    />
  )
}
