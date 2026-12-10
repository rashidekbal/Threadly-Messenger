import React from 'react'
import {
  AlertCircle,
  Archive,
  AtSign,
  BellOff,
  Check,
  Clock,
  FileText,
  GitBranch,
  Heart,
  Image as ImageIcon,
  Mic,
  PhoneMissed,
  Pin,
  RotateCw,
  ThumbsUp,
  Trash2,
  Video,
  VolumeX,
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
import { DARK_PALETTE, LIGHT_PALETTE, TYPE_SCALE, type ThreadlyPalette } from '../tokens'

export type DeliveryStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed'
export type MediaKind =
  | 'text'
  | 'photo'
  | 'video'
  | 'voice'
  | 'file'
  | 'thread'
  | 'missed-call'
  | 'reaction-heart'
  | 'reaction-like'
  | 'typing'
  | 'recording'
  | 'draft'

export interface HistoryCardProps {
  id: string
  artboardId: string
  palette: ThreadlyPalette
  name: string
  initials: string
  avatarBg: string
  avatarToken: string
  online?: boolean
  time: string
  prefix?: string
  prefixColor?: string
  prefixToken?: string
  preview: string
  mediaKind?: MediaKind
  delivery?: DeliveryStatus
  unreadCount?: string
  mentionBadge?: boolean
  pinned?: boolean
  muted?: boolean
  selected?: boolean
  threadReplies?: number
  reactionChip?: 'heart' | 'like'
  cardLabel?: string
}

function PreviewLeadingIcon({
  id,
  mediaKind = 'text',
  delivery,
  palette,
}: {
  id: string
  mediaKind?: MediaKind
  delivery?: DeliveryStatus
  palette: ThreadlyPalette
}) {
  const iconWrap = (
    name: string,
    iconName: string,
    color: string,
    colorToken: string,
    node: React.ReactNode,
  ) => (
    <span
      {...inspectAttrs({
        id: `${id}-lead-icon`,
        name,
        role: 'icon',
        colorToken,
      })}
      data-icon-name={iconName}
      data-icon-stroke="2"
      style={{ display: 'inline-flex', color, flexShrink: 0 }}
    >
      {node}
    </span>
  )

  if (delivery === 'sending') {
    return iconWrap(
      'Sending Clock Icon',
      'Clock',
      palette.textTertiary,
      palette.textTertiaryToken,
      <Clock size={13} strokeWidth={2.1} />,
    )
  }
  if (delivery === 'failed') {
    return iconWrap(
      'Failed Alert Icon',
      'AlertCircle',
      palette.statusDanger,
      palette.statusDangerToken,
      <AlertCircle size={14} strokeWidth={2.2} />,
    )
  }
  if (delivery === 'sent') {
    return iconWrap(
      'Sent Single Check',
      'Check',
      palette.textTertiary,
      palette.textTertiaryToken,
      <Check size={14} strokeWidth={2.2} />,
    )
  }
  if (delivery === 'delivered') {
    return iconWrap(
      'Delivered Double Check',
      'DoubleCheck',
      palette.textTertiary,
      palette.textTertiaryToken,
      <DoubleCheckIcon size={14} color={palette.textTertiary} />,
    )
  }
  if (delivery === 'read') {
    return iconWrap(
      'Read Double Check',
      'DoubleCheck',
      palette.brandPrimary,
      palette.brandPrimaryToken,
      <DoubleCheckIcon size={14} color={palette.brandPrimary} />,
    )
  }

  switch (mediaKind) {
    case 'photo':
      return iconWrap(
        'Photo Media Icon',
        'Image',
        palette.textSecondary,
        palette.textSecondaryToken,
        <ImageIcon size={13.5} strokeWidth={2} />,
      )
    case 'video':
      return iconWrap(
        'Video Media Icon',
        'Video',
        palette.textSecondary,
        palette.textSecondaryToken,
        <Video size={13.5} strokeWidth={2} />,
      )
    case 'voice':
      return iconWrap(
        'Voice Note Icon',
        'Mic',
        palette.brandPrimary,
        palette.brandPrimaryToken,
        <Mic size={13.5} strokeWidth={2.1} />,
      )
    case 'file':
      return iconWrap(
        'Document File Icon',
        'FileText',
        palette.textSecondary,
        palette.textSecondaryToken,
        <FileText size={13.5} strokeWidth={2} />,
      )
    case 'thread':
      return iconWrap(
        'Thread Branch Icon',
        'GitBranch',
        palette.threadAccentText,
        palette.threadAccentTextToken,
        <GitBranch size={13.5} strokeWidth={2.1} />,
      )
    case 'missed-call':
      return iconWrap(
        'Missed Call Icon',
        'PhoneMissed',
        palette.statusDanger,
        palette.statusDangerToken,
        <PhoneMissed size={13.5} strokeWidth={2.1} />,
      )
    case 'reaction-heart':
      return iconWrap(
        'Heart Reaction Icon',
        'Heart',
        '#E11D48',
        'Reaction / Rose',
        <Heart size={13} strokeWidth={2.2} fill="#E11D48" />,
      )
    case 'reaction-like':
      return iconWrap(
        'ThumbsUp Reaction Icon',
        'ThumbsUp',
        palette.brandPrimary,
        palette.brandPrimaryToken,
        <ThumbsUp size={13} strokeWidth={2.2} />,
      )
    case 'recording':
      return iconWrap(
        'Recording Mic Icon',
        'Mic',
        palette.statusDanger,
        palette.statusDangerToken,
        <Mic size={13.5} strokeWidth={2.2} />,
      )
    default:
      return null
  }
}

export function HistoryCard({
  id,
  artboardId,
  palette: p,
  name,
  initials,
  avatarBg,
  avatarToken,
  online,
  time,
  prefix,
  prefixColor,
  prefixToken,
  preview,
  mediaKind = 'text',
  delivery,
  unreadCount,
  mentionBadge,
  pinned,
  muted,
  selected,
  threadReplies,
  reactionChip,
  cardLabel,
}: HistoryCardProps) {
  const isDark = p.mode === 'dark'
  const isFailed = delivery === 'failed'
  const isUnread = Boolean(unreadCount)

  let cardBg = p.surfaceElevated
  let cardBgToken = p.surfaceElevatedToken
  let borderColor = p.borderHairline
  let borderToken = p.borderHairlineToken

  if (isFailed) {
    cardBg = isDark ? 'rgba(248, 113, 113, 0.10)' : '#FEF2F2'
    cardBgToken = isDark ? 'Semantic / Failed Card Dark (10%)' : 'Semantic / Failed Card Light'
    borderColor = isDark ? 'rgba(248, 113, 113, 0.32)' : 'rgba(239, 68, 68, 0.28)'
    borderToken = p.statusDangerToken
  } else if (selected) {
    cardBg = p.brandSoft
    cardBgToken = p.brandSoftToken
    borderColor = p.brandPrimary
    borderToken = p.brandPrimaryToken
  } else if (isUnread && !muted) {
    cardBg = isDark ? '#1A2338' : '#FFFFFF'
    cardBgToken = isDark ? 'Surface / Unread Card Dark' : 'Surface / Unread Card Light'
    borderColor = isDark ? 'rgba(99, 102, 241, 0.24)' : 'rgba(79, 70, 229, 0.16)'
    borderToken = 'Border / Unread Highlight'
  }

  const timeColor = isFailed
    ? p.statusDanger
    : isUnread && !muted
      ? p.brandPrimary
      : p.textTertiary
  const timeToken = isFailed
    ? p.statusDangerToken
    : isUnread && !muted
      ? p.brandPrimaryToken
      : p.textTertiaryToken

  const previewColor = isFailed
    ? p.statusDanger
    : mediaKind === 'typing'
      ? p.brandPrimary
      : mediaKind === 'recording'
        ? p.statusDanger
        : isUnread
          ? p.textPrimary
          : p.textSecondary

  const previewToken = isFailed
    ? p.statusDangerToken
    : mediaKind === 'typing'
      ? p.brandPrimaryToken
      : mediaKind === 'recording'
        ? p.statusDangerToken
        : isUnread
          ? p.textPrimaryToken
          : p.textSecondaryToken

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-${id}`,
        name: cardLabel ?? `History Card / ${name}`,
        role: 'surface',
        bgToken: cardBgToken,
        borderToken,
        elevationDp: isUnread && !isDark ? '1' : '0',
        sizeHint: 'fillMaxWidth × 72 dp',
      })}
      style={{
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 11,
        paddingBottom: 11,
        borderRadius: 16,
        backgroundColor: cardBg,
        border: `${selected ? '1.5px' : '1px'} solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow:
          isUnread && !isDark && !isFailed
            ? '0 2px 8px rgba(15, 23, 42, 0.04)'
            : 'none',
        flexShrink: 0,
      }}
    >
      {/* Avatar + Selection Check */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <AvatarCircle
          id={`${artboardId}-${id}-avatar`}
          name={`${name} Avatar`}
          initials={initials}
          bgColor={avatarBg}
          bgToken={avatarToken}
          size={46}
          online={online && !selected}
          palette={p}
        />
        {selected && (
          <div
            {...inspectAttrs({
              id: `${artboardId}-${id}-selected-check`,
              name: 'Selection Check Badge',
              role: 'badge',
              bgToken: p.brandPrimaryToken,
              borderToken: p.bgCanvasToken,
              sizeHint: '20 × 20 dp',
            })}
            style={{
              position: 'absolute',
              right: -2,
              bottom: -2,
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              border: `2px solid ${p.bgCanvas}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Check size={11} strokeWidth={3} color="#FFFFFF" />
          </div>
        )}
      </div>

      {/* Text Content Column */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        {/* Top Row: Name + Pin/Mute + Timestamp */}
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
              id={`${artboardId}-${id}-name`}
              name="User Display Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
              style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </SpecText>
            {pinned && (
              <span
                {...inspectAttrs({
                  id: `${artboardId}-${id}-pin`,
                  name: 'Pinned Indicator',
                  role: 'icon',
                  colorToken: p.textTertiaryToken,
                })}
                data-icon-name="Pin"
                data-icon-stroke="2"
                style={{ display: 'inline-flex', color: p.textTertiary, flexShrink: 0 }}
              >
                <Pin size={12} strokeWidth={2} />
              </span>
            )}
            {muted && (
              <span
                {...inspectAttrs({
                  id: `${artboardId}-${id}-muted`,
                  name: 'Muted Notifications Icon',
                  role: 'icon',
                  colorToken: p.textTertiaryToken,
                })}
                data-icon-name="VolumeX"
                data-icon-stroke="2"
                style={{ display: 'inline-flex', color: p.textTertiary, flexShrink: 0 }}
              >
                <VolumeX size={12.5} strokeWidth={2} />
              </span>
            )}
          </div>

          <SpecText
            id={`${artboardId}-${id}-time`}
            name="Card Timestamp"
            variant="caption"
            color={timeColor}
            colorToken={timeToken}
            style={{ flexShrink: 0 }}
          >
            {time}
          </SpecText>
        </div>

        {/* Bottom Row: Status/Type Icon + Preview + Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0, flex: 1 }}>
            <PreviewLeadingIcon
              id={`${artboardId}-${id}`}
              mediaKind={mediaKind}
              delivery={delivery}
              palette={p}
            />

            {prefix && (
              <SpecText
                id={`${artboardId}-${id}-prefix`}
                name="Preview Prefix Tag"
                variant="bodyPreview"
                color={prefixColor ?? p.textPrimary}
                colorToken={prefixToken ?? p.textPrimaryToken}
                style={{ fontWeight: 600, flexShrink: 0 }}
              >
                {prefix}
              </SpecText>
            )}

            <SpecText
              id={`${artboardId}-${id}-preview`}
              name="History Preview Copy"
              variant="bodyPreview"
              color={previewColor}
              colorToken={previewToken}
              style={{
                fontWeight: isUnread ? 500 : 400,
                fontStyle: mediaKind === 'typing' ? 'italic' : 'normal',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {preview}
            </SpecText>
          </div>

          {/* Trailing Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
            {mentionBadge && (
              <div
                {...inspectAttrs({
                  id: `${artboardId}-${id}-mention`,
                  name: 'Mention (@) Pill',
                  role: 'badge',
                  bgToken: p.threadAccentBgToken,
                  sizeHint: '20 × 20 dp',
                })}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 999,
                  backgroundColor: p.threadAccentBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AtSign size={11} strokeWidth={2.5} color={p.threadAccentText} />
              </div>
            )}

            {reactionChip && (
              <div
                {...inspectAttrs({
                  id: `${artboardId}-${id}-reaction-chip`,
                  name: 'Reaction Badge',
                  role: 'badge',
                  bgToken:
                    reactionChip === 'heart'
                      ? 'Reaction / Rose Soft'
                      : p.threadAccentBgToken,
                  sizeHint: '22 × 20 dp',
                })}
                style={{
                  height: 20,
                  paddingLeft: 6,
                  paddingRight: 6,
                  borderRadius: 999,
                  backgroundColor:
                    reactionChip === 'heart'
                      ? isDark
                        ? 'rgba(225, 29, 72, 0.18)'
                        : '#FFE4E6'
                      : p.threadAccentBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {reactionChip === 'heart' ? (
                  <Heart size={11} strokeWidth={2.3} color="#E11D48" fill="#E11D48" />
                ) : (
                  <ThumbsUp size={11} strokeWidth={2.3} color={p.threadAccentText} />
                )}
              </div>
            )}

            {threadReplies && (
              <div
                {...inspectAttrs({
                  id: `${artboardId}-${id}-thread-pill`,
                  name: 'Thread Count Pill',
                  role: 'badge',
                  bgToken: p.threadAccentBgToken,
                  sizeHint: 'wrapContent × 20 dp',
                })}
                style={{
                  height: 20,
                  paddingLeft: 6,
                  paddingRight: 6,
                  borderRadius: 999,
                  backgroundColor: p.threadAccentBg,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <GitBranch size={10.5} strokeWidth={2.2} color={p.threadAccentText} />
                <SpecText
                  id={`${artboardId}-${id}-thread-num`}
                  name="Thread Reply Number"
                  variant="badge"
                  color={p.threadAccentText}
                  colorToken={p.threadAccentTextToken}
                >
                  {threadReplies}
                </SpecText>
              </div>
            )}

            {isFailed && (
              <div
                {...inspectAttrs({
                  id: `${artboardId}-${id}-retry-pill`,
                  name: 'Retry Send Pill',
                  role: 'button',
                  bgToken: isDark ? 'rgba(248,113,113,0.20)' : '#FEE2E2',
                  colorToken: p.statusDangerToken,
                  sizeHint: 'wrapContent × 22 dp',
                })}
                style={{
                  height: 22,
                  paddingLeft: 7,
                  paddingRight: 7,
                  borderRadius: 999,
                  backgroundColor: isDark ? 'rgba(248, 113, 113, 0.22)' : '#FEE2E2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <RotateCw size={10.5} strokeWidth={2.4} color={p.statusDanger} />
                <SpecText
                  id={`${artboardId}-${id}-retry-label`}
                  name="Retry Label"
                  variant="badge"
                  color={p.statusDanger}
                  colorToken={p.statusDangerToken}
                >
                  Retry
                </SpecText>
              </div>
            )}

            {unreadCount && (
              <div
                {...inspectAttrs({
                  id: `${artboardId}-${id}-unread-badge`,
                  name: muted ? 'Muted Unread Badge' : 'Unread Count Badge',
                  role: 'badge',
                  bgToken: muted ? p.textTertiaryToken : p.brandPrimaryToken,
                  colorToken: p.brandOnPrimaryToken,
                  typeToken: TYPE_SCALE.badge.token,
                  sizeHint: 'min 20 × 20 dp',
                })}
                style={{
                  minWidth: 20,
                  height: 20,
                  paddingLeft: 6,
                  paddingRight: 6,
                  borderRadius: 999,
                  backgroundColor: muted ? p.textTertiary : p.brandPrimary,
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 700,
                  lineHeight: '20px',
                  textAlign: 'center',
                }}
              >
                {unreadCount}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function SpecBoardHeader({
  artboardId,
  palette: p,
  title,
  subtitle,
}: {
  artboardId: string
  palette: ThreadlyPalette
  title: string
  subtitle: string
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-header`,
        name: 'History State Header',
        role: 'column',
        bgToken: p.bgCanvasToken,
        borderToken: p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 56 dp',
      })}
      style={{
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 8,
        paddingBottom: 10,
        backgroundColor: p.bgCanvas,
        borderBottom: `1px solid ${p.borderHairline}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        flexShrink: 0,
      }}
    >
      <SpecText
        id={`${artboardId}-header-title`}
        name="State Sheet Title"
        variant="screenTitle"
        color={p.textPrimary}
        colorToken={p.textPrimaryToken}
        style={{ fontSize: 16 }}
      >
        {title}
      </SpecText>
      <SpecText
        id={`${artboardId}-header-sub`}
        name="State Sheet Subtitle"
        variant="caption"
        color={p.textSecondary}
        colorToken={p.textSecondaryToken}
      >
        {subtitle}
      </SpecText>
    </div>
  )
}

export function HistorySentTypesScreen() {
  const abId = 'history-sent-types'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="History Card / Sent & Media Types" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SpecBoardHeader
        artboardId={abId}
        palette={p}
        title="Sent & Delivery States"
        subtitle="Sending, single check, delivered, read, photo, video, voice, file & thread"
      />

      <div
        {...inspectAttrs({
          id: `${abId}-cards-list`,
          name: 'History Cards Container',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          overflowY: 'auto',
        }}
      >
        <HistoryCard
          id="sent-sending"
          cardLabel="Card / Sent — Sending (Pending)"
          artboardId={abId}
          palette={p}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          online
          time="Now"
          prefix="You:"
          preview="Pushing final dp tokens now"
          delivery="sending"
        />
        <HistoryCard
          id="sent-single"
          cardLabel="Card / Sent — Single Check"
          artboardId={abId}
          palette={p}
          name="Arjun Kapoor"
          initials="AK"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          time="9:40 AM"
          prefix="You:"
          preview="Let us sync at 3 PM today"
          delivery="sent"
        />
        <HistoryCard
          id="sent-delivered"
          cardLabel="Card / Sent — Delivered (Double Check)"
          artboardId={abId}
          palette={p}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          online
          time="9:32 AM"
          prefix="You:"
          preview="Sounds good, see you on the call"
          delivery="delivered"
        />
        <HistoryCard
          id="sent-read"
          cardLabel="Card / Sent — Read (Indigo Checks)"
          artboardId={abId}
          palette={p}
          name="Priya Sharma"
          initials="PS"
          avatarBg="#F59E0B"
          avatarToken="Avatar / Amber"
          time="9:15 AM"
          prefix="You:"
          preview="Reviewed and approved the release"
          delivery="read"
        />
        <HistoryCard
          id="sent-photo"
          cardLabel="Card / Sent — Photo Attachment"
          artboardId={abId}
          palette={p}
          name="Sora Takahashi"
          initials="ST"
          avatarBg="#EC4899"
          avatarToken="Avatar / Rose"
          time="Yesterday"
          prefix="You:"
          preview="Photo · Header_Spec.png"
          mediaKind="photo"
        />
        <HistoryCard
          id="sent-video"
          cardLabel="Card / Sent — Video Clip"
          artboardId={abId}
          palette={p}
          name="Design Systems"
          initials="DS"
          avatarBg="#6366F1"
          avatarToken="Avatar / Indigo Light"
          time="Yesterday"
          prefix="You:"
          preview="Video · 0:24 prototype walkthrough"
          mediaKind="video"
        />
        <HistoryCard
          id="sent-voice"
          cardLabel="Card / Sent — Voice Note"
          artboardId={abId}
          palette={p}
          name="Elena Rostova"
          initials="ER"
          avatarBg="#8B5CF6"
          avatarToken="Avatar / Violet"
          time="Tue"
          prefix="You:"
          preview="Voice note · 0:42"
          mediaKind="voice"
        />
        <HistoryCard
          id="sent-file"
          cardLabel="Card / Sent — Document File"
          artboardId={abId}
          palette={p}
          name="Backend Guild"
          initials="BG"
          avatarBg="#14B8A6"
          avatarToken="Avatar / Teal"
          time="Mon"
          prefix="You:"
          preview="Threadly_API_Contract.pdf"
          mediaKind="file"
        />
        <HistoryCard
          id="sent-thread"
          cardLabel="Card / Sent — Thread Reply"
          artboardId={abId}
          palette={p}
          name="Release Crew"
          initials="RC"
          avatarBg="#F97316"
          avatarToken="Avatar / Orange"
          time="Sun"
          prefix="You:"
          preview="Replied in thread · 4 replies"
          mediaKind="thread"
          threadReplies={4}
        />
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function HistoryReceivedFailedScreen() {
  const abId = 'history-received-failed'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="History Card / Received, Reactions & Failed" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SpecBoardHeader
        artboardId={abId}
        palette={p}
        title="Received, Reactions & Failed"
        subtitle="Failed retry, heart/like reactions, unread mentions, calls, typing & drafts"
      />

      <div
        {...inspectAttrs({
          id: `${abId}-cards-list`,
          name: 'Received & Error Cards Container',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          overflowY: 'auto',
        }}
      >
        <HistoryCard
          id="failed-send"
          cardLabel="Card / Failed Message (Error + Retry)"
          artboardId={abId}
          palette={p}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          time="Failed"
          preview="Message failed · Tap to retry"
          delivery="failed"
        />
        <HistoryCard
          id="reaction-heart"
          cardLabel="Card / Received Heart Reaction"
          artboardId={abId}
          palette={p}
          name="Priya Sharma"
          initials="PS"
          avatarBg="#F59E0B"
          avatarToken="Avatar / Amber"
          online
          time="9:38 AM"
          preview='Reacted to "See you at 5 PM"'
          mediaKind="reaction-heart"
          reactionChip="heart"
        />
        <HistoryCard
          id="reaction-like"
          cardLabel="Card / Received Like Reaction + Unread"
          artboardId={abId}
          palette={p}
          name="Arjun Kapoor"
          initials="AK"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          time="9:30 AM"
          preview="Reacted to your photo"
          mediaKind="reaction-like"
          reactionChip="like"
          unreadCount="1"
        />
        <HistoryCard
          id="received-mention"
          cardLabel="Card / Received Unread + @ Mention"
          artboardId={abId}
          palette={p}
          name="Design Systems"
          initials="DS"
          avatarBg="#6366F1"
          avatarToken="Avatar / Indigo Light"
          time="9:22 AM"
          preview="Sora: @you check the 16 dp card spec"
          unreadCount="3"
          mentionBadge
        />
        <HistoryCard
          id="received-photo"
          cardLabel="Card / Received Unread Photo"
          artboardId={abId}
          palette={p}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          online
          time="9:10 AM"
          preview="Sent a photo"
          mediaKind="photo"
          unreadCount="2"
        />
        <HistoryCard
          id="received-missed-call"
          cardLabel="Card / Missed Voice Call"
          artboardId={abId}
          palette={p}
          name="Elena Rostova"
          initials="ER"
          avatarBg="#8B5CF6"
          avatarToken="Avatar / Violet"
          time="8:45 AM"
          preview="Missed voice call · Tap to call back"
          mediaKind="missed-call"
        />
        <HistoryCard
          id="live-typing"
          cardLabel="Card / Live Typing Indicator"
          artboardId={abId}
          palette={p}
          name="Sora Takahashi"
          initials="ST"
          avatarBg="#EC4899"
          avatarToken="Avatar / Rose"
          online
          time="Now"
          preview="Typing a message..."
          mediaKind="typing"
        />
        <HistoryCard
          id="live-recording"
          cardLabel="Card / Recording Audio Indicator"
          artboardId={abId}
          palette={p}
          name="Liam Chen"
          initials="LC"
          avatarBg="#06B6D4"
          avatarToken="Avatar / Cyan"
          online
          time="Now"
          preview="Recording voice note..."
          mediaKind="recording"
        />
        <HistoryCard
          id="unsent-draft"
          cardLabel="Card / Unsent Draft State"
          artboardId={abId}
          palette={p}
          name="Release Crew"
          initials="RC"
          avatarBg="#F97316"
          avatarToken="Avatar / Orange"
          time="Yesterday"
          prefix="Draft:"
          prefixColor={p.statusDanger}
          prefixToken={p.statusDangerToken}
          preview="We can deploy the hotfix after..."
          mediaKind="draft"
        />
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SwipedHistoryCard({
  artboardId,
  palette: p,
}: {
  artboardId: string
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-swipe-container`,
        name: 'Swiped History Card Container',
        role: 'row',
        sizeHint: 'fillMaxWidth × 72 dp',
      })}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: 6,
        flexShrink: 0,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${artboardId}-swiped-card`,
          name: 'Slid Conversation Card',
          role: 'surface',
          bgToken: p.surfaceElevatedToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'flex 1 × 72 dp',
        })}
        style={{
          flex: 1,
          minWidth: 0,
          padding: '11px 12px',
          borderRadius: 16,
          backgroundColor: p.surfaceElevated,
          border: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <AvatarCircle
          id={`${artboardId}-swiped-avatar`}
          name="Sora Avatar"
          initials="ST"
          bgColor="#EC4899"
          size={44}
          palette={p}
        />
        <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <SpecText
            id={`${artboardId}-swiped-name`}
            name="Contact Name"
            variant="titleMedium"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            Sora Takahashi
          </SpecText>
          <SpecText
            id={`${artboardId}-swiped-preview`}
            name="Preview Text"
            variant="bodyPreview"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            Swipe left to mute, archive...
          </SpecText>
        </div>
      </div>

      <div
        {...inspectAttrs({
          id: `${artboardId}-swipe-mute`,
          name: 'Swipe Action / Mute',
          role: 'button',
          bgToken: p.statusWarningToken,
          sizeHint: '48 × 68 dp',
        })}
        style={{
          width: 48,
          borderRadius: 14,
          backgroundColor: p.statusWarning,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
        }}
      >
        <BellOff size={15} strokeWidth={2.1} color="#FFFFFF" />
        <SpecText
          id={`${artboardId}-swipe-mute-lbl`}
          name="Mute Label"
          variant="badge"
          color="#FFFFFF"
          colorToken="Text / On Brand"
          style={{ fontSize: 10 }}
        >
          Mute
        </SpecText>
      </div>

      <div
        {...inspectAttrs({
          id: `${artboardId}-swipe-archive`,
          name: 'Swipe Action / Archive',
          role: 'button',
          bgToken: p.brandPrimaryToken,
          sizeHint: '48 × 68 dp',
        })}
        style={{
          width: 48,
          borderRadius: 14,
          backgroundColor: p.brandPrimary,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
        }}
      >
        <Archive size={15} strokeWidth={2.1} color="#FFFFFF" />
        <SpecText
          id={`${artboardId}-swipe-archive-lbl`}
          name="Archive Label"
          variant="badge"
          color="#FFFFFF"
          colorToken="Text / On Brand"
          style={{ fontSize: 10 }}
        >
          Archive
        </SpecText>
      </div>

      <div
        {...inspectAttrs({
          id: `${artboardId}-swipe-delete`,
          name: 'Swipe Action / Delete',
          role: 'button',
          bgToken: p.statusDangerToken,
          sizeHint: '48 × 68 dp',
        })}
        style={{
          width: 48,
          borderRadius: 14,
          backgroundColor: p.statusDanger,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
        }}
      >
        <Trash2 size={15} strokeWidth={2.1} color="#FFFFFF" />
        <SpecText
          id={`${artboardId}-swipe-delete-lbl`}
          name="Delete Label"
          variant="badge"
          color="#FFFFFF"
          colorToken="Text / On Brand"
          style={{ fontSize: 10 }}
        >
          Delete
        </SpecText>
      </div>
    </div>
  )
}

export function HistoryUtilityStatesScreen() {
  const abId = 'history-states-actions'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="History Card / Pinned, Muted & Swiped" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SpecBoardHeader
        artboardId={abId}
        palette={p}
        title="Pinned, Muted, Selected & Swiped"
        subtitle="Overflow 99+ badges, muted gray pills, multi-select & swipe action tray"
      />

      <div
        {...inspectAttrs({
          id: `${abId}-cards-list`,
          name: 'Utility States Cards Container',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflowY: 'auto',
        }}
      >
        <HistoryCard
          id="pinned-unread"
          cardLabel="Card / Pinned + Online + Unread"
          artboardId={abId}
          palette={p}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          online
          pinned
          time="9:40 AM"
          preview="Pinned our sprint thread to the top"
          unreadCount="2"
        />

        <HistoryCard
          id="muted-unread"
          cardLabel="Card / Muted Conversation (Gray Badge)"
          artboardId={abId}
          palette={p}
          name="General Announcements"
          initials="GA"
          avatarBg="#64748B"
          avatarToken="Avatar / Slate"
          muted
          time="8:50 AM"
          preview="Weekly changelog v2.5 published"
          unreadCount="14"
        />

        <HistoryCard
          id="overflow-unread"
          cardLabel="Card / Overflow Unread Badge (99+)"
          artboardId={abId}
          palette={p}
          name="Community Hub"
          initials="CH"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          time="8:12 AM"
          preview="Alex: Welcome to the new members!"
          unreadCount="99+"
        />

        <HistoryCard
          id="selected-card"
          cardLabel="Card / Multi-Select Active State"
          artboardId={abId}
          palette={p}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          selected
          time="Yesterday"
          prefix="You:"
          preview="Archived the older design spec"
          delivery="read"
        />

        {/* Swiped-Left Action Reveal Card */}
        <SwipedHistoryCard artboardId={abId} palette={p} />

        <HistoryCard
          id="read-clean"
          cardLabel="Card / Read & Idle Baseline"
          artboardId={abId}
          palette={p}
          name="Elena Rostova"
          initials="ER"
          avatarBg="#8B5CF6"
          avatarToken="Avatar / Violet"
          time="Mon"
          preview="All caught up on thread feedback."
        />
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function HistoryDarkModeScreen() {
  const abId = 'history-dark-mode'
  const p = DARK_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="History Card / Dark Mode" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SpecBoardHeader
        artboardId={abId}
        palette={p}
        title="Dark Mode History Cards"
        subtitle="1:1 dark surface, failed, reaction, sent receipt, unread & draft specs"
      />

      <div
        {...inspectAttrs({
          id: `${abId}-cards-list`,
          name: 'Dark History Cards Container',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.bgCanvas,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          overflowY: 'auto',
        }}
      >
        <HistoryCard
          id="dk-failed"
          cardLabel="Dark Card / Failed Send"
          artboardId={abId}
          palette={p}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          time="Failed"
          preview="Message failed · Tap to retry"
          delivery="failed"
        />
        <HistoryCard
          id="dk-unread"
          cardLabel="Dark Card / Unread + @ Mention"
          artboardId={abId}
          palette={p}
          name="Design Systems"
          initials="DS"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          pinned
          time="9:39 AM"
          preview="Arjun: @you dark token sheet ready"
          unreadCount="4"
          mentionBadge
        />
        <HistoryCard
          id="dk-reaction"
          cardLabel="Dark Card / Heart Reaction"
          artboardId={abId}
          palette={p}
          name="Priya Sharma"
          initials="PS"
          avatarBg="#F59E0B"
          avatarToken="Avatar / Amber"
          online
          time="9:25 AM"
          preview='Reacted to "Build 2.4.1 is live"'
          mediaKind="reaction-heart"
          reactionChip="heart"
        />
        <HistoryCard
          id="dk-sent-read"
          cardLabel="Dark Card / Sent & Read"
          artboardId={abId}
          palette={p}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          online
          time="9:10 AM"
          prefix="You:"
          preview="Confirmed the WebSocket retry spec"
          delivery="read"
        />
        <HistoryCard
          id="dk-sent-voice"
          cardLabel="Dark Card / Sent Voice Note"
          artboardId={abId}
          palette={p}
          name="Elena Rostova"
          initials="ER"
          avatarBg="#8B5CF6"
          avatarToken="Avatar / Violet"
          time="Yesterday"
          prefix="You:"
          preview="Voice note · 0:36"
          mediaKind="voice"
        />
        <HistoryCard
          id="dk-typing"
          cardLabel="Dark Card / Live Typing"
          artboardId={abId}
          palette={p}
          name="Sora Takahashi"
          initials="ST"
          avatarBg="#EC4899"
          avatarToken="Avatar / Rose"
          online
          time="Now"
          preview="Typing a reply..."
          mediaKind="typing"
        />
        <HistoryCard
          id="dk-draft"
          cardLabel="Dark Card / Draft + Muted"
          artboardId={abId}
          palette={p}
          name="Release Crew"
          initials="RC"
          avatarBg="#F97316"
          avatarToken="Avatar / Orange"
          muted
          time="Tue"
          prefix="Draft:"
          prefixColor={p.statusDanger}
          prefixToken={p.statusDangerToken}
          preview="Holding release notes until QA..."
          mediaKind="draft"
          unreadCount="7"
        />
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.bgCanvas} bgToken={p.bgCanvasToken} />
    </PhoneScreen>
  )
}
