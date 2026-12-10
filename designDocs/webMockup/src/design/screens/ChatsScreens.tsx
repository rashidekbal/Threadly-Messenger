import {
  Search,
  SquarePen,
  GitBranch,
  MessageSquarePlus,
  Pin,
  Settings,
  X,
  ArrowUpRight,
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
import {
  DoubleCheckIcon,
  EmptyInboxIllustration,
  ThreadlyLogoMark,
} from '../components/ThreadlyIcons'
import { LIGHT_PALETTE, TYPE_SCALE } from '../tokens'

const p = LIGHT_PALETTE

interface ChatPreviewItem {
  id: string
  name: string
  initials: string
  avatarBg: string
  avatarToken: string
  preview: string
  time: string
  unread?: number
  online?: boolean
  pinned?: boolean
  threadReplies?: number
  typing?: boolean
  sentRead?: boolean
}

const CHATS_DATA: ChatPreviewItem[] = [
  {
    id: 'c1',
    name: 'Maya Lin',
    initials: 'ML',
    avatarBg: '#4F46E5',
    avatarToken: 'Avatar / Indigo',
    preview: 'Typing a reply...',
    time: '9:40 AM',
    unread: 2,
    online: true,
    pinned: true,
    typing: true,
  },
  {
    id: 'c2',
    name: 'Design Systems',
    initials: 'DS',
    avatarBg: '#0EA5E9',
    avatarToken: 'Avatar / Sky',
    preview: 'Arjun: Updated the card radius to 16 dp across mobile.',
    time: '9:24 AM',
    unread: 2,
    threadReplies: 5,
    pinned: true,
  },
  {
    id: 'c3',
    name: 'Noah Patel',
    initials: 'NP',
    avatarBg: '#10B981',
    avatarToken: 'Avatar / Emerald',
    preview: 'Shared the API latency benchmark for WebSocket sync.',
    time: 'Yesterday',
    online: true,
    sentRead: true,
  },
  {
    id: 'c4',
    name: 'Release Crew',
    initials: 'RC',
    avatarBg: '#F59E0B',
    avatarToken: 'Avatar / Amber',
    preview: 'Priya: QA sign-off is green on build 2.4.1.',
    time: 'Yesterday',
    threadReplies: 3,
  },
  {
    id: 'c5',
    name: 'Sora Takahashi',
    initials: 'ST',
    avatarBg: '#EC4899',
    avatarToken: 'Avatar / Rose',
    preview: 'Let us review the voice waveform spacing tomorrow.',
    time: 'Tue',
    sentRead: true,
  },
  {
    id: 'c6',
    name: 'Elena Rostova',
    initials: 'ER',
    avatarBg: '#8B5CF6',
    avatarToken: 'Avatar / Violet',
    preview: 'Thanks! Pinned that thread for the sprint kickoff.',
    time: 'Mon',
  },
]

export function ChatsDefaultScreen() {
  const abId = 'chats-default'
  const chips = [
    { key: 'all', label: 'All', active: true },
    { key: 'unread', label: 'Unread · 4', active: false },
    { key: 'threads', label: 'Threads', active: false },
    { key: 'groups', label: 'Groups', active: false },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Chats / Default" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top App Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-header`,
          name: 'Top App Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
          paddingLeft: 20,
          paddingRight: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div
          {...inspectAttrs({
            id: `${abId}-brand-lockup`,
            name: 'Brand Lockup',
            role: 'row',
            sizeHint: 'wrapContent × 30 dp',
          })}
          style={{ display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-logo-mark`,
              name: 'Threadly Logo Mark',
              role: 'icon',
              bgToken: p.brandPrimaryToken,
              sizeHint: '28 × 28 dp',
            })}
            data-icon-name="ThreadlyLogoMark"
            data-icon-stroke="1.9"
            style={{ display: 'inline-flex' }}
          >
            <ThreadlyLogoMark size={28} color={p.brandPrimary} />
          </div>
          <SpecText
            id={`${abId}-brand-title`}
            name="App Title"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Threadly
          </SpecText>
        </div>

        <div
          {...inspectAttrs({
            id: `${abId}-header-actions`,
            name: 'Header Action Buttons',
            role: 'row',
            sizeHint: 'wrapContent × 38 dp',
          })}
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-settings-btn`,
              name: 'Settings Icon Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              sizeHint: '38 × 38 dp',
              notes: 'Opens Settings screen',
            })}
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              {...inspectAttrs({
                id: `${abId}-settings-icon`,
                name: 'Settings Gear Icon',
                role: 'icon',
                colorToken: p.textSecondaryToken,
              })}
              data-icon-name="Settings"
              data-icon-stroke="2"
              style={{ display: 'inline-flex', color: p.textSecondary }}
            >
              <Settings size={18} strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>

      {/* Search Pill */}
      <div
        {...inspectAttrs({
          id: `${abId}-search-wrap`,
          name: 'Search Bar Container',
          role: 'container',
          sizeHint: 'fillMaxWidth × 52 dp',
        })}
        style={{
          paddingLeft: 20,
          paddingRight: 20,
          paddingTop: 4,
          paddingBottom: 8,
          flexShrink: 0,
        }}
      >
        <div
          {...inspectAttrs({
            id: `${abId}-search-pill`,
            name: 'Search Trigger Field',
            role: 'input',
            bgToken: p.surfaceSecondaryToken,
            sizeHint: 'fillMaxWidth × 40 dp',
          })}
          style={{
            height: 40,
            borderRadius: 12,
            backgroundColor: p.surfaceSecondary,
            paddingLeft: 12,
            paddingRight: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            {...inspectAttrs({
              id: `${abId}-search-icon`,
              name: 'Search Icon',
              role: 'icon',
              colorToken: p.textTertiaryToken,
            })}
            data-icon-name="Search"
            data-icon-stroke="2"
            style={{ display: 'inline-flex', color: p.textTertiary }}
          >
            <Search size={16} strokeWidth={2} />
          </span>
          <SpecText
            id={`${abId}-search-placeholder`}
            name="Search Placeholder"
            variant="bodyPreview"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
          >
            Search messages, threads, people
          </SpecText>
        </div>
      </div>

      {/* Filter Chips */}
      <div
        {...inspectAttrs({
          id: `${abId}-chips-row`,
          name: 'Filter Chips Row',
          role: 'row',
          sizeHint: 'fillMaxWidth × 44 dp',
        })}
        style={{
          paddingLeft: 20,
          paddingRight: 20,
          paddingTop: 4,
          paddingBottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0,
        }}
      >
        {chips.map((chip) => (
          <div
            key={chip.key}
            {...inspectAttrs({
              id: `${abId}-chip-${chip.key}`,
              name: `Filter Chip / ${chip.label}`,
              role: 'chip',
              bgToken: chip.active ? p.brandPrimaryToken : p.surfacePrimaryToken,
              colorToken: chip.active ? p.brandOnPrimaryToken : p.textSecondaryToken,
              typeToken: TYPE_SCALE.labelMedium.token,
              borderToken: chip.active ? undefined : p.borderHairlineToken,
              sizeHint: 'wrapContent × 30 dp',
            })}
            style={{
              height: 30,
              paddingLeft: 12,
              paddingRight: 12,
              borderRadius: 999,
              backgroundColor: chip.active ? p.brandPrimary : p.surfacePrimary,
              border: chip.active ? 'none' : `1px solid ${p.borderHairline}`,
              color: chip.active ? p.brandOnPrimary : p.textSecondary,
              fontSize: 13,
              fontWeight: 600,
              lineHeight: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {chip.label}
          </div>
        ))}
      </div>

      {/* Chat List */}
      <div
        {...inspectAttrs({
          id: `${abId}-list`,
          name: 'Conversations Scroll List',
          role: 'column',
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 2,
        }}
      >
        {CHATS_DATA.map((item) => (
          <div
            key={item.id}
            {...inspectAttrs({
              id: `${abId}-row-${item.id}`,
              name: `Chat Row / ${item.name}`,
              role: 'row',
              bgToken: item.unread ? p.surfacePrimaryToken : p.bgCanvasToken,
              sizeHint: 'fillMaxWidth × 74 dp',
            })}
            style={{
              paddingLeft: 20,
              paddingRight: 20,
              paddingTop: 12,
              paddingBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: item.unread ? 'rgba(79, 70, 229, 0.035)' : p.bgCanvas,
            }}
          >
            <AvatarCircle
              id={`${abId}-avatar-${item.id}`}
              name={`${item.name} Avatar`}
              initials={item.initials}
              bgColor={item.avatarBg}
              bgToken={item.avatarToken}
              size={48}
              online={item.online}
              palette={p}
            />

            <div
              {...inspectAttrs({
                id: `${abId}-row-${item.id}-content`,
                name: 'Row Text Column',
                role: 'column',
                sizeHint: 'flex 1 × wrapContent',
              })}
              style={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {/* Top line: Name + Pin + Timestamp */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <SpecText
                    id={`${abId}-row-${item.id}-name`}
                    name="Contact / Group Name"
                    variant="titleMedium"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.name}
                  </SpecText>
                  {item.pinned && (
                    <span
                      {...inspectAttrs({
                        id: `${abId}-row-${item.id}-pin`,
                        name: 'Pinned Icon',
                        role: 'icon',
                        colorToken: p.textTertiaryToken,
                      })}
                      data-icon-name="Pin"
                      data-icon-stroke="2"
                      style={{ display: 'inline-flex', color: p.textTertiary }}
                    >
                      <Pin size={12} strokeWidth={2} />
                    </span>
                  )}
                </div>
                <SpecText
                  id={`${abId}-row-${item.id}-time`}
                  name="Timestamp"
                  variant="caption"
                  color={item.unread ? p.brandPrimary : p.textTertiary}
                  colorToken={item.unread ? p.brandPrimaryToken : p.textTertiaryToken}
                  style={{ flexShrink: 0 }}
                >
                  {item.time}
                </SpecText>
              </div>

              {/* Bottom line: Preview + Thread Pill / Unread Badge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0, flex: 1 }}>
                  {item.sentRead && (
                    <span
                      {...inspectAttrs({
                        id: `${abId}-row-${item.id}-read`,
                        name: 'Read Receipt Check',
                        role: 'icon',
                        colorToken: p.brandPrimaryToken,
                      })}
                      data-icon-name="DoubleCheck"
                      data-icon-stroke="1.6"
                      style={{ display: 'inline-flex', color: p.brandPrimary, flexShrink: 0 }}
                    >
                      <DoubleCheckIcon size={14} color={p.brandPrimary} />
                    </span>
                  )}
                  <SpecText
                    id={`${abId}-row-${item.id}-preview`}
                    name="Message Preview"
                    variant="bodyPreview"
                    color={item.typing ? p.brandPrimary : p.textSecondary}
                    colorToken={item.typing ? p.brandPrimaryToken : p.textSecondaryToken}
                    maxLines="1"
                    style={{
                      fontStyle: item.typing ? 'italic' : 'normal',
                      fontWeight: item.typing ? 500 : 400,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.preview}
                  </SpecText>
                </div>

                {item.threadReplies && !item.unread && (
                  <div
                    {...inspectAttrs({
                      id: `${abId}-row-${item.id}-thread-pill`,
                      name: 'Thread Reply Count Pill',
                      role: 'badge',
                      bgToken: p.threadAccentBgToken,
                      sizeHint: 'wrapContent × 20 dp',
                    })}
                    style={{
                      height: 20,
                      paddingLeft: 7,
                      paddingRight: 7,
                      borderRadius: 999,
                      backgroundColor: p.threadAccentBg,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 3,
                      flexShrink: 0,
                    }}
                  >
                    <GitBranch size={11} strokeWidth={2.2} color={p.threadAccentText} />
                    <SpecText
                      id={`${abId}-row-${item.id}-thread-count`}
                      name="Thread Count Label"
                      variant="badge"
                      color={p.threadAccentText}
                      colorToken={p.threadAccentTextToken}
                    >
                      {item.threadReplies}
                    </SpecText>
                  </div>
                )}

                {item.unread && (
                  <div
                    {...inspectAttrs({
                      id: `${abId}-row-${item.id}-unread`,
                      name: 'Unread Count Badge',
                      role: 'badge',
                      bgToken: p.brandPrimaryToken,
                      colorToken: p.brandOnPrimaryToken,
                      typeToken: TYPE_SCALE.badge.token,
                      sizeHint: '20 × 20 dp',
                    })}
                    style={{
                      minWidth: 20,
                      height: 20,
                      paddingLeft: 6,
                      paddingRight: 6,
                      borderRadius: 999,
                      backgroundColor: p.brandPrimary,
                      color: p.brandOnPrimary,
                      fontSize: 11,
                      fontWeight: 700,
                      lineHeight: '20px',
                      textAlign: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.unread}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button (New Message / Connections / Discover) */}
      <div
        {...inspectAttrs({
          id: `${abId}-fab-new-chat`,
          name: 'New Conversation FAB',
          role: 'button',
          bgToken: p.brandPrimaryToken,
          elevationDp: '6',
          sizeHint: '56 × 56 dp',
          notes: 'Opens New Message / Add by ID / Discover 2nd & 3rd sheet',
        })}
        style={{
          position: 'absolute',
          right: 18,
          bottom: 102,
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: p.brandPrimary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 24px rgba(79, 70, 229, 0.36)',
          zIndex: 10,
        }}
      >
        <span
          {...inspectAttrs({
            id: `${abId}-fab-icon`,
            name: 'FAB Compose Icon',
            role: 'icon',
            colorToken: p.brandOnPrimaryToken,
          })}
          data-icon-name="MessageSquarePlus"
          data-icon-stroke="2.1"
          style={{ display: 'inline-flex', color: '#FFFFFF' }}
        >
          <MessageSquarePlus size={22} strokeWidth={2.1} />
        </span>
      </div>

      <BottomNavBar artboardId={abId} palette={p} activeTab="chats" unreadBadge={4} />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export function ChatsSearchActiveScreen() {
  const abId = 'chats-search'

  const quickPeople = [
    { id: 'qp1', name: 'Maya', initials: 'ML', bg: '#4F46E5' },
    { id: 'qp2', name: 'Arjun', initials: 'AK', bg: '#0EA5E9' },
    { id: 'qp3', name: 'Noah', initials: 'NP', bg: '#10B981' },
    { id: 'qp4', name: 'Priya', initials: 'PS', bg: '#F59E0B' },
    { id: 'qp5', name: 'Sora', initials: 'ST', bg: '#EC4899' },
  ]

  const hits = [
    {
      id: 'h1',
      sender: 'Design Systems',
      time: '9:24 AM',
      before: 'Finalized mobile token sheet for ',
      match: 'launch',
      after: ' review.',
      thread: 'Thread · 5 replies',
    },
    {
      id: 'h2',
      sender: 'Maya Lin',
      time: 'Yesterday',
      before: 'Let us confirm the ',
      match: 'launch',
      after: ' checklist in Kotlin Compose.',
      thread: 'Direct Message',
    },
    {
      id: 'h3',
      sender: 'Release Crew',
      time: 'Tue',
      before: 'Staging server ready ahead of ',
      match: 'launch',
      after: ' window.',
      thread: 'Thread · 3 replies',
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Chats / Search Active" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Focused Search Header */}
      <div
        {...inspectAttrs({
          id: `${abId}-search-header`,
          name: 'Active Search Header',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 60 dp',
        })}
        style={{
          height: 60,
          paddingLeft: 16,
          paddingRight: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div
          {...inspectAttrs({
            id: `${abId}-search-box`,
            name: 'Focused Search Field',
            role: 'input',
            bgToken: p.bgCanvasToken,
            borderToken: p.brandPrimaryToken,
            sizeHint: 'flex 1 × 40 dp',
          })}
          style={{
            flex: 1,
            height: 40,
            borderRadius: 12,
            backgroundColor: p.bgCanvas,
            border: `1.5px solid ${p.brandPrimary}`,
            paddingLeft: 12,
            paddingRight: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.10)',
          }}
        >
          <span
            {...inspectAttrs({
              id: `${abId}-search-icon`,
              name: 'Search Icon',
              role: 'icon',
              colorToken: p.brandPrimaryToken,
            })}
            data-icon-name="Search"
            data-icon-stroke="2"
            style={{ display: 'inline-flex', color: p.brandPrimary }}
          >
            <Search size={16} strokeWidth={2} />
          </span>
          <SpecText
            id={`${abId}-query-text`}
            name="Search Query Text"
            variant="bodyMessage"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ flex: 1 }}
          >
            launch
          </SpecText>
          <div
            {...inspectAttrs({
              id: `${abId}-clear-btn`,
              name: 'Clear Query Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              sizeHint: '20 × 20 dp',
            })}
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={12} strokeWidth={2.4} color={p.textSecondary} />
          </div>
        </div>

        <SpecText
          id={`${abId}-cancel-btn`}
          name="Cancel Search Action"
          variant="labelMedium"
          color={p.brandPrimary}
          colorToken={p.brandPrimaryToken}
          style={{ paddingLeft: 4, paddingRight: 4 }}
        >
          Cancel
        </SpecText>
      </div>

      {/* People Strip */}
      <div
        {...inspectAttrs({
          id: `${abId}-people-section`,
          name: 'Suggested People Section',
          role: 'column',
          sizeHint: 'fillMaxWidth × 114 dp',
        })}
        style={{
          paddingTop: 16,
          paddingBottom: 14,
          paddingLeft: 20,
          paddingRight: 20,
          borderBottom: `1px solid ${p.borderHairline}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <SpecText
          id={`${abId}-people-label`}
          name="Section Label"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 700 }}
        >
          RECENT CONTACTS
        </SpecText>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {quickPeople.map((person) => (
            <div
              key={person.id}
              {...inspectAttrs({
                id: `${abId}-${person.id}`,
                name: `Quick Contact / ${person.name}`,
                role: 'column',
                sizeHint: '52 × 66 dp',
              })}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <AvatarCircle
                id={`${abId}-${person.id}-avatar`}
                name={person.name}
                initials={person.initials}
                bgColor={person.bg}
                size={46}
                palette={p}
              />
              <SpecText
                id={`${abId}-${person.id}-name`}
                name="Contact First Name"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                {person.name}
              </SpecText>
            </div>
          ))}
        </div>
      </div>

      {/* Search Results */}
      <div
        {...inspectAttrs({
          id: `${abId}-results-wrap`,
          name: 'Search Results List',
          role: 'column',
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingTop: 16,
          paddingLeft: 20,
          paddingRight: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <SpecText
          id={`${abId}-results-label`}
          name="Results Section Header"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 700, marginBottom: 2 }}
        >
          MESSAGES & THREADS (3)
        </SpecText>

        {hits.map((hit) => (
          <div
            key={hit.id}
            {...inspectAttrs({
              id: `${abId}-${hit.id}-card`,
              name: `Search Result Card / ${hit.sender}`,
              role: 'surface',
              bgToken: p.surfacePrimaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 84 dp',
            })}
            style={{
              padding: 14,
              borderRadius: 16,
              backgroundColor: p.surfacePrimary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SpecText
                id={`${abId}-${hit.id}-sender`}
                name="Result Sender"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                {hit.sender}
              </SpecText>
              <SpecText
                id={`${abId}-${hit.id}-time`}
                name="Result Timestamp"
                variant="caption"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
              >
                {hit.time}
              </SpecText>
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-${hit.id}-snippet`,
                name: 'Matched Message Snippet',
                role: 'text',
                colorToken: p.textSecondaryToken,
                typeToken: TYPE_SCALE.bodyPreview.token,
              })}
              style={{
                fontSize: 13.5,
                lineHeight: '18px',
                color: p.textSecondary,
              }}
            >
              {hit.before}
              <span
                {...inspectAttrs({
                  id: `${abId}-${hit.id}-highlight`,
                  name: 'Search Match Highlight',
                  role: 'badge',
                  bgToken: p.threadAccentBgToken,
                  colorToken: p.threadAccentTextToken,
                })}
                style={{
                  backgroundColor: p.threadAccentBg,
                  color: p.threadAccentText,
                  fontWeight: 600,
                  paddingLeft: 4,
                  paddingRight: 4,
                  borderRadius: 4,
                }}
              >
                {hit.match}
              </span>
              {hit.after}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SpecText
                id={`${abId}-${hit.id}-scope`}
                name="Thread Context Label"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
              >
                {hit.thread}
              </SpecText>
              <ArrowUpRight size={14} strokeWidth={2} color={p.textTertiary} />
            </div>
          </div>
        ))}
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatsEmptyStateScreen() {
  const abId = 'chats-empty'

  return (
    <PhoneScreen artboardId={abId} title="Chats / Empty State" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top App Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-header`,
          name: 'Top App Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
          paddingLeft: 20,
          paddingRight: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ThreadlyLogoMark size={28} color={p.brandPrimary} />
          <SpecText
            id={`${abId}-brand-title`}
            name="App Title"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Threadly
          </SpecText>
        </div>
        <div
          {...inspectAttrs({
            id: `${abId}-settings-btn`,
            name: 'Settings Icon Button',
            role: 'button',
            bgToken: p.surfaceSecondaryToken,
            sizeHint: '38 × 38 dp',
          })}
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Settings size={18} strokeWidth={2} color={p.textSecondary} />
        </div>
      </div>

      {/* Empty Center Body */}
      <div
        {...inspectAttrs({
          id: `${abId}-empty-container`,
          name: 'Empty State Body Container',
          role: 'column',
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingLeft: 36,
          paddingRight: 36,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 16,
        }}
      >
        <div
          {...inspectAttrs({
            id: `${abId}-illustration`,
            name: 'Empty Inbox Vector Graphic',
            role: 'icon',
            sizeHint: '112 × 112 dp',
          })}
          data-icon-name="EmptyInboxIllustration"
          style={{ display: 'inline-flex', marginBottom: 4 }}
        >
          <EmptyInboxIllustration
            primary={p.brandPrimary}
            soft={p.brandSoft}
            stroke={p.textTertiary}
          />
        </div>

        <SpecText
          id={`${abId}-empty-title`}
          name="Empty State Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
          style={{ textAlign: 'center' }}
        >
          No conversations yet
        </SpecText>

        <SpecText
          id={`${abId}-empty-subtitle`}
          name="Empty State Description"
          variant="bodyPreview"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
          style={{ textAlign: 'center', lineHeight: '20px' }}
        >
          Start a direct message or organize team discussions into clean inline threads.
        </SpecText>

        <div
          {...inspectAttrs({
            id: `${abId}-cta-button`,
            name: 'Primary CTA Button',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            colorToken: p.brandOnPrimaryToken,
            typeToken: 'Button / Primary Label',
            elevationDp: '4',
            sizeHint: '216 × 48 dp',
          })}
          style={{
            marginTop: 8,
            width: 216,
            height: 48,
            borderRadius: 14,
            backgroundColor: p.brandPrimary,
            color: p.brandOnPrimary,
            fontSize: 15,
            fontWeight: 600,
            lineHeight: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
          }}
        >
          <SquarePen size={17} strokeWidth={2.1} color={p.brandOnPrimary} />
          <span>New Message</span>
        </div>
      </div>

      <BottomNavBar artboardId={abId} palette={p} activeTab="chats" unreadBadge={0} />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}
