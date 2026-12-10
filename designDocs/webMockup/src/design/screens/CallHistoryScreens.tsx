import {
  ArrowLeft,
  ChevronRight,
  Link2,
  MessageCircle,
  Mic,
  MoreVertical,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  PhoneOutgoing,
  Search,
  Video,
  Wifi,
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
import { DARK_PALETTE, LIGHT_PALETTE, TYPE_SCALE, type ThreadlyPalette } from '../tokens'

export type CallDirection = 'missed' | 'incoming' | 'outgoing' | 'declined'
export type CallMedium = 'audio' | 'video' | 'switched'

export interface CallHistoryCardProps {
  id: string
  artboardId: string
  palette: ThreadlyPalette
  name: string
  initials: string
  avatarBg: string
  avatarToken: string
  online?: boolean
  direction: CallDirection
  medium: CallMedium
  subtitle: string
  qualityTag?: string
  time: string
  attemptCount?: number
  cardLabel?: string
}

export function CallHistoryCard({
  id,
  artboardId,
  palette: p,
  name,
  initials,
  avatarBg,
  avatarToken,
  online,
  direction,
  medium,
  subtitle,
  qualityTag,
  time,
  attemptCount,
  cardLabel,
}: CallHistoryCardProps) {
  const isDark = p.mode === 'dark'
  const isMissed = direction === 'missed'

  const dirColor =
    direction === 'missed'
      ? p.statusDanger
      : direction === 'incoming'
        ? p.statusOnline
        : direction === 'outgoing'
          ? p.brandPrimary
          : p.textTertiary

  const dirToken =
    direction === 'missed'
      ? p.statusDangerToken
      : direction === 'incoming'
        ? p.statusOnlineToken
        : direction === 'outgoing'
          ? p.brandPrimaryToken
          : p.textTertiaryToken

  const DirIcon =
    direction === 'missed'
      ? PhoneMissed
      : direction === 'incoming'
        ? PhoneIncoming
        : direction === 'outgoing'
          ? PhoneOutgoing
          : PhoneOff

  const cardBg = isMissed
    ? isDark
      ? 'rgba(248, 113, 113, 0.09)'
      : '#FEF2F2'
    : p.surfaceElevated
  const cardBgToken = isMissed
    ? isDark
      ? 'Semantic / Missed Call Dark (9%)'
      : 'Semantic / Missed Call Light'
    : p.surfaceElevatedToken
  const borderColor = isMissed
    ? isDark
      ? 'rgba(248, 113, 113, 0.28)'
      : 'rgba(239, 68, 68, 0.22)'
    : p.borderHairline

  const mediumLabel =
    medium === 'video' ? 'Video' : medium === 'switched' ? 'Audio + Video' : 'Audio'
  const mediumBg =
    medium === 'video'
      ? p.threadAccentBg
      : medium === 'switched'
        ? isDark
          ? 'rgba(16, 185, 129, 0.16)'
          : '#ECFDF5'
        : p.surfaceSecondary
  const mediumBgToken =
    medium === 'video'
      ? p.threadAccentBgToken
      : medium === 'switched'
        ? 'Semantic / Green Soft'
        : p.surfaceSecondaryToken
  const mediumTextColor =
    medium === 'video'
      ? p.threadAccentText
      : medium === 'switched'
        ? p.statusOnline
        : p.textSecondary

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-${id}`,
        name: cardLabel ?? `Call Card / ${name}`,
        role: 'surface',
        bgToken: cardBgToken,
        borderToken: isMissed ? p.statusDangerToken : p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 78 dp',
      })}
      style={{
        padding: '11px 12px',
        borderRadius: 16,
        backgroundColor: cardBg,
        border: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        flexShrink: 0,
      }}
    >
      <AvatarCircle
        id={`${artboardId}-${id}-avatar`}
        name={`${name} Avatar`}
        initials={initials}
        bgColor={avatarBg}
        bgToken={avatarToken}
        size={44}
        online={online}
        palette={p}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        {/* Top Row: Name + Attempt Badge + Time */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
            <SpecText
              id={`${artboardId}-${id}-name`}
              name="Caller Name"
              variant="titleMedium"
              color={isMissed ? p.statusDanger : p.textPrimary}
              colorToken={isMissed ? p.statusDangerToken : p.textPrimaryToken}
              style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </SpecText>
            {attemptCount && attemptCount > 1 && (
              <span
                {...inspectAttrs({
                  id: `${artboardId}-${id}-attempts`,
                  name: 'Missed Attempt Count',
                  role: 'badge',
                  bgToken: isDark ? 'rgba(248,113,113,0.2)' : '#FEE2E2',
                  colorToken: p.statusDangerToken,
                })}
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '1px 5px',
                  borderRadius: 999,
                  backgroundColor: isDark ? 'rgba(248, 113, 113, 0.22)' : '#FEE2E2',
                  color: p.statusDanger,
                  flexShrink: 0,
                }}
              >
                ({attemptCount})
              </span>
            )}
          </div>

          <SpecText
            id={`${artboardId}-${id}-time`}
            name="Call Timestamp"
            variant="caption"
            color={isMissed ? p.statusDanger : p.textTertiary}
            colorToken={isMissed ? p.statusDangerToken : p.textTertiaryToken}
            style={{ flexShrink: 0 }}
          >
            {time}
          </SpecText>
        </div>

        {/* Middle/Bottom Row: Direction + Medium Badge + Duration/Quality */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <span
            {...inspectAttrs({
              id: `${artboardId}-${id}-dir-icon`,
              name: `${direction} Call Direction Icon`,
              role: 'icon',
              colorToken: dirToken,
            })}
            data-icon-name={DirIcon.displayName ?? direction}
            data-icon-stroke="2.1"
            style={{ display: 'inline-flex', color: dirColor, flexShrink: 0 }}
          >
            <DirIcon size={12.5} strokeWidth={2.1} />
          </span>

          {/* Audio / Video Medium Pill */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-${id}-medium-pill`,
              name: `${mediumLabel} Call Pill`,
              role: 'badge',
              bgToken: mediumBgToken,
              sizeHint: 'wrapContent × 18 dp',
            })}
            style={{
              height: 18,
              paddingLeft: 6,
              paddingRight: 6,
              borderRadius: 999,
              backgroundColor: mediumBg,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              flexShrink: 0,
            }}
          >
            {medium === 'video' ? (
              <Video size={10} strokeWidth={2.2} color={mediumTextColor} />
            ) : (
              <Phone size={9.5} strokeWidth={2.2} color={mediumTextColor} />
            )}
            <SpecText
              id={`${artboardId}-${id}-medium-lbl`}
              name="Medium Type Label"
              variant="badge"
              color={mediumTextColor}
              colorToken={
                medium === 'video'
                  ? p.threadAccentTextToken
                  : medium === 'switched'
                    ? p.statusOnlineToken
                    : p.textSecondaryToken
              }
              style={{ fontSize: 10 }}
            >
              {mediumLabel}
            </SpecText>
          </div>

          <SpecText
            id={`${artboardId}-${id}-meta`}
            name="Call Duration & Info"
            variant="caption"
            color={isMissed ? p.statusDanger : p.textSecondary}
            colorToken={isMissed ? p.statusDangerToken : p.textSecondaryToken}
            style={{
              fontWeight: 400,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {qualityTag ? `${subtitle} · ${qualityTag}` : subtitle}
          </SpecText>
        </div>
      </div>

      {/* Dual Audio + Video Quick Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
        <div
          {...inspectAttrs({
            id: `${artboardId}-${id}-audio-btn`,
            name: 'Audio Call Button',
            role: 'button',
            bgToken: isMissed
              ? isDark
                ? 'rgba(248,113,113,0.18)'
                : '#FEE2E2'
              : p.surfaceSecondaryToken,
            sizeHint: '32 × 32 dp',
          })}
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            backgroundColor: isMissed
              ? isDark
                ? 'rgba(248, 113, 113, 0.18)'
                : '#FEE2E2'
              : p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            {...inspectAttrs({
              id: `${artboardId}-${id}-audio-icon`,
              name: 'Audio Phone Icon',
              role: 'icon',
              colorToken: isMissed ? p.statusDangerToken : p.textPrimaryToken,
            })}
            data-icon-name="Phone"
            data-icon-stroke="2"
            style={{
              display: 'inline-flex',
              color: isMissed ? p.statusDanger : p.textPrimary,
            }}
          >
            <Phone size={14} strokeWidth={2} />
          </span>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-${id}-video-btn`,
            name: 'Video Call Button',
            role: 'button',
            bgToken: p.brandSoftToken,
            sizeHint: '32 × 32 dp',
          })}
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            backgroundColor: p.brandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            {...inspectAttrs({
              id: `${artboardId}-${id}-video-icon`,
              name: 'Video Camera Icon',
              role: 'icon',
              colorToken: p.brandPrimaryToken,
            })}
            data-icon-name="Video"
            data-icon-stroke="2"
            style={{
              display: 'inline-flex',
              color: p.brandPrimary,
            }}
          >
            <Video size={14.5} strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  )
}

function CallHistoryBase({
  artboardId,
  title,
  palette: p,
  filterMode = 'all',
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
  filterMode?: 'all' | 'video' | 'missed'
}) {
  const chips = [
    { key: 'all', label: 'All', active: filterMode === 'all' },
    { key: 'audio', label: 'Audio', active: false },
    { key: 'video', label: 'Video', active: filterMode === 'video' },
    { key: 'missed', label: 'Missed · 2', active: filterMode === 'missed' },
  ]

  const allCalls: Array<Omit<CallHistoryCardProps, 'artboardId' | 'palette'>> = [
    {
      id: 'call-1',
      cardLabel: 'Call / Missed Video Call',
      name: 'Maya Lin',
      initials: 'ML',
      avatarBg: '#4F46E5',
      avatarToken: 'Avatar / Indigo',
      online: true,
      direction: 'missed',
      medium: 'video',
      subtitle: 'Missed',
      qualityTag: '2 rings',
      time: '9:34 AM',
      attemptCount: 2,
    },
    {
      id: 'call-2',
      cardLabel: 'Call / Incoming Video Call (1080p)',
      name: 'Arjun Kapoor',
      initials: 'AK',
      avatarBg: '#0EA5E9',
      avatarToken: 'Avatar / Sky',
      direction: 'incoming',
      medium: 'video',
      subtitle: '14m 22s',
      qualityTag: '1080p HD',
      time: 'Yesterday',
    },
    {
      id: 'call-3',
      cardLabel: 'Call / Outgoing Audio Call (HD)',
      name: 'Noah Patel',
      initials: 'NP',
      avatarBg: '#10B981',
      avatarToken: 'Avatar / Emerald',
      online: true,
      direction: 'outgoing',
      medium: 'audio',
      subtitle: '4m 08s',
      qualityTag: 'HD Voice',
      time: 'Yesterday',
    },
    {
      id: 'call-4',
      cardLabel: 'Call / Upgraded Audio to Video Group Call',
      name: 'Design Systems',
      initials: 'DS',
      avatarBg: '#6366F1',
      avatarToken: 'Avatar / Indigo Light',
      direction: 'incoming',
      medium: 'switched',
      subtitle: '28m 10s',
      qualityTag: '4 peers',
      time: 'Tue',
    },
    {
      id: 'call-5',
      cardLabel: 'Call / Missed Audio Call',
      name: 'Priya Sharma',
      initials: 'PS',
      avatarBg: '#F59E0B',
      avatarToken: 'Avatar / Amber',
      direction: 'missed',
      medium: 'audio',
      subtitle: 'Missed',
      qualityTag: 'No voicemail',
      time: 'Mon',
    },
    {
      id: 'call-6',
      cardLabel: 'Call / Declined Audio Call',
      name: 'Sora Takahashi',
      initials: 'ST',
      avatarBg: '#EC4899',
      avatarToken: 'Avatar / Rose',
      direction: 'declined',
      medium: 'audio',
      subtitle: 'No answer',
      time: 'Sun',
    },
  ]

  const visibleCalls =
    filterMode === 'missed'
      ? allCalls.filter((c) => c.direction === 'missed')
      : filterMode === 'video'
        ? allCalls.filter((c) => c.medium === 'video' || c.medium === 'switched')
        : allCalls

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top App Bar */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'Calls Top App Bar',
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
        <SpecText
          id={`${artboardId}-title`}
          name="Calls Screen Title"
          variant="brandTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          Calls
        </SpecText>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-search-btn`,
              name: 'Search Calls Button',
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
            <Search size={17} strokeWidth={2} color={p.textSecondary} />
          </div>

          <div
            {...inspectAttrs({
              id: `${artboardId}-new-call-btn`,
              name: 'New Audio / Video Call Button',
              role: 'button',
              bgToken: p.brandSoftToken,
              sizeHint: '38 × 38 dp',
            })}
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PhoneCall size={17} strokeWidth={2} color={p.brandPrimary} />
          </div>
        </div>
      </div>

      {/* Filter Chips: All | Audio | Video | Missed */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-chips-row`,
          name: 'Call Medium & Status Chips',
          role: 'row',
          sizeHint: 'fillMaxWidth × 42 dp',
        })}
        style={{
          paddingLeft: 20,
          paddingRight: 20,
          paddingTop: 2,
          paddingBottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          flexShrink: 0,
        }}
      >
        {chips.map((chip) => (
          <div
            key={chip.key}
            {...inspectAttrs({
              id: `${artboardId}-chip-${chip.key}`,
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
              paddingLeft: 11,
              paddingRight: 11,
              borderRadius: 999,
              backgroundColor: chip.active ? p.brandPrimary : p.surfacePrimary,
              border: chip.active ? 'none' : `1px solid ${p.borderHairline}`,
              color: chip.active ? p.brandOnPrimary : p.textSecondary,
              fontSize: 12.5,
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

      {/* Call History Stream */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-stream`,
          name: 'Call History Scroll List',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          paddingLeft: 14,
          paddingRight: 14,
          paddingTop: 12,
          paddingBottom: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflowY: 'auto',
        }}
      >
        {/* Create Call Link Card */}
        {filterMode === 'all' && (
          <div
            {...inspectAttrs({
              id: `${artboardId}-call-link-card`,
              name: 'Create Audio / Video Link Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 64 dp',
            })}
            style={{
              padding: '10px 12px',
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${artboardId}-call-link-icon`,
                name: 'Call Link Badge',
                role: 'surface',
                bgToken: p.brandSoftToken,
                sizeHint: '42 × 42 dp',
              })}
              style={{
                width: 42,
                height: 42,
                borderRadius: 999,
                backgroundColor: p.brandSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Link2 size={17} strokeWidth={2.1} color={p.brandPrimary} />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <SpecText
                id={`${artboardId}-call-link-title`}
                name="Call Link Title"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Create call link
              </SpecText>
              <SpecText
                id={`${artboardId}-call-link-sub`}
                name="Call Link Subtitle"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 400 }}
              >
                Start an instant audio or HD video room
              </SpecText>
            </div>
            <ChevronRight size={16} color={p.textTertiary} />
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 4,
            paddingRight: 4,
            paddingTop: 2,
          }}
        >
          <SpecText
            id={`${artboardId}-section-lbl`}
            name="Recent Section Label"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            {filterMode === 'missed'
              ? 'MISSED CALLS (2)'
              : filterMode === 'video'
                ? 'VIDEO CALLS (2)'
                : 'RECENT AUDIO & VIDEO CALLS'}
          </SpecText>
          {filterMode === 'missed' && (
            <SpecText
              id={`${artboardId}-clear-missed`}
              name="Clear Missed Action"
              variant="caption"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              style={{ fontWeight: 600 }}
            >
              Clear all
            </SpecText>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {visibleCalls.map((item) => (
            <CallHistoryCard
              key={item.id}
              artboardId={artboardId}
              palette={p}
              {...item}
            />
          ))}
        </div>
      </div>

      <BottomNavBar
        artboardId={artboardId}
        palette={p}
        activeTab="calls"
        unreadBadge={4}
        missedCallsBadge={2}
      />
      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export function CallInfoDetailScreen() {
  const abId = 'calls-info-detail'
  const p = LIGHT_PALETTE

  const sessions = [
    {
      id: 's1',
      label: 'Missed Video Call',
      medium: 'video' as const,
      dir: 'missed' as const,
      time: 'Today · 9:34 AM',
      meta: '2 attempts · No answer',
    },
    {
      id: 's2',
      label: 'Outgoing Audio Call',
      medium: 'audio' as const,
      dir: 'outgoing' as const,
      time: 'Today · 9:12 AM',
      meta: '6m 40s · HD Voice (Opus 48 kHz)',
    },
    {
      id: 's3',
      label: 'Incoming Video Call',
      medium: 'video' as const,
      dir: 'incoming' as const,
      time: 'Yesterday · 7:18 PM',
      meta: '14m 22s · 1080p 30fps · 1.2 GB',
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Calls / Video & Audio Call Info" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-topbar`,
          name: 'Call Info Top Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 54 dp',
        })}
        style={{
          height: 54,
          paddingLeft: 14,
          paddingRight: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <SpecText
            id={`${abId}-header-title`}
            name="Call Info Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Call Info
          </SpecText>
        </div>
        <MoreVertical size={18} color={p.textSecondary} />
      </div>

      {/* Body */}
      <div
        {...inspectAttrs({
          id: `${abId}-body`,
          name: 'Call Info Scroll Body',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflowY: 'auto',
        }}
      >
        {/* Contact Hero + Audio / Video / Chat Action Trio */}
        <div
          {...inspectAttrs({
            id: `${abId}-hero-card`,
            name: 'Contact Call Actions Card',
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
            alignItems: 'center',
            gap: 12,
          }}
        >
          <AvatarCircle
            id={`${abId}-hero-avatar`}
            name="Maya Lin Avatar"
            initials="ML"
            bgColor="#4F46E5"
            bgToken="Avatar / Indigo"
            size={64}
            online
            palette={p}
          />
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${abId}-hero-name`}
              name="Contact Name"
              variant="screenTitle"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${abId}-hero-handle`}
              name="Contact User ID"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              @maya.lin · Online
            </SpecText>
          </div>

          {/* Action Buttons: Audio | Video | Message */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, width: '100%' }}>
            {[
              {
                key: 'audio',
                label: 'Audio',
                icon: <Phone size={16} color={p.brandPrimary} />,
                bg: p.brandSoft,
                bgToken: p.brandSoftToken,
                fg: p.brandPrimary,
              },
              {
                key: 'video',
                label: 'Video',
                icon: <Video size={16} color="#FFFFFF" />,
                bg: p.brandPrimary,
                bgToken: p.brandPrimaryToken,
                fg: '#FFFFFF',
              },
              {
                key: 'chat',
                label: 'Message',
                icon: <MessageCircle size={16} color={p.textPrimary} />,
                bg: p.surfaceSecondary,
                bgToken: p.surfaceSecondaryToken,
                fg: p.textPrimary,
              },
            ].map((act) => (
              <div
                key={act.key}
                {...inspectAttrs({
                  id: `${abId}-act-${act.key}`,
                  name: `${act.label} Action Button`,
                  role: 'button',
                  bgToken: act.bgToken,
                  sizeHint: 'flex 1 × 52 dp',
                })}
                style={{
                  height: 52,
                  borderRadius: 12,
                  backgroundColor: act.bg,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                {act.icon}
                <SpecText
                  id={`${abId}-act-${act.key}-lbl`}
                  name={`${act.label} Label`}
                  variant="badge"
                  color={act.fg}
                >
                  {act.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Audio & Video Diagnostics Breakdown Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-diagnostics-card`,
            name: 'Audio & Video Call Diagnostics Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 14,
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <SpecText
            id={`${abId}-diag-title`}
            name="Diagnostics Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            AUDIO &amp; VIDEO STREAM METRICS
          </SpecText>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-audio-metric-box`,
                name: 'Audio Stream Info Box',
                role: 'surface',
                bgToken: p.surfacePrimaryToken,
                sizeHint: 'flex 1 × 68 dp',
              })}
              style={{
                padding: 10,
                borderRadius: 12,
                backgroundColor: p.surfacePrimary,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Mic size={13} color={p.statusOnline} />
                <SpecText
                  id={`${abId}-audio-m-title`}
                  name="Audio Metric Label"
                  variant="labelMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  Audio Stream
                </SpecText>
              </div>
              <SpecText
                id={`${abId}-audio-m-val`}
                name="Audio Codec & Quality"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 400, lineHeight: '16px' }}
              >
                Opus 48 kHz · HD · 12 ms jitter
              </SpecText>
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-video-metric-box`,
                name: 'Video Stream Info Box',
                role: 'surface',
                bgToken: p.threadAccentBgToken,
                sizeHint: 'flex 1 × 68 dp',
              })}
              style={{
                padding: 10,
                borderRadius: 12,
                backgroundColor: p.threadAccentBg,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Video size={13} color={p.threadAccentText} />
                <SpecText
                  id={`${abId}-video-m-title`}
                  name="Video Metric Label"
                  variant="labelMedium"
                  color={p.threadAccentText}
                  colorToken={p.threadAccentTextToken}
                >
                  Video Stream
                </SpecText>
              </div>
              <SpecText
                id={`${abId}-video-m-val`}
                name="Video Resolution & FPS"
                variant="caption"
                color={p.threadAccentText}
                colorToken={p.threadAccentTextToken}
                style={{ fontWeight: 500, lineHeight: '16px' }}
              >
                1080p · 30 fps · VP9 E2EE
              </SpecText>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 2 }}>
            <Wifi size={13} color={p.statusOnline} />
            <SpecText
              id={`${abId}-e2ee-note`}
              name="Encryption & Network Status"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              End-to-end encrypted · Wi-Fi 6 · 0.0% packet loss
            </SpecText>
          </div>
        </div>

        {/* Session Log History */}
        <div
          {...inspectAttrs({
            id: `${abId}-sessions-card`,
            name: 'Session Log History Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 14,
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <SpecText
            id={`${abId}-sessions-title`}
            name="Session Log Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            CALL LOG WITH MAYA
          </SpecText>

          {sessions.map((s) => {
            const isM = s.dir === 'missed'
            const color = isM
              ? p.statusDanger
              : s.dir === 'incoming'
                ? p.statusOnline
                : p.brandPrimary
            return (
              <div
                key={s.id}
                {...inspectAttrs({
                  id: `${abId}-session-${s.id}`,
                  name: `Session Row / ${s.label}`,
                  role: 'row',
                  sizeHint: 'fillMaxWidth × 42 dp',
                })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  paddingTop: 6,
                  paddingBottom: 6,
                  borderTop: `1px solid ${p.borderHairline}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 9,
                      backgroundColor: isM ? '#FEE2E2' : p.surfacePrimary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {s.medium === 'video' ? (
                      <Video size={14} color={color} />
                    ) : (
                      <Phone size={14} color={color} />
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <SpecText
                      id={`${abId}-${s.id}-lbl`}
                      name="Session Call Type"
                      variant="titleMedium"
                      color={isM ? p.statusDanger : p.textPrimary}
                      colorToken={isM ? p.statusDangerToken : p.textPrimaryToken}
                      style={{ fontSize: 13.5 }}
                    >
                      {s.label}
                    </SpecText>
                    <SpecText
                      id={`${abId}-${s.id}-meta`}
                      name="Session Audio/Video Info"
                      variant="caption"
                      color={p.textSecondary}
                      colorToken={p.textSecondaryToken}
                      style={{ fontWeight: 400 }}
                    >
                      {s.meta}
                    </SpecText>
                  </div>
                </div>
                <SpecText
                  id={`${abId}-${s.id}-time`}
                  name="Session Timestamp"
                  variant="caption"
                  color={p.textTertiary}
                  colorToken={p.textTertiaryToken}
                >
                  {s.time}
                </SpecText>
              </div>
            )
          })}
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function CallHistoryDefaultScreen() {
  return (
    <CallHistoryBase
      artboardId="calls-default"
      title="Call History / Audio & Video"
      palette={LIGHT_PALETTE}
      filterMode="all"
    />
  )
}

export function CallHistoryMissedScreen() {
  return (
    <CallHistoryBase
      artboardId="calls-missed"
      title="Call History / Missed Filter"
      palette={LIGHT_PALETTE}
      filterMode="missed"
    />
  )
}

export function CallHistoryDarkScreen() {
  return (
    <CallHistoryBase
      artboardId="calls-dark"
      title="Call History / Dark Mode"
      palette={DARK_PALETTE}
      filterMode="all"
    />
  )
}
