import React from 'react'
import {
  ArrowLeft,
  AtSign,
  Camera,
  CircleDot,
  Compass,
  Lock,
  MessageCircle,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  PhoneCall,
  Plus,
  Search,
  Sparkles,
  SquarePen,
  Users,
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
import { LIGHT_PALETTE } from '../tokens'
import { ChatsEmptyStateScreen } from './ChatsScreens'

const p = LIGHT_PALETTE

function EmptyHeroBlock({
  abId,
  icon,
  title,
  subtitle,
  primaryCta,
  primaryIcon,
  secondaryCta,
}: {
  abId: string
  icon: React.ReactNode
  title: string
  subtitle: string
  primaryCta: string
  primaryIcon: React.ReactNode
  secondaryCta?: string
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${abId}-empty-hero`,
        name: 'Empty State Body Container',
        role: 'column',
        sizeHint: 'fillMaxWidth × flex 1',
      })}
      style={{
        flex: 1,
        paddingLeft: 32,
        paddingRight: 32,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 14,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${abId}-empty-badge`,
          name: 'Empty State Vector Circle',
          role: 'surface',
          bgToken: p.brandSoftToken,
          sizeHint: '88 × 88 dp',
        })}
        style={{
          width: 88,
          height: 88,
          borderRadius: 28,
          backgroundColor: p.brandSoft,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 4,
        }}
      >
        {icon}
      </div>

      <SpecText
        id={`${abId}-empty-title`}
        name="Empty State Title"
        variant="screenTitle"
        color={p.textPrimary}
        colorToken={p.textPrimaryToken}
        style={{ textAlign: 'center' }}
      >
        {title}
      </SpecText>

      <SpecText
        id={`${abId}-empty-sub`}
        name="Empty State Subtitle"
        variant="bodyPreview"
        color={p.textSecondary}
        colorToken={p.textSecondaryToken}
        style={{ textAlign: 'center', lineHeight: '20px' }}
      >
        {subtitle}
      </SpecText>

      <div
        {...inspectAttrs({
          id: `${abId}-empty-cta`,
          name: 'Empty Primary CTA',
          role: 'button',
          bgToken: p.brandPrimaryToken,
          colorToken: p.brandOnPrimaryToken,
          elevationDp: '4',
          sizeHint: '224 × 48 dp',
        })}
        style={{
          marginTop: 6,
          minWidth: 224,
          height: 48,
          paddingLeft: 18,
          paddingRight: 18,
          borderRadius: 14,
          backgroundColor: p.brandPrimary,
          color: '#FFFFFF',
          fontSize: 14.5,
          fontWeight: 600,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          boxShadow: '0 8px 20px rgba(79, 70, 229, 0.24)',
        }}
      >
        {primaryIcon}
        <span>{primaryCta}</span>
      </div>

      {secondaryCta && (
        <div
          {...inspectAttrs({
            id: `${abId}-empty-sec-cta`,
            name: 'Empty Secondary Action',
            role: 'button',
            bgToken: p.surfaceSecondaryToken,
            sizeHint: '224 × 42 dp',
          })}
          style={{
            minWidth: 224,
            height: 42,
            paddingLeft: 16,
            paddingRight: 16,
            borderRadius: 12,
            backgroundColor: p.surfaceSecondary,
            color: p.textPrimary,
            fontSize: 13.5,
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Compass size={15} color={p.brandPrimary} />
          <span>{secondaryCta}</span>
        </div>
      )}
    </div>
  )
}

export function HomeEmptyStateScreen() {
  return <ChatsEmptyStateScreen />
}

export function MessagesEmptyChatScreen() {
  const abId = 'empty-messages-chat'
  const icebreakers = ['Hey Maya!', 'Got a minute to sync?', 'Shared a file']

  return (
    <PhoneScreen artboardId={abId} title="Empty / Messages (New Chat)" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top Thread Bar */}
      <div
        style={{
          height: 58,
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
          <AvatarCircle
            id={`${abId}-av`}
            name="Maya Lin"
            initials="ML"
            bgColor="#4F46E5"
            size={38}
            online
            palette={p}
          />
          <div>
            <SpecText
              id={`${abId}-peer`}
              name="Peer Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${abId}-handle`}
              name="Peer User ID"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              @maya.lin · 1st connection
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Phone size={18} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Empty Messages Body */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* E2EE Notice */}
        <div
          {...inspectAttrs({
            id: `${abId}-e2ee-pill`,
            name: 'Encryption Notice Pill',
            role: 'badge',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
          })}
          style={{
            padding: '6px 12px',
            borderRadius: 999,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11.5,
            color: p.textSecondary,
          }}
        >
          <Lock size={12} color={p.brandPrimary} />
          <span>End-to-end encrypted direct thread</span>
        </div>

        {/* Center Prompt */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 12,
            padding: '0 16px',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MessageCircle size={32} strokeWidth={1.8} color={p.brandPrimary} />
          </div>
          <SpecText
            id={`${abId}-title`}
            name="Empty Chat Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Say hello to Maya Lin
          </SpecText>
          <SpecText
            id={`${abId}-sub`}
            name="Empty Chat Description"
            variant="bodyPreview"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ lineHeight: '20px' }}
          >
            No messages yet. Start the conversation with a text, voice note, or view-once photo.
          </SpecText>

          {/* Icebreaker Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 7, marginTop: 4 }}>
            {icebreakers.map((txt, i) => (
              <div
                key={txt}
                {...inspectAttrs({
                  id: `${abId}-ice-${i}`,
                  name: `Icebreaker / ${txt}`,
                  role: 'chip',
                  bgToken: p.threadAccentBgToken,
                  colorToken: p.threadAccentTextToken,
                })}
                style={{
                  height: 30,
                  padding: '0 11px',
                  borderRadius: 999,
                  backgroundColor: p.threadAccentBg,
                  color: p.threadAccentText,
                  fontSize: 12,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Sparkles size={11} />
                <span>{txt}</span>
              </div>
            ))}
          </div>
        </div>

        <div />
      </div>

      {/* Idle Composer */}
      <div
        style={{
          padding: '10px 14px',
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Paperclip size={17} color={p.textSecondary} />
        </div>
        <div
          style={{
            flex: 1,
            height: 40,
            borderRadius: 20,
            backgroundColor: p.surfaceSecondary,
            padding: '0 14px',
            display: 'flex',
            alignItems: 'center',
            fontSize: 14,
            color: p.textTertiary,
          }}
        >
          Message Maya...
        </div>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Mic size={17} color={p.textSecondary} />
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function CallsEmptyStateScreen() {
  const abId = 'empty-calls'

  return (
    <PhoneScreen artboardId={abId} title="Empty / Call History" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 56,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <SpecText
          id={`${abId}-title`}
          name="Calls Title"
          variant="brandTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          Calls
        </SpecText>
        <div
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
          <PhoneCall size={17} color={p.textSecondary} />
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, display: 'flex' }}>
        <EmptyHeroBlock
          abId={abId}
          icon={
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Phone size={28} strokeWidth={1.9} color={p.brandPrimary} />
              <Video size={28} strokeWidth={1.9} color={p.brandPrimary} />
            </div>
          }
          title="No call history yet"
          subtitle="Start encrypted HD audio or 1080p video calls with your connections."
          primaryCta="Start Audio or Video Call"
          primaryIcon={<PhoneCall size={16} color="#FFFFFF" />}
        />
      </div>

      <BottomNavBar
        artboardId={abId}
        palette={p}
        activeTab="calls"
        unreadBadge={0}
        missedCallsBadge={0}
        hasNewStories={false}
      />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export function PeopleEmptyStateScreen() {
  const abId = 'empty-people'

  return (
    <PhoneScreen artboardId={abId} title="Empty / People (Connections)" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 56,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <SpecText
          id={`${abId}-title`}
          name="People Title"
          variant="brandTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          People
        </SpecText>
        <div style={{ display: 'flex', gap: 8 }}>
          <div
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
            <Search size={17} color={p.textSecondary} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, display: 'flex' }}>
        <EmptyHeroBlock
          abId={abId}
          icon={<Users size={38} strokeWidth={1.8} color={p.brandPrimary} />}
          title="No connections yet"
          subtitle="Add people using their @User ID or discover 2nd & 3rd degree connections in your network."
          primaryCta="Add by @User ID"
          primaryIcon={<AtSign size={16} color="#FFFFFF" />}
          secondaryCta="Discover 2nd & 3rd Network"
        />
      </div>

      <BottomNavBar
        artboardId={abId}
        palette={p}
        activeTab="contacts"
        unreadBadge={0}
        missedCallsBadge={0}
        hasNewStories={false}
      />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export function StoriesEmptyStateScreen() {
  const abId = 'empty-stories'

  return (
    <PhoneScreen artboardId={abId} title="Empty / Stories" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 56,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <SpecText
          id={`${abId}-title`}
          name="Stories Title"
          variant="brandTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          Stories
        </SpecText>
        <div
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
          <Camera size={17} color={p.brandPrimary} />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 14,
        }}
      >
        {/* My Story Placeholder Row */}
        <div
          style={{
            margin: '0 14px',
            padding: '12px 13px',
            borderRadius: 18,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ position: 'relative' }}>
            <AvatarCircle
              id={`${abId}-my-av`}
              name="My Story Avatar"
              initials="ML"
              bgColor="#4F46E5"
              size={46}
              palette={p}
            />
            <div
              style={{
                position: 'absolute',
                right: -2,
                bottom: -2,
                width: 20,
                height: 20,
                borderRadius: 999,
                backgroundColor: p.brandPrimary,
                border: `2px solid ${p.surfaceElevated}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Plus size={11} strokeWidth={3} color="#FFFFFF" />
            </div>
          </div>
          <div>
            <SpecText
              id={`${abId}-my-t`}
              name="My Story Title"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              My Story
            </SpecText>
            <SpecText
              id={`${abId}-my-s`}
              name="My Story Prompt"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              Tap to add a 24h photo, video or text update
            </SpecText>
          </div>
        </div>

        <EmptyHeroBlock
          abId={abId}
          icon={<CircleDot size={38} strokeWidth={1.8} color={p.brandPrimary} />}
          title="No story updates yet"
          subtitle="Stories from your connections disappear after 24 hours. Share the first update."
          primaryCta="Add Your First Story"
          primaryIcon={<Camera size={16} color="#FFFFFF" />}
        />
      </div>

      <BottomNavBar
        artboardId={abId}
        palette={p}
        activeTab="stories"
        unreadBadge={0}
        missedCallsBadge={0}
        hasNewStories={false}
      />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export { SquarePen }
