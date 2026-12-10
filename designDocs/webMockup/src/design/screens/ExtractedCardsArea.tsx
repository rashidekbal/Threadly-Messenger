import React from 'react'
import {
  AlertCircle,
  Check,
  Clock,
  FileText,
  Flame,
  GitBranch,
  Heart,
  Image as ImageIcon,
  Mic,
  Play,
  RotateCw,
  Sparkles,
  ThumbsUp,
} from 'lucide-react'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'
import { inspectAttrs, SpecText } from '../components/MobilePrimitives'
import { DoubleCheckIcon } from '../components/ThreadlyIcons'
import {
  HistoryCard,
  SwipedHistoryCard,
  type HistoryCardProps,
} from './HistoryCardScreens'
import { CallHistoryCard } from './CallHistoryScreens'

export function ComponentSheet({
  artboardId,
  title,
  xmlFile,
  subtitle,
  palette: p,
  children,
}: {
  artboardId: string
  title: string
  xmlFile: string
  subtitle: string
  palette: ThreadlyPalette
  children: React.ReactNode
}) {
  const isDark = p.mode === 'dark'

  return (
    <div
      data-artboard-id={artboardId}
      data-artboard-title={title}
      {...inspectAttrs({
        id: `${artboardId}-root`,
        name: `${title} / Component Sheet`,
        role: 'screen',
        bgToken: isDark ? p.bgCanvasToken : p.surfacePrimaryToken,
        sizeHint: '410 dp × wrapContent',
      })}
      style={{
        width: 410,
        backgroundColor: isDark ? p.bgCanvas : p.surfacePrimary,
        color: p.textPrimary,
        fontFamily: "'Inter', sans-serif",
        borderRadius: 18,
        border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.35)' : 'rgba(79, 70, 229, 0.22)'}`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Sheet Header */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-sheet-header`,
          name: 'Component Sheet Header',
          role: 'column',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × wrapContent',
        })}
        style={{
          padding: '14px 16px 12px',
          backgroundColor: isDark ? p.surfacePrimary : p.bgCanvas,
          borderBottom: `1px solid ${p.borderHairline}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <SpecText
            id={`${artboardId}-sheet-title`}
            name="Component Sheet Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontSize: 15.5 }}
          >
            {title}
          </SpecText>
          <span
            {...inspectAttrs({
              id: `${artboardId}-xml-badge`,
              name: 'XML Layout Tag',
              role: 'badge',
              bgToken: p.threadAccentBgToken,
              colorToken: p.threadAccentTextToken,
            })}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10.5,
              fontWeight: 600,
              padding: '3px 8px',
              borderRadius: 6,
              backgroundColor: p.threadAccentBg,
              color: p.threadAccentText,
              flexShrink: 0,
            }}
          >
            {xmlFile}
          </span>
        </div>
        <SpecText
          id={`${artboardId}-sheet-sub`}
          name="Component Sheet Notes"
          variant="caption"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          {subtitle}
        </SpecText>
      </div>

      {/* Extracted States Stack */}
      <div
        style={{
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function StateSlot({
  code,
  label,
  specNote,
  palette: p,
  children,
}: {
  code: string
  label: string
  specNote?: string
  palette: ThreadlyPalette
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          paddingLeft: 2,
          paddingRight: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              padding: '1px 5px',
              borderRadius: 4,
              backgroundColor: p.brandSoft,
              color: p.brandPrimary,
            }}
          >
            {code}
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: p.textPrimary }}>
            {label}
          </span>
        </div>
        {specNote && (
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: p.textTertiary,
            }}
          >
            {specNote}
          </span>
        )}
      </div>
      <div style={{ width: '100%' }}>{children}</div>
    </div>
  )
}

export function ExtractedHistorySentSheet() {
  const abId = 'ext-history-sent'
  const p = LIGHT_PALETTE

  const rows: Array<{
    code: string
    label: string
    note: string
    props: Omit<HistoryCardProps, 'artboardId' | 'palette'>
  }> = [
    {
      code: 'S01',
      label: 'Sending (Pending Queue)',
      note: 'Clock 13dp',
      props: {
        id: 's01',
        cardLabel: 'Extracted / Sending State',
        name: 'Maya Lin',
        initials: 'ML',
        avatarBg: '#4F46E5',
        avatarToken: 'Avatar / Indigo',
        online: true,
        time: 'Now',
        prefix: 'You:',
        preview: 'Pushing final dp tokens now',
        delivery: 'sending',
      },
    },
    {
      code: 'S02',
      label: 'Sent (Server Ack · 1 Check)',
      note: 'Check 14dp',
      props: {
        id: 's02',
        cardLabel: 'Extracted / Sent Single Check',
        name: 'Arjun Kapoor',
        initials: 'AK',
        avatarBg: '#0EA5E9',
        avatarToken: 'Avatar / Sky',
        time: '9:40 AM',
        prefix: 'You:',
        preview: 'Let us sync at 3 PM today',
        delivery: 'sent',
      },
    },
    {
      code: 'S03',
      label: 'Delivered (2 Checks Muted)',
      note: '#94A3B8',
      props: {
        id: 's03',
        cardLabel: 'Extracted / Delivered Double Check',
        name: 'Noah Patel',
        initials: 'NP',
        avatarBg: '#10B981',
        avatarToken: 'Avatar / Emerald',
        online: true,
        time: '9:32 AM',
        prefix: 'You:',
        preview: 'Sounds good, see you on the call',
        delivery: 'delivered',
      },
    },
    {
      code: 'S04',
      label: 'Read / Seen (2 Checks Indigo)',
      note: '#4F46E5',
      props: {
        id: 's04',
        cardLabel: 'Extracted / Read Double Check',
        name: 'Priya Sharma',
        initials: 'PS',
        avatarBg: '#F59E0B',
        avatarToken: 'Avatar / Amber',
        time: '9:15 AM',
        prefix: 'You:',
        preview: 'Reviewed and approved the release',
        delivery: 'read',
      },
    },
    {
      code: 'S05',
      label: 'Sent Photo Attachment',
      note: 'Image 13.5dp',
      props: {
        id: 's05',
        cardLabel: 'Extracted / Sent Photo',
        name: 'Sora Takahashi',
        initials: 'ST',
        avatarBg: '#EC4899',
        avatarToken: 'Avatar / Rose',
        time: 'Yesterday',
        prefix: 'You:',
        preview: 'Photo · Header_Spec.png',
        mediaKind: 'photo',
      },
    },
    {
      code: 'S06',
      label: 'Sent Video Clip',
      note: 'Video 13.5dp',
      props: {
        id: 's06',
        cardLabel: 'Extracted / Sent Video',
        name: 'Design Systems',
        initials: 'DS',
        avatarBg: '#6366F1',
        avatarToken: 'Avatar / Indigo Light',
        time: 'Yesterday',
        prefix: 'You:',
        preview: 'Video · 0:24 walkthrough',
        mediaKind: 'video',
      },
    },
    {
      code: 'S07',
      label: 'Sent Voice Note',
      note: 'Mic #4F46E5',
      props: {
        id: 's07',
        cardLabel: 'Extracted / Sent Voice Note',
        name: 'Elena Rostova',
        initials: 'ER',
        avatarBg: '#8B5CF6',
        avatarToken: 'Avatar / Violet',
        time: 'Tue',
        prefix: 'You:',
        preview: 'Voice note · 0:42',
        mediaKind: 'voice',
      },
    },
    {
      code: 'S08',
      label: 'Sent Document / PDF',
      note: 'FileText 13.5dp',
      props: {
        id: 's08',
        cardLabel: 'Extracted / Sent Document',
        name: 'Backend Guild',
        initials: 'BG',
        avatarBg: '#14B8A6',
        avatarToken: 'Avatar / Teal',
        time: 'Mon',
        prefix: 'You:',
        preview: 'Threadly_API_Contract.pdf',
        mediaKind: 'file',
      },
    },
    {
      code: 'S09',
      label: 'Sent Thread Reply',
      note: 'GitBranch + Pill',
      props: {
        id: 's09',
        cardLabel: 'Extracted / Sent Thread Reply',
        name: 'Release Crew',
        initials: 'RC',
        avatarBg: '#F97316',
        avatarToken: 'Avatar / Orange',
        time: 'Sun',
        prefix: 'You:',
        preview: 'Replied in thread',
        mediaKind: 'thread',
        threadReplies: 4,
      },
    },
  ]

  return (
    <ComponentSheet
      artboardId={abId}
      title="History Card · Sent & Media"
      xmlFile="item_history_card.xml"
      subtitle="378 dp extracted card variants — tap any node to copy Android XML attributes"
      palette={p}
    >
      {rows.map((r) => (
        <StateSlot key={r.code} code={r.code} label={r.label} specNote={r.note} palette={p}>
          <HistoryCard artboardId={abId} palette={p} {...r.props} />
        </StateSlot>
      ))}
    </ComponentSheet>
  )
}

export function ExtractedHistoryReceivedFailedSheet() {
  const abId = 'ext-history-received'
  const p = LIGHT_PALETTE

  const rows: Array<{
    code: string
    label: string
    note: string
    props: Omit<HistoryCardProps, 'artboardId' | 'palette'>
  }> = [
    {
      code: 'S10',
      label: 'Failed Send + Retry Pill',
      note: 'bg #FEF2F2 · #EF4444',
      props: {
        id: 's10',
        cardLabel: 'Extracted / Failed + Retry',
        name: 'Maya Lin',
        initials: 'ML',
        avatarBg: '#4F46E5',
        avatarToken: 'Avatar / Indigo',
        time: 'Failed',
        preview: 'Message failed · Tap to retry',
        delivery: 'failed',
      },
    },
    {
      code: 'S11',
      label: 'Received Heart Reaction',
      note: 'Chip #FFE4E6',
      props: {
        id: 's11',
        cardLabel: 'Extracted / Heart Reaction',
        name: 'Priya Sharma',
        initials: 'PS',
        avatarBg: '#F59E0B',
        avatarToken: 'Avatar / Amber',
        online: true,
        time: '9:38 AM',
        preview: 'Reacted to "See you at 5 PM"',
        mediaKind: 'reaction-heart',
        reactionChip: 'heart',
      },
    },
    {
      code: 'S12',
      label: 'Received Like Reaction + Unread',
      note: 'Unread + Chip',
      props: {
        id: 's12',
        cardLabel: 'Extracted / Like Reaction + Unread',
        name: 'Arjun Kapoor',
        initials: 'AK',
        avatarBg: '#0EA5E9',
        avatarToken: 'Avatar / Sky',
        time: '9:30 AM',
        preview: 'Reacted to your photo',
        mediaKind: 'reaction-like',
        reactionChip: 'like',
        unreadCount: '1',
      },
    },
    {
      code: 'S13',
      label: 'Received Unread + @ Mention',
      note: '@ Pill + Badge',
      props: {
        id: 's13',
        cardLabel: 'Extracted / Unread Mention',
        name: 'Design Systems',
        initials: 'DS',
        avatarBg: '#6366F1',
        avatarToken: 'Avatar / Indigo Light',
        time: '9:22 AM',
        preview: 'Sora: @you check the 16 dp card',
        unreadCount: '3',
        mentionBadge: true,
      },
    },
    {
      code: 'S14',
      label: 'Received Unread Photo',
      note: 'Medium 500',
      props: {
        id: 's14',
        cardLabel: 'Extracted / Received Photo',
        name: 'Noah Patel',
        initials: 'NP',
        avatarBg: '#10B981',
        avatarToken: 'Avatar / Emerald',
        online: true,
        time: '9:10 AM',
        preview: 'Sent a photo',
        mediaKind: 'photo',
        unreadCount: '2',
      },
    },
    {
      code: 'S15',
      label: 'Missed Voice Call',
      note: 'PhoneMissed #EF4444',
      props: {
        id: 's15',
        cardLabel: 'Extracted / Missed Call',
        name: 'Elena Rostova',
        initials: 'ER',
        avatarBg: '#8B5CF6',
        avatarToken: 'Avatar / Violet',
        time: '8:45 AM',
        preview: 'Missed voice call · Call back',
        mediaKind: 'missed-call',
      },
    },
    {
      code: 'S16',
      label: 'Live Typing Indicator',
      note: 'Italic #4F46E5',
      props: {
        id: 's16',
        cardLabel: 'Extracted / Typing Live',
        name: 'Sora Takahashi',
        initials: 'ST',
        avatarBg: '#EC4899',
        avatarToken: 'Avatar / Rose',
        online: true,
        time: 'Now',
        preview: 'Typing a message...',
        mediaKind: 'typing',
      },
    },
    {
      code: 'S17',
      label: 'Recording Audio Indicator',
      note: 'Mic #EF4444',
      props: {
        id: 's17',
        cardLabel: 'Extracted / Recording Voice',
        name: 'Liam Chen',
        initials: 'LC',
        avatarBg: '#06B6D4',
        avatarToken: 'Avatar / Cyan',
        online: true,
        time: 'Now',
        preview: 'Recording voice note...',
        mediaKind: 'recording',
      },
    },
    {
      code: 'S18',
      label: 'Unsent Draft State',
      note: 'Draft: #EF4444',
      props: {
        id: 's18',
        cardLabel: 'Extracted / Unsent Draft',
        name: 'Release Crew',
        initials: 'RC',
        avatarBg: '#F97316',
        avatarToken: 'Avatar / Orange',
        time: 'Yesterday',
        prefix: 'Draft:',
        prefixColor: p.statusDanger,
        prefixToken: p.statusDangerToken,
        preview: 'We can deploy the hotfix...',
        mediaKind: 'draft',
      },
    },
  ]

  return (
    <ComponentSheet
      artboardId={abId}
      title="History Card · Received, Reactions & Failed"
      xmlFile="item_history_card.xml"
      subtitle="Error, reaction chips, mention badge, live typing/recording & draft states"
      palette={p}
    >
      {rows.map((r) => (
        <StateSlot key={r.code} code={r.code} label={r.label} specNote={r.note} palette={p}>
          <HistoryCard artboardId={abId} palette={p} {...r.props} />
        </StateSlot>
      ))}
    </ComponentSheet>
  )
}

export function ExtractedHistoryUtilityDarkSheet() {
  const abId = 'ext-history-utility'
  const p = LIGHT_PALETTE
  const dk = DARK_PALETTE

  return (
    <ComponentSheet
      artboardId={abId}
      title="History Card · Utility, Swipe & Dark"
      xmlFile="item_history_card.xml"
      subtitle="Pinned, muted, 99+ overflow, multi-select, swipe tray & dark mode cards"
      palette={p}
    >
      <StateSlot code="S19" label="Pinned + Online + Unread" specNote="Pin 12dp" palette={p}>
        <HistoryCard
          id="s19"
          cardLabel="Extracted / Pinned Unread"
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
      </StateSlot>

      <StateSlot code="S20" label="Muted Conversation (Gray Pill)" specNote="Badge #94A3B8" palette={p}>
        <HistoryCard
          id="s20"
          cardLabel="Extracted / Muted Unread"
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
      </StateSlot>

      <StateSlot code="S21" label="Overflow Unread Count (99+)" specNote="minW 20dp" palette={p}>
        <HistoryCard
          id="s21"
          cardLabel="Extracted / Overflow 99+"
          artboardId={abId}
          palette={p}
          name="Community Hub"
          initials="CH"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          time="8:12 AM"
          preview="Alex: Welcome to new members!"
          unreadCount="99+"
        />
      </StateSlot>

      <StateSlot code="S22" label="Multi-Selected State" specNote="1.5dp #4F46E5" palette={p}>
        <HistoryCard
          id="s22"
          cardLabel="Extracted / Multi-Selected"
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
      </StateSlot>

      <StateSlot code="S23" label="Swiped-Left Action Reveal" specNote="3 × 48dp btns" palette={p}>
        <SwipedHistoryCard artboardId={abId} palette={p} />
      </StateSlot>

      {/* Dark Mode Preview Block */}
      <div
        {...inspectAttrs({
          id: `${abId}-dark-zone`,
          name: 'Dark Mode Cards Backdrop',
          role: 'surface',
          bgToken: dk.bgCanvasToken,
          sizeHint: 'fillMaxWidth × wrapContent',
        })}
        style={{
          backgroundColor: dk.bgCanvas,
          padding: 12,
          borderRadius: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10.5,
            fontWeight: 700,
            color: '#94A3B8',
            letterSpacing: 0.4,
          }}
        >
          DARK MODE VARIANTS (values-night)
        </span>
        <HistoryCard
          id="s24"
          cardLabel="Extracted Dark / Failed"
          artboardId={abId}
          palette={dk}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          time="Failed"
          preview="Message failed · Tap to retry"
          delivery="failed"
        />
        <HistoryCard
          id="s25"
          cardLabel="Extracted Dark / Unread + Mention"
          artboardId={abId}
          palette={dk}
          name="Design Systems"
          initials="DS"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          pinned
          time="9:39 AM"
          preview="Arjun: @you dark spec ready"
          unreadCount="4"
          mentionBadge
        />
        <HistoryCard
          id="s26"
          cardLabel="Extracted Dark / Heart Reaction"
          artboardId={abId}
          palette={dk}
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
      </div>
    </ComponentSheet>
  )
}

export function ExtractedMessageBubblesSheet() {
  const abId = 'ext-msg-bubbles'
  const p = LIGHT_PALETTE

  return (
    <ComponentSheet
      artboardId={abId}
      title="Message Bubbles · All States"
      xmlFile="item_message_bubble.xml"
      subtitle="Extracted outgoing, incoming, media, failed retry & reaction bubble specs"
      palette={p}
    >
      <StateSlot code="M01" label="Outgoing · Sending (72% Alpha)" specNote="r=18/18/4/18" palette={p}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m01`,
              name: 'Outgoing Sending Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 270 dp × wrapContent',
            })}
            style={{
              maxWidth: 270,
              padding: '9px 13px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              opacity: 0.72,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${abId}-m01-txt`}
              name="Sending Text"
              variant="bodyMessage"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
            >
              Uploading latest build notes...
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
              <SpecText
                id={`${abId}-m01-time`}
                name="Sending Label"
                variant="caption"
                color="rgba(255,255,255,0.8)"
                colorToken="Text / On Brand Muted"
              >
                Sending
              </SpecText>
              <Clock size={11.5} color="#FFFFFF" />
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M02" label="Outgoing · Sent / Delivered / Read" specNote="Checks 13dp" palette={p}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m02`,
              name: 'Outgoing Read Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 270 dp × wrapContent',
            })}
            style={{
              maxWidth: 270,
              padding: '9px 13px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${abId}-m02-txt`}
              name="Read Message Text"
              variant="bodyMessage"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
            >
              Single check = sent, Double = delivered & read.
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, alignSelf: 'flex-end' }}>
              <SpecText
                id={`${abId}-m02-time`}
                name="Message Time"
                variant="caption"
                color="rgba(255,255,255,0.78)"
                colorToken="Text / On Brand Muted"
              >
                9:38 AM
              </SpecText>
              <Check size={12.5} color="rgba(255,255,255,0.8)" />
              <DoubleCheckIcon size={13} color="rgba(255,255,255,0.65)" />
              <DoubleCheckIcon size={13} color="#A5F3FC" />
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M03" label="Outgoing · Photo Frame" specNote="pad=6dp · r=13dp" palette={p}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m03`,
              name: 'Outgoing Photo Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '248 dp × wrapContent',
            })}
            style={{
              width: 248,
              padding: 6,
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${abId}-m03-img`,
                name: 'Photo Preview Container',
                role: 'surface',
                bgToken: 'Media / Indigo Frame',
                sizeHint: '236 × 96 dp',
              })}
              style={{
                height: 96,
                borderRadius: 13,
                backgroundColor: '#312E81',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <ImageIcon size={24} color="#C7D2FE" />
              <SpecText
                id={`${abId}-m03-meta`}
                name="Image Dimensions"
                variant="caption"
                color="#E0E7FF"
                colorToken="Text / On Brand"
              >
                1080 × 1920 · 1.4 MB
              </SpecText>
            </div>
            <div style={{ padding: '0 6px 2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SpecText
                id={`${abId}-m03-cap`}
                name="Photo Caption"
                variant="bodyPreview"
                color="#FFFFFF"
                colorToken={p.brandOnPrimaryToken}
              >
                Updated dark tokens
              </SpecText>
              <DoubleCheckIcon size={13} color="#A5F3FC" />
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M04" label="Outgoing · Voice Waveform" specNote="264 × 56 dp" palette={p}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m04`,
              name: 'Outgoing Voice Note Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '264 × 56 dp',
            })}
            style={{
              width: 264,
              padding: '10px 12px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${abId}-m04-play`,
                name: 'Play Voice Button',
                role: 'button',
                bgToken: p.brandOnPrimaryToken,
                sizeHint: '34 × 34 dp',
              })}
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Play size={14} fill={p.brandPrimary} color={p.brandPrimary} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2.5, height: 16 }}>
                {[7, 13, 16, 10, 15, 12, 8, 14, 16, 11, 14, 9, 13, 7, 11, 8].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: h,
                      borderRadius: 999,
                      backgroundColor: i < 9 ? '#FFFFFF' : 'rgba(255,255,255,0.42)',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <SpecText
                  id={`${abId}-m04-dur`}
                  name="Audio Duration"
                  variant="caption"
                  color="rgba(255,255,255,0.85)"
                  colorToken="Text / On Brand Muted"
                >
                  0:42
                </SpecText>
                <Mic size={11} color="rgba(255,255,255,0.8)" />
              </div>
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M05" label="Outgoing · Document File" specNote="264 × 58 dp" palette={p}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m05`,
              name: 'Outgoing Document Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '264 × 58 dp',
            })}
            style={{
              width: 264,
              padding: 10,
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${abId}-m05-icon`,
                name: 'File Icon Box',
                role: 'surface',
                bgToken: 'Overlay / White 18%',
                sizeHint: '38 × 38 dp',
              })}
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FileText size={18} color="#FFFFFF" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <SpecText
                id={`${abId}-m05-name`}
                name="Document Name"
                variant="labelMedium"
                color="#FFFFFF"
                colorToken={p.brandOnPrimaryToken}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                Threadly_Specs_v3.pdf
              </SpecText>
              <SpecText
                id={`${abId}-m05-meta`}
                name="Document Meta"
                variant="caption"
                color="rgba(255,255,255,0.78)"
                colorToken="Text / On Brand Muted"
              >
                2.4 MB · PDF Document
              </SpecText>
            </div>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M06" label="Outgoing · Failed + Retry Action" specNote="1.5dp #EF4444" palette={p}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-m06-err-icon`,
                name: 'Failed Alert Badge',
                role: 'button',
                bgToken: 'Semantic / Red Soft',
                sizeHint: '24 × 24 dp',
              })}
              style={{
                width: 24,
                height: 24,
                borderRadius: 999,
                backgroundColor: '#FEE2E2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AlertCircle size={14} color={p.statusDanger} />
            </div>
            <div
              {...inspectAttrs({
                id: `${abId}-m06-bubble`,
                name: 'Outgoing Failed Bubble',
                role: 'bubble',
                bgToken: 'Semantic / Failed Bubble',
                borderToken: p.statusDangerToken,
                sizeHint: 'max 250 dp × wrapContent',
              })}
              style={{
                maxWidth: 250,
                padding: '9px 13px',
                borderRadius: '18px 18px 4px 18px',
                backgroundColor: '#FEE2E2',
                border: `1.5px solid ${p.statusDanger}`,
              }}
            >
              <SpecText
                id={`${abId}-m06-txt`}
                name="Failed Message Text"
                variant="bodyMessage"
                color="#7F1D1D"
                colorToken="Semantic / Red Text Dark"
              >
                Connection dropped before upload finished.
              </SpecText>
            </div>
          </div>
          <div
            {...inspectAttrs({
              id: `${abId}-m06-retry`,
              name: 'Retry Action Pill',
              role: 'button',
              bgToken: 'Semantic / Red Soft (10%)',
              sizeHint: 'wrapContent × 22 dp',
            })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '2px 8px',
              borderRadius: 999,
              backgroundColor: 'rgba(239, 68, 68, 0.10)',
            }}
          >
            <RotateCw size={11} color={p.statusDanger} />
            <SpecText
              id={`${abId}-m06-retry-txt`}
              name="Retry Action Label"
              variant="caption"
              color={p.statusDanger}
              colorToken={p.statusDangerToken}
              style={{ fontWeight: 600 }}
            >
              Not delivered · Tap to retry
            </SpecText>
          </div>
        </div>
      </StateSlot>

      <StateSlot code="M07" label="Incoming · Reactions & Quick Tray" specNote="r=18/18/18/4" palette={p}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-m07-bubble`,
              name: 'Incoming Reaction Bubble',
              role: 'bubble',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'max 280 dp × wrapContent',
            })}
            style={{
              maxWidth: 280,
              padding: '10px 13px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <SpecText
              id={`${abId}-m07-sender`}
              name="Sender Name"
              variant="caption"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              style={{ fontWeight: 700 }}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${abId}-m07-txt`}
              name="Incoming Message Text"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              All mobile auth &amp; history card specs are locked in!
            </SpecText>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-m07-rx1`,
                name: 'Selected Reaction Chip',
                role: 'chip',
                bgToken: p.threadAccentBgToken,
                borderToken: p.brandPrimaryToken,
                sizeHint: '48 × 26 dp',
              })}
              style={{
                height: 26,
                padding: '0 8px',
                borderRadius: 999,
                backgroundColor: p.threadAccentBg,
                border: `1px solid ${p.brandPrimary}`,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Heart size={12} color="#E11D48" fill="#E11D48" />
              <SpecText
                id={`${abId}-m07-rx1-c`}
                name="Reaction Count"
                variant="badge"
                color={p.threadAccentText}
                colorToken={p.threadAccentTextToken}
              >
                4
              </SpecText>
            </div>
            <div
              {...inspectAttrs({
                id: `${abId}-m07-rx2`,
                name: 'Neutral Reaction Chip',
                role: 'chip',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: '46 × 26 dp',
              })}
              style={{
                height: 26,
                padding: '0 8px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <ThumbsUp size={12} color={p.textSecondary} />
              <SpecText
                id={`${abId}-m07-rx2-c`}
                name="Reaction Count"
                variant="badge"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                2
              </SpecText>
            </div>
            <div
              {...inspectAttrs({
                id: `${abId}-m07-tray`,
                name: 'Quick Reaction Popover',
                role: 'surface',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'wrapContent × 34 dp',
              })}
              style={{
                height: 34,
                padding: '0 8px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: `1px solid ${p.borderHairline}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Heart size={14} color="#E11D48" fill="#E11D48" />
              <ThumbsUp size={14} color={p.brandPrimary} />
              <Flame size={14} color="#F59E0B" />
              <Sparkles size={14} color="#8B5CF6" />
              <GitBranch size={14} color={p.textSecondary} />
            </div>
          </div>
        </div>
      </StateSlot>
    </ComponentSheet>
  )
}

export function ExtractedCallCardsSheet() {
  const abId = 'ext-call-cards'
  const p = LIGHT_PALETTE
  const dk = DARK_PALETTE

  return (
    <ComponentSheet
      artboardId={abId}
      title="Call History Card · Audio & Video"
      xmlFile="item_call_history_card.xml"
      subtitle="Extracted missed, incoming video, outgoing audio, audio+video, declined & dark cards"
      palette={p}
    >
      <StateSlot code="C01" label="Missed Video Call (2 Attempts)" specNote="#FEF2F2 · #EF4444" palette={p}>
        <CallHistoryCard
          id="c01"
          cardLabel="Extracted Call / Missed Video"
          artboardId={abId}
          palette={p}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          online
          direction="missed"
          medium="video"
          subtitle="Missed"
          qualityTag="2 rings"
          time="9:34 AM"
          attemptCount={2}
        />
      </StateSlot>

      <StateSlot code="C02" label="Incoming Video Call (1080p HD)" specNote="Green #10B981" palette={p}>
        <CallHistoryCard
          id="c02"
          cardLabel="Extracted Call / Incoming Video"
          artboardId={abId}
          palette={p}
          name="Arjun Kapoor"
          initials="AK"
          avatarBg="#0EA5E9"
          avatarToken="Avatar / Sky"
          direction="incoming"
          medium="video"
          subtitle="14m 22s"
          qualityTag="1080p HD"
          time="Yesterday"
        />
      </StateSlot>

      <StateSlot code="C03" label="Outgoing Audio Call (HD Voice)" specNote="Indigo #4F46E5" palette={p}>
        <CallHistoryCard
          id="c03"
          cardLabel="Extracted Call / Outgoing Audio"
          artboardId={abId}
          palette={p}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          online
          direction="outgoing"
          medium="audio"
          subtitle="4m 08s"
          qualityTag="HD Voice"
          time="Yesterday"
        />
      </StateSlot>

      <StateSlot code="C04" label="Upgraded Audio + Video Group Call" specNote="Pill #ECFDF5" palette={p}>
        <CallHistoryCard
          id="c04"
          cardLabel="Extracted Call / Audio + Video Switched"
          artboardId={abId}
          palette={p}
          name="Design Systems"
          initials="DS"
          avatarBg="#6366F1"
          avatarToken="Avatar / Indigo Light"
          direction="incoming"
          medium="switched"
          subtitle="28m 10s"
          qualityTag="4 peers"
          time="Tue"
        />
      </StateSlot>

      <StateSlot code="C05" label="Declined / No Answer Audio Call" specNote="Muted #94A3B8" palette={p}>
        <CallHistoryCard
          id="c05"
          cardLabel="Extracted Call / No Answer"
          artboardId={abId}
          palette={p}
          name="Sora Takahashi"
          initials="ST"
          avatarBg="#EC4899"
          avatarToken="Avatar / Rose"
          direction="declined"
          medium="audio"
          subtitle="No answer"
          time="Sun"
        />
      </StateSlot>

      <div
        {...inspectAttrs({
          id: `${abId}-dark-zone`,
          name: 'Dark Mode Call Cards',
          role: 'surface',
          bgToken: dk.bgCanvasToken,
          sizeHint: 'fillMaxWidth × wrapContent',
        })}
        style={{
          backgroundColor: dk.bgCanvas,
          padding: 12,
          borderRadius: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10.5,
            fontWeight: 700,
            color: '#94A3B8',
            letterSpacing: 0.4,
          }}
        >
          DARK MODE VARIANTS (values-night)
        </span>
        <CallHistoryCard
          id="c06"
          cardLabel="Extracted Dark Call / Missed"
          artboardId={abId}
          palette={dk}
          name="Maya Lin"
          initials="ML"
          avatarBg="#4F46E5"
          avatarToken="Avatar / Indigo"
          direction="missed"
          medium="video"
          subtitle="Missed"
          qualityTag="2 rings"
          time="9:34 AM"
          attemptCount={2}
        />
        <CallHistoryCard
          id="c07"
          cardLabel="Extracted Dark Call / Outgoing Audio"
          artboardId={abId}
          palette={dk}
          name="Noah Patel"
          initials="NP"
          avatarBg="#10B981"
          avatarToken="Avatar / Emerald"
          direction="outgoing"
          medium="audio"
          subtitle="4m 08s"
          qualityTag="HD Voice"
          time="Yesterday"
        />
      </div>
    </ComponentSheet>
  )
}


