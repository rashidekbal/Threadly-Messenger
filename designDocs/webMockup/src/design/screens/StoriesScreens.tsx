import {
  AtSign,
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Flame,
  Heart,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  Mic,
  MoreVertical,
  Palette,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  Share2,
  Sparkles,
  ThumbsUp,
  Trash2,
  Type,
  UserPlus,
  Video,
  Volume2,
  X,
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

function StoryAvatarRing({
  id,
  name,
  initials,
  bgColor,
  unviewed = true,
  size = 48,
  ringBg,
}: {
  id: string
  name: string
  initials: string
  bgColor: string
  unviewed?: boolean
  size?: number
  ringBg: string
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${id}-ring`,
        name: `${name} (${unviewed ? 'Unviewed' : 'Viewed'} Ring)`,
        role: 'avatar',
        bgToken: unviewed ? 'Story / Indigo-Violet Ring' : 'Story / Viewed Gray Ring',
        sizeHint: `${size + 8} × ${size + 8} dp`,
      })}
      style={{
        width: size + 8,
        height: size + 8,
        borderRadius: 999,
        padding: 2.5,
        background: unviewed
          ? 'linear-gradient(135deg, #4F46E5 0%, #8B5CF6 100%)'
          : '#CBD5E1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 999,
          backgroundColor: ringBg,
          padding: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 999,
            backgroundColor: bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: Math.round(size * 0.34),
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          {initials}
        </div>
      </div>
    </div>
  )
}

function StoriesTopTabs({
  artboardId,
  activeTab,
  palette: p,
}: {
  artboardId: string
  activeTab: 'connections' | 'public'
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-subtabs`,
        name: 'Stories Sub-Tab Switcher',
        role: 'row',
        bgToken: p.bgCanvasToken,
        borderToken: p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 42 dp',
      })}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        height: 42,
        backgroundColor: p.bgCanvas,
        borderBottom: `1px solid ${p.borderHairline}`,
        flexShrink: 0,
      }}
    >
      {[
        { key: 'connections' as const, label: 'My Connections' },
        { key: 'public' as const, label: 'Public Stories' },
      ].map((t) => {
        const isAct = activeTab === t.key
        return (
          <div
            key={t.key}
            {...inspectAttrs({
              id: `${artboardId}-tab-${t.key}`,
              name: `${t.label} Tab`,
              role: 'button',
              sizeHint: '50% × 42 dp',
            })}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              borderBottom: isAct ? `2.5px solid ${p.brandPrimary}` : '2.5px solid transparent',
            }}
          >
            {t.key === 'public' && <Compass size={14} color={isAct ? p.brandPrimary : p.textSecondary} />}
            <SpecText
              id={`${artboardId}-tab-lbl-${t.key}`}
              name={t.label}
              variant="labelMedium"
              color={isAct ? p.brandPrimary : p.textSecondary}
              colorToken={isAct ? p.brandPrimaryToken : p.textSecondaryToken}
            >
              {t.label}
            </SpecText>
          </div>
        )
      })}
    </div>
  )
}

export function StoriesFeedScreen() {
  const abId = 'stories-feed'
  const p = LIGHT_PALETTE

  const unviewed = [
    {
      id: 'st1',
      name: 'Maya Lin',
      initials: 'ML',
      bg: '#4F46E5',
      time: '12m ago',
      count: '2 stories',
      kind: 'Photo',
    },
    {
      id: 'st2',
      name: 'Arjun Kapoor',
      initials: 'AK',
      bg: '#0EA5E9',
      time: '38m ago',
      count: '1 story',
      kind: 'Video',
    },
    {
      id: 'st3',
      name: 'Noah Patel',
      initials: 'NP',
      bg: '#10B981',
      time: '1h ago',
      count: '1 story',
      kind: 'Text',
    },
  ]

  const viewed = [
    {
      id: 'st4',
      name: 'Priya Sharma',
      initials: 'PS',
      bg: '#F59E0B',
      time: '3h ago',
      count: '1 story',
      kind: 'Photo',
    },
    {
      id: 'st5',
      name: 'Sora Takahashi',
      initials: 'ST',
      bg: '#EC4899',
      time: '5h ago',
      count: '3 stories',
      kind: 'Photo',
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Stories / Feed (Main Tab)" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top App Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-header`,
          name: 'Stories Top App Bar',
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
          id={`${abId}-title`}
          name="Stories Screen Title"
          variant="brandTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          Stories
        </SpecText>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-search-btn`,
              name: 'Search Stories Button',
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
            <Search size={17} color={p.textSecondary} />
          </div>
          <div
            {...inspectAttrs({
              id: `${abId}-privacy-btn`,
              name: 'Story Privacy Button',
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
            <MoreVertical size={17} color={p.textSecondary} />
          </div>
        </div>
      </div>

      <StoriesTopTabs artboardId={abId} activeTab="connections" palette={p} />

      {/* Stories Scroll Area */}
      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflowY: 'auto',
        }}
      >
        {/* My Story Hero Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-my-story-card`,
            name: 'My Story Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 76 dp',
          })}
          style={{
            padding: '12px 13px',
            borderRadius: 18,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <StoryAvatarRing
              id={`${abId}-my-av`}
              name="My Story Avatar"
              initials="ML"
              bgColor="#4F46E5"
              unviewed={true}
              size={46}
              ringBg={p.surfaceElevated}
            />
            <div
              {...inspectAttrs({
                id: `${abId}-my-add-badge`,
                name: 'Add Story Plus Badge',
                role: 'badge',
                bgToken: p.brandPrimaryToken,
                borderToken: p.surfaceElevatedToken,
                sizeHint: '20 × 20 dp',
              })}
              style={{
                position: 'absolute',
                right: -1,
                bottom: -1,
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

          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${abId}-my-title`}
              name="My Story Title"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              My Story
            </SpecText>
            <SpecText
              id={`${abId}-my-sub`}
              name="My Story Views Meta"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              2 active · 18 views · 2h ago
            </SpecText>
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-my-add-pill`,
              name: 'Add Story Pill Button',
              role: 'button',
              bgToken: p.brandSoftToken,
              colorToken: p.brandPrimaryToken,
              sizeHint: 'wrapContent × 32 dp',
            })}
            style={{
              height: 32,
              paddingLeft: 10,
              paddingRight: 11,
              borderRadius: 999,
              backgroundColor: p.brandSoft,
              color: p.brandPrimary,
              fontSize: 12.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              flexShrink: 0,
            }}
          >
            <Plus size={14} strokeWidth={2.4} />
            <span>Add</span>
          </div>
        </div>

        {/* Recent Unviewed Updates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SpecText
            id={`${abId}-recent-lbl`}
            name="Recent Updates Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ paddingLeft: 4, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            RECENT UPDATES (3)
          </SpecText>

          {unviewed.map((item) => (
            <div
              key={item.id}
              {...inspectAttrs({
                id: `${abId}-row-${item.id}`,
                name: `Unviewed Story Row / ${item.name}`,
                role: 'surface',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × 72 dp',
              })}
              style={{
                padding: '10px 12px',
                borderRadius: 16,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                gap: 11,
              }}
            >
              <StoryAvatarRing
                id={`${abId}-${item.id}`}
                name={item.name}
                initials={item.initials}
                bgColor={item.bg}
                unviewed={true}
                size={44}
                ringBg={p.surfaceElevated}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SpecText
                  id={`${abId}-${item.id}-name`}
                  name="Author Name"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {item.name}
                </SpecText>
                <SpecText
                  id={`${abId}-${item.id}-meta`}
                  name="Story Meta"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  {item.time} · {item.count}
                </SpecText>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  padding: '3px 8px',
                  borderRadius: 999,
                  backgroundColor: p.threadAccentBg,
                  color: p.threadAccentText,
                }}
              >
                {item.kind}
              </span>
            </div>
          ))}
        </div>

        {/* Viewed Updates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SpecText
            id={`${abId}-viewed-lbl`}
            name="Viewed Updates Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ paddingLeft: 4, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            VIEWED UPDATES (2)
          </SpecText>

          {viewed.map((item) => (
            <div
              key={item.id}
              {...inspectAttrs({
                id: `${abId}-row-${item.id}`,
                name: `Viewed Story Row / ${item.name}`,
                role: 'surface',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × 72 dp',
              })}
              style={{
                padding: '10px 12px',
                borderRadius: 16,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                opacity: 0.84,
              }}
            >
              <StoryAvatarRing
                id={`${abId}-${item.id}`}
                name={item.name}
                initials={item.initials}
                bgColor={item.bg}
                unviewed={false}
                size={44}
                ringBg={p.surfaceElevated}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SpecText
                  id={`${abId}-${item.id}-name`}
                  name="Author Name"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {item.name}
                </SpecText>
                <SpecText
                  id={`${abId}-${item.id}-meta`}
                  name="Story Meta"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  {item.time} · {item.count}
                </SpecText>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Story FAB */}
      <div
        {...inspectAttrs({
          id: `${abId}-fab-add-story`,
          name: 'Add Story FAB',
          role: 'button',
          bgToken: p.brandPrimaryToken,
          elevationDp: '6',
          sizeHint: '56 × 56 dp',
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
        <Camera size={22} strokeWidth={2.1} color="#FFFFFF" />
      </div>

      <BottomNavBar
        artboardId={abId}
        palette={p}
        activeTab="stories"
        unreadBadge={4}
        missedCallsBadge={2}
      />
      <GestureNavBar artboardId={abId} palette={p} bgColor={p.navBarBg} bgToken={p.navBarBgToken} />
    </PhoneScreen>
  )
}

export function StoriesAddMediaScreen() {
  const abId = 'stories-add'
  const darkBg = '#090D16'

  const tools = [
    { id: 't-text', icon: <Type size={17} color="#FFFFFF" />, label: 'Text' },
    { id: 't-color', icon: <Palette size={17} color="#FFFFFF" />, label: 'Color' },
    { id: 't-mention', icon: <AtSign size={17} color="#FFFFFF" />, label: 'Tag' },
    { id: 't-audio', icon: <Mic size={17} color="#FFFFFF" />, label: 'Audio' },
    { id: 't-fx', icon: <Sparkles size={17} color="#FFFFFF" />, label: 'Filter' },
  ]

  return (
    <PhoneScreen
      artboardId={abId}
      title="Stories / Add Story (Media Studio)"
      palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: darkBg,
          color: '#F8FAFC',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <StatusBar
          artboardId={abId}
          palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
          translucent
        />

        {/* Top Bar: Close + Audience Privacy Pill + Expiry */}
        <div
          style={{
            height: 48,
            padding: '0 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-close`,
              name: 'Close Story Studio',
              role: 'button',
              bgToken: 'Overlay / White 12%',
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} color="#FFFFFF" />
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-audience-pill`,
              name: 'Story Audience Selector',
              role: 'button',
              bgToken: 'Overlay / White 14%',
              sizeHint: 'wrapContent × 32 dp',
            })}
            style={{
              height: 32,
              padding: '0 11px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.14)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            <Lock size={12} />
            <span>Only Connections</span>
            <ChevronDown size={13} />
          </div>

          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 8px',
              borderRadius: 999,
              backgroundColor: 'rgba(99, 102, 241, 0.25)',
              color: '#C7D2FE',
            }}
          >
            24h
          </span>
        </div>

        {/* Story Canvas + Right Tools Rail */}
        <div
          style={{
            flex: 1,
            padding: '8px 14px',
            display: 'flex',
            position: 'relative',
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-media-canvas`,
              name: 'Story Media Preview Frame',
              role: 'surface',
              bgToken: 'Media / Indigo Frame',
              sizeHint: 'fillMaxWidth × flex 1',
            })}
            style={{
              flex: 1,
              borderRadius: 22,
              background: 'linear-gradient(160deg, #1E1B4B 0%, #312E81 55%, #1E293B 100%)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              padding: 20,
              position: 'relative',
            }}
          >
            <ImageIcon size={44} strokeWidth={1.6} color="#A5B4FC" />

            {/* Draggable Text Sticker */}
            <div
              {...inspectAttrs({
                id: `${abId}-sticker-text`,
                name: 'Story Text Overlay Sticker',
                role: 'badge',
                bgToken: 'Overlay / Frosted Dark (65%)',
                sizeHint: 'wrapContent × wrapContent',
              })}
              style={{
                padding: '9px 14px',
                borderRadius: 12,
                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(255,255,255,0.2)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: '#FFFFFF',
                textAlign: 'center',
              }}
            >
              Shipping Threadly v2.5 today!
            </div>

            {/* Mention Sticker */}
            <div
              {...inspectAttrs({
                id: `${abId}-sticker-mention`,
                name: 'Mention Sticker Pill',
                role: 'chip',
                bgToken: 'Brand / Indigo',
              })}
              style={{
                padding: '5px 11px',
                borderRadius: 999,
                backgroundColor: '#4F46E5',
                fontSize: 12.5,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              @maya.lin
            </div>

            {/* Right Creator Tools Rail */}
            <div
              {...inspectAttrs({
                id: `${abId}-tools-rail`,
                name: 'Story Creator Tools Rail',
                role: 'column',
                bgToken: 'Overlay / Dark Glass (55%)',
                sizeHint: '42 dp × wrapContent',
              })}
              style={{
                position: 'absolute',
                right: 10,
                top: 16,
                padding: '8px 4px',
                borderRadius: 999,
                backgroundColor: 'rgba(15, 23, 42, 0.58)',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {tools.map((t) => (
                <div
                  key={t.id}
                  {...inspectAttrs({
                    id: `${abId}-${t.id}`,
                    name: `Tool / ${t.label}`,
                    role: 'button',
                    sizeHint: '34 × 34 dp',
                  })}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {t.icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Mode Switcher + Caption & Publish */}
        <div
          style={{
            padding: '10px 14px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          {/* Mode Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            {[
              { key: 'photo', label: 'Photo', active: true },
              { key: 'video', label: 'Video', active: false },
              { key: 'text', label: 'Text Story', active: false },
            ].map((m) => (
              <span
                key={m.key}
                {...inspectAttrs({
                  id: `${abId}-mode-${m.key}`,
                  name: `Mode / ${m.label}`,
                  role: 'text',
                  colorToken: m.active ? 'Text / Primary Dark' : 'Text / Secondary Dark',
                })}
                style={{
                  fontSize: 12.5,
                  fontWeight: m.active ? 700 : 500,
                  color: m.active ? '#FFFFFF' : '#94A3B8',
                  borderBottom: m.active ? '2px solid #6366F1' : '2px solid transparent',
                  paddingBottom: 3,
                }}
              >
                {m.label}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-gallery-thumb`,
                name: 'Gallery Picker Thumb',
                role: 'button',
                bgToken: 'Surface / Input Dark',
                sizeHint: '40 × 40 dp',
              })}
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: '#1E293B',
                border: '1.5px solid rgba(255,255,255,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ImageIcon size={17} color="#94A3B8" />
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-caption`,
                name: 'Story Caption Field',
                role: 'input',
                bgToken: 'Surface / Input Dark',
                sizeHint: 'flex 1 × 42 dp',
              })}
              style={{
                flex: 1,
                height: 42,
                borderRadius: 21,
                backgroundColor: '#1E293B',
                padding: '0 14px',
                display: 'flex',
                alignItems: 'center',
                fontSize: 13.5,
                color: '#94A3B8',
              }}
            >
              Add a caption...
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-share-btn`,
                name: 'Share Story CTA',
                role: 'button',
                bgToken: 'Brand / Indigo',
                sizeHint: 'wrapContent × 42 dp',
              })}
              style={{
                height: 42,
                padding: '0 14px',
                borderRadius: 21,
                backgroundColor: '#4F46E5',
                color: '#FFFFFF',
                fontSize: 13.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                flexShrink: 0,
              }}
            >
              <Send size={15} />
              <span>Share</span>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }} bgColor={darkBg} />
    </PhoneScreen>
  )
}

export function StoriesAddTextScreen() {
  const abId = 'stories-text-create'
  const darkBg = '#090D16'
  const swatches = ['#4F46E5', '#0D9488', '#E11D48', '#D97706', '#1E293B']

  return (
    <PhoneScreen
      artboardId={abId}
      title="Stories / Add Text Story"
      palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
    >
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(145deg, #4F46E5 0%, #7C3AED 100%)',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <StatusBar
          artboardId={abId}
          palette={{ ...LIGHT_PALETTE, bgCanvas: 'transparent', textPrimary: '#FFFFFF' }}
          translucent
        />

        {/* Top Bar */}
        <div
          style={{
            height: 48,
            padding: '0 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              backgroundColor: 'rgba(15,23,42,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} color="#FFFFFF" />
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-font-chip`,
              name: 'Font Style Toggle Chip',
              role: 'chip',
              bgToken: 'Overlay / Dark Glass (28%)',
              sizeHint: 'wrapContent × 32 dp',
            })}
            style={{
              height: 32,
              padding: '0 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.28)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Type size={14} />
            <span>Display Bold</span>
          </div>

          <div
            style={{
              height: 32,
              padding: '0 10px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.28)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11.5,
              fontWeight: 600,
            }}
          >
            <Lock size={11.5} />
            <span>Connections</span>
          </div>
        </div>

        {/* Centered Editable Story Typography */}
        <div
          {...inspectAttrs({
            id: `${abId}-text-canvas`,
            name: 'Text Story Content',
            role: 'text',
            colorToken: 'Text / On Brand',
            typeToken: 'Display / Story Quote',
          })}
          style={{
            padding: '0 30px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 26,
            fontWeight: 800,
            lineHeight: '34px',
            letterSpacing: -0.5,
            textAlign: 'center',
            color: '#FFFFFF',
          }}
        >
          Anyone free for a quick design sync before 4 PM?
        </div>

        {/* Bottom Swatches + Mode + Post */}
        <div
          style={{
            padding: '12px 16px 14px',
            backgroundColor: 'rgba(9, 13, 22, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {swatches.map((hex, i) => (
                <div
                  key={hex}
                  {...inspectAttrs({
                    id: `${abId}-swatch-${i}`,
                    name: `Background Swatch ${hex}`,
                    role: 'button',
                    sizeHint: '28 × 28 dp',
                  })}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: hex,
                    border: i === 0 ? '2.5px solid #FFFFFF' : '1.5px solid rgba(255,255,255,0.45)',
                  }}
                />
              ))}
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-post-btn`,
                name: 'Post Text Story CTA',
                role: 'button',
                bgToken: 'Surface / White',
                colorToken: 'Brand / Indigo',
                sizeHint: 'wrapContent × 42 dp',
              })}
              style={{
                height: 42,
                padding: '0 16px',
                borderRadius: 21,
                backgroundColor: '#FFFFFF',
                color: '#4F46E5',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Send size={14} />
              <span>Post Story</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.72)' }}>Photo</span>
            <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.72)' }}>Video</span>
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                color: '#FFFFFF',
                borderBottom: '2px solid #FFFFFF',
                paddingBottom: 2,
              }}
            >
              Text Story
            </span>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={{ ...LIGHT_PALETTE, bgCanvas: '#1E1B4B', textPrimary: '#FFFFFF' }} bgColor="#1E1B4B" />
    </PhoneScreen>
  )
}

export function StoriesViewerScreen() {
  const abId = 'stories-viewer'
  const darkBg = '#090D16'

  return (
    <PhoneScreen
      artboardId={abId}
      title="Stories / Story Viewer & Reply"
      palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: darkBg,
          color: '#F8FAFC',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: 14,
          paddingBottom: 12,
        }}
      >
        {/* Segmented Progress Bars */}
        <div style={{ padding: '0 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-progress-bars`,
              name: 'Story Progress Segments',
              role: 'row',
              sizeHint: 'fillMaxWidth × 3 dp',
            })}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}
          >
            <div style={{ height: 3, borderRadius: 999, backgroundColor: '#FFFFFF' }} />
            <div
              style={{
                height: 3,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.28)',
                overflow: 'hidden',
              }}
            >
              <div style={{ width: '62%', height: 3, backgroundColor: '#FFFFFF' }} />
            </div>
            <div style={{ height: 3, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.28)' }} />
          </div>

          {/* Author Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AvatarCircle
                id={`${abId}-av`}
                name="Maya"
                initials="ML"
                bgColor="#4F46E5"
                size={36}
                palette={LIGHT_PALETTE}
              />
              <div>
                <SpecText
                  id={`${abId}-author`}
                  name="Story Author Name"
                  variant="titleMedium"
                  color="#FFFFFF"
                  colorToken="Text / Primary Dark"
                  style={{ fontSize: 14 }}
                >
                  Maya Lin
                </SpecText>
                <SpecText
                  id={`${abId}-time`}
                  name="Story Timestamp"
                  variant="caption"
                  color="#94A3B8"
                  colorToken="Text / Secondary Dark"
                >
                  12m ago · 2 of 3
                </SpecText>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Pause size={17} color="#E2E8F0" />
              <Volume2 size={17} color="#E2E8F0" />
              <X size={19} color="#E2E8F0" />
            </div>
          </div>
        </div>

        {/* Center Story Frame */}
        <div
          {...inspectAttrs({
            id: `${abId}-story-frame`,
            name: 'Story Playback Media Frame',
            role: 'surface',
            bgToken: 'Media / Indigo Frame',
            sizeHint: 'fillMaxWidth × 540 dp',
          })}
          style={{
            margin: '10px 12px',
            flex: 1,
            borderRadius: 20,
            background: 'linear-gradient(155deg, #1E1B4B 0%, #312E81 60%, #0F172A 100%)',
            border: '1px solid rgba(255,255,255,0.10)',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <Video size={44} strokeWidth={1.6} color="#A5B4FC" />
            <SpecText
              id={`${abId}-media-label`}
              name="Story Video Label"
              variant="titleMedium"
              color="#E0E7FF"
              colorToken="Text / Primary Dark"
            >
              0:08 Story Clip
            </SpecText>
          </div>
          <div
            {...inspectAttrs({
              id: `${abId}-caption-overlay`,
              name: 'Story Caption Overlay',
              role: 'surface',
              bgToken: 'Overlay / Dark Scrim (55%)',
            })}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 12,
              backgroundColor: 'rgba(9, 13, 22, 0.58)',
              fontSize: 13.5,
              lineHeight: '19px',
              color: '#F8FAFC',
              textAlign: 'center',
            }}
          >
            New texture wallpapers are ready for Android QA.
          </div>
        </div>

        {/* Bottom Reply & Quick Reactions */}
        <div
          style={{
            padding: '4px 14px 0',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-reply-input`,
              name: 'Reply to Story Field',
              role: 'input',
              bgToken: 'Overlay / White 12%',
              sizeHint: 'flex 1 × 42 dp',
            })}
            style={{
              flex: 1,
              height: 42,
              borderRadius: 21,
              backgroundColor: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.14)',
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 13.5,
              color: '#CBD5E1',
            }}
          >
            Reply to Maya...
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-rx-heart`,
              name: 'Heart Story Reaction',
              role: 'button',
              bgToken: 'Overlay / White 12%',
              sizeHint: '38 × 38 dp',
            })}
            style={{
              width: 38,
              height: 38,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Heart size={17} color="#FB7185" fill="#FB7185" />
          </div>

          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Flame size={17} color="#FBBF24" />
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={{ ...LIGHT_PALETTE, bgCanvas: darkBg, textPrimary: '#F8FAFC' }} bgColor={darkBg} />
    </PhoneScreen>
  )
}

export function StoriesViewersSheetScreen() {
  const abId = 'stories-viewers'
  const p = LIGHT_PALETTE

  const viewers = [
    { id: 'v1', name: 'Arjun Kapoor', initials: 'AK', bg: '#0EA5E9', time: '8m ago', reacted: true },
    { id: 'v2', name: 'Noah Patel', initials: 'NP', bg: '#10B981', time: '19m ago', reacted: false },
    { id: 'v3', name: 'Priya Sharma', initials: 'PS', bg: '#F59E0B', time: '42m ago', reacted: false },
    { id: 'v4', name: 'Sora Takahashi', initials: 'ST', bg: '#EC4899', time: '1h ago', reacted: true },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Stories / My Story Viewers" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 54,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Eye size={18} color={p.brandPrimary} />
          <SpecText
            id={`${abId}-title`}
            name="Viewers Sheet Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            My Story · 18 Views
          </SpecText>
        </div>
        <Trash2 size={18} color={p.statusDanger} />
      </div>

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Active Stories Carousel Strip */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { id: 's1', label: 'Story 1', views: '18 views', active: true },
            { id: 's2', label: 'Story 2', views: '11 views', active: false },
          ].map((st) => (
            <div
              key={st.id}
              {...inspectAttrs({
                id: `${abId}-thumb-${st.id}`,
                name: `Active ${st.label} Thumb`,
                role: 'surface',
                bgToken: 'Media / Indigo Frame',
                borderToken: st.active ? p.brandPrimaryToken : p.borderHairlineToken,
                sizeHint: '94 × 118 dp',
              })}
              style={{
                width: 94,
                height: 118,
                borderRadius: 14,
                background: 'linear-gradient(145deg, #312E81 0%, #4F46E5 100%)',
                border: st.active ? `2.5px solid ${p.brandPrimary}` : '1px solid transparent',
                padding: 8,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                color: '#FFFFFF',
              }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 700 }}>{st.label}</span>
              <span style={{ fontSize: 10.5, opacity: 0.85 }}>{st.views}</span>
            </div>
          ))}

          <div
            {...inspectAttrs({
              id: `${abId}-add-another`,
              name: 'Add Another Story Tile',
              role: 'button',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: '94 × 118 dp',
            })}
            style={{
              width: 94,
              height: 118,
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1.5px dashed ${p.brandPrimary}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              color: p.brandPrimary,
            }}
          >
            <Plus size={20} />
            <span style={{ fontSize: 11, fontWeight: 600 }}>Add New</span>
          </div>
        </div>

        <SpecText
          id={`${abId}-viewers-lbl`}
          name="Viewers Section Label"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
        >
          VIEWED BY (18)
        </SpecText>

        {/* Viewers Card */}
        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {viewers.map((v, idx) => (
            <div
              key={v.id}
              {...inspectAttrs({
                id: `${abId}-viewer-${v.id}`,
                name: `Viewer Row / ${v.name}`,
                role: 'row',
                sizeHint: 'fillMaxWidth × 62 dp',
              })}
              style={{
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : 'none',
              }}
            >
              <AvatarCircle
                id={`${abId}-${v.id}-av`}
                name={v.name}
                initials={v.initials}
                bgColor={v.bg}
                size={40}
                palette={p}
              />
              <div style={{ flex: 1 }}>
                <SpecText
                  id={`${abId}-${v.id}-name`}
                  name="Viewer Name"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                  style={{ fontSize: 14 }}
                >
                  {v.name}
                </SpecText>
                <SpecText
                  id={`${abId}-${v.id}-time`}
                  name="Viewed Time"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  {v.time}
                </SpecText>
              </div>
              {v.reacted && <ThumbsUp size={15} color={p.brandPrimary} />}
            </div>
          ))}
        </div>

        {/* Bottom Privacy Summary */}
        <div
          {...inspectAttrs({
            id: `${abId}-privacy-bar`,
            name: 'Story Privacy Footer Card',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × 46 dp',
          })}
          style={{
            marginTop: 'auto',
            padding: '10px 12px',
            borderRadius: 12,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Lock size={14} color={p.threadAccentText} />
            <SpecText
              id={`${abId}-priv-txt`}
              name="Visible Audience Copy"
              variant="caption"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
              style={{ fontWeight: 600 }}
            >
              Visible to: Only my connections
            </SpecText>
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: p.brandPrimary }}>Change</span>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

// ---------------------------------------------------------------------------
// Public Stories Tab (Vertical Reels Feed inside Stories Tab - Light & Dark)
// ---------------------------------------------------------------------------
function StoriesPublicFeedBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const pills = [
    { id: 'all', label: 'For You', active: true },
    { id: '2nd', label: '2nd / 3rd', active: false },
    { id: 'tech', label: 'Audio & UI', active: false },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Stories / Public Reels Tab (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div style={{ height: 52, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <SpecText id={`${artboardId}-title`} name="Stories Screen Title" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Stories
        </SpecText>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Search size={16} color={p.textSecondary} />
          </div>
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MoreVertical size={16} color={p.textSecondary} />
          </div>
        </div>
      </div>

      <StoriesTopTabs artboardId={artboardId} activeTab="public" palette={p} />

      {/* Vertical Full-Bleed Reel Feed Stage */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-reel-stage`,
          name: 'Vertical Public Story Reel Stage',
          role: 'surface',
          bgToken: 'Reel / Immersive Video Canvas',
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: isDark
            ? 'linear-gradient(160deg, #134E4A 0%, #1E1B4B 52%, #090D16 100%)'
            : 'linear-gradient(160deg, #0D9488 0%, #4F46E5 55%, #1E1B4B 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Floating Filter Pills + Sound Toggle */}
        <div style={{ padding: '10px 14px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {pills.map((pl) => (
              <div
                key={pl.id}
                style={{
                  height: 28,
                  padding: '0 10px',
                  borderRadius: 999,
                  backgroundColor: pl.active ? '#FFFFFF' : 'rgba(15, 23, 42, 0.45)',
                  border: pl.active ? 'none' : '1px solid rgba(255,255,255,0.20)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <SpecText id={`${artboardId}-pl-${pl.id}`} name={pl.label} variant="badge" color={pl.active ? '#0F172A' : '#F8FAFC'}>
                  {pl.label}
                </SpecText>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ padding: '4px 8px', borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.50)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Play size={10} color="#FFFFFF" fill="#FFFFFF" />
              <SpecText id={`${artboardId}-reel-idx`} name="Reel Counter" variant="badge" color="#FFFFFF">
                Reel 1/12
              </SpecText>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Volume2 size={14} color="#FFFFFF" />
            </div>
          </div>
        </div>

        {/* Bottom Reel Creator Overlay + Right Vertical Action Rail */}
        <div style={{ padding: '0 14px 12px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
          {/* Creator + Connect CTA + Caption */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AvatarCircle id={`${artboardId}-creator-av`} name="Kiran Rao" initials="KR" bgColor="#7C3AED" size={38} palette={DARK_PALETTE} />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <SpecText id={`${artboardId}-creator-name`} name="Creator Name" variant="titleMedium" color="#FFFFFF">
                    Kiran Rao
                  </SpecText>
                  <div style={{ padding: '1px 6px', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.22)' }}>
                    <SpecText id={`${artboardId}-creator-deg`} name="Degree Badge" variant="badge" color="#E0E7FF">
                      2nd
                    </SpecText>
                  </div>
                </div>
                <SpecText id={`${artboardId}-creator-sub`} name="Handle & Mutuals" variant="badge" color="#CBD5E1">
                  @kiran.rao • 2 mutuals
                </SpecText>
              </div>
              <div
                {...inspectAttrs({ id: `${artboardId}-connect-btn`, name: 'Direct Connect Reel Button', role: 'button', bgToken: p.brandPrimaryToken, sizeHint: 'wrapContent × 28 dp' })}
                style={{
                  height: 28,
                  padding: '0 10px',
                  borderRadius: 999,
                  backgroundColor: p.brandPrimary,
                  border: '1px solid rgba(255,255,255,0.32)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  flexShrink: 0,
                }}
              >
                <UserPlus size={12} color="#FFFFFF" />
                <SpecText id={`${artboardId}-connect-lbl`} name="Connect Label" variant="badge" color="#FFFFFF">
                  Connect
                </SpecText>
              </div>
            </div>

            <SpecText id={`${artboardId}-caption`} name="Reel Story Caption" variant="bodyPreview" color="#FFFFFF" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.45)' }}>
              Testing low-latency Opus 48 kHz studio mic preset on Android. Thoughts?
            </SpecText>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, opacity: 0.8 }}>
              <ChevronUp size={13} color="#FFFFFF" />
              <SpecText id={`${artboardId}-swipe-up`} name="Swipe Up Hint" variant="badge" color="#E2E8F0">
                Swipe up for next public story
              </SpecText>
            </div>
          </div>

          {/* Right Vertical Reels Rail */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            {[
              { id: 'like', icon: <Heart size={20} color="#F43F5E" fill="#F43F5E" />, label: '2.8K' },
              { id: 'rep', icon: <MessageCircle size={20} color="#FFFFFF" />, label: 'Reply' },
              { id: 'add', icon: <UserPlus size={19} color="#A5B4FC" />, label: 'Add' },
              { id: 'shr', icon: <Share2 size={19} color="#FFFFFF" />, label: 'Share' },
            ].map((act) => (
              <div key={act.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <div style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.48)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {act.icon}
                </div>
                <SpecText id={`${artboardId}-rl-${act.id}`} name={act.label} variant="badge" color="#FFFFFF">
                  {act.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Direct Reply Composer Bar above BottomNavBar */}
      <div
        style={{
          padding: '8px 12px',
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div style={{ flex: 1, height: 38, borderRadius: 19, backgroundColor: p.surfaceSecondary, padding: '0 14px', display: 'flex', alignItems: 'center' }}>
          <SpecText id={`${artboardId}-reply-ph`} name="Reply Placeholder" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Reply to @kiran.rao...
          </SpecText>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Send size={16} color="#FFFFFF" />
        </div>
      </div>

      <BottomNavBar artboardId={artboardId} activeTab="stories" palette={p} />
      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function StoriesPublicFeedLightScreen() {
  return <StoriesPublicFeedBase artboardId="stories-public-light" palette={LIGHT_PALETTE} />
}
export function StoriesPublicFeedDarkScreen() {
  return <StoriesPublicFeedBase artboardId="stories-public-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// Reel-Like Public Story Viewer (Direct Connect + Direct Reply - Light & Dark Chrome)
// ---------------------------------------------------------------------------
function StoriesPublicReelViewerBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen artboardId={artboardId} title={`Stories / Public Reel Viewer (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <div
        style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: isDark
            ? 'linear-gradient(165deg, #1E1B4B 0%, #312E81 42%, #090D16 100%)'
            : 'linear-gradient(165deg, #4F46E5 0%, #6366F1 45%, #312E81 100%)',
          overflow: 'hidden',
        }}
      >
        <StatusBar artboardId={artboardId} palette={DARK_PALETTE} translucent />

        {/* Top Segmented Reel Progress + Public Badge */}
        <div style={{ padding: '6px 14px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <div style={{ flex: 1, height: 3, borderRadius: 999, backgroundColor: '#FFFFFF' }} />
            <div style={{ flex: 1, height: 3, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.32)' }}>
              <div style={{ width: '58%', height: '100%', borderRadius: 999, backgroundColor: '#FFFFFF' }} />
            </div>
            <div style={{ flex: 1, height: 3, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.32)' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ padding: '4px 10px', borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.45)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Compass size={12} color="#A5B4FC" />
              <SpecText id={`${artboardId}-pub-badge`} name="Public Reel Badge" variant="badge" color="#FFFFFF">
                Public Story Reel • 2nd Degree
              </SpecText>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Volume2 size={15} color="#FFFFFF" />
              </div>
              <div style={{ width: 32, height: 32, borderRadius: 999, backgroundColor: 'rgba(15, 23, 42, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={16} color="#FFFFFF" />
              </div>
            </div>
          </div>
        </div>

        {/* Center Visual Stage + Swipe Up Hint */}
        <div style={{ flex: 1, padding: '16px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          {/* Bottom-Left Creator Info + Inline Connect CTA + Caption */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AvatarCircle id={`${artboardId}-creator-av`} name="Sana Tariq" initials="ST" bgColor="#0284C7" size={42} palette={DARK_PALETTE} />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <SpecText id={`${artboardId}-creator-name`} name="Creator Display Name" variant="titleMedium" color="#FFFFFF">
                    Sana Tariq
                  </SpecText>
                  <div style={{ padding: '1px 7px', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.20)' }}>
                    <SpecText id={`${artboardId}-creator-deg`} name="Degree Badge" variant="badge" color="#E0E7FF">
                      2nd
                    </SpecText>
                  </div>
                </div>
                <SpecText id={`${artboardId}-creator-meta`} name="Creator Handle & Mutuals" variant="badge" color="#CBD5E1">
                  @sana.t • 3 mutuals (Maya, Arjun)
                </SpecText>
              </div>
            </div>

            {/* Direct Connect Pill Button inside Reel Overlay */}
            <div style={{ display: 'flex', gap: 8 }}>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-connect-cta`,
                  name: 'Direct Connect Button',
                  role: 'button',
                  bgToken: 'Brand / Indigo Primary',
                  sizeHint: 'wrapContent × 34 dp',
                })}
                style={{
                  height: 34,
                  padding: '0 14px',
                  borderRadius: 999,
                  backgroundColor: '#4F46E5',
                  border: '1px solid rgba(255,255,255,0.30)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <UserPlus size={14} color="#FFFFFF" />
                <SpecText id={`${artboardId}-connect-txt`} name="Connect CTA Text" variant="labelMedium" color="#FFFFFF">
                  Connect
                </SpecText>
              </div>
              <div style={{ height: 34, padding: '0 12px', borderRadius: 999, backgroundColor: 'rgba(15,23,42,0.48)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Mic size={13} color="#A5B4FC" />
                <SpecText id={`${artboardId}-aud-track`} name="Audio Track Label" variant="badge" color="#E2E8F0">
                  Original Audio • 0:24
                </SpecText>
              </div>
            </div>

            <SpecText id={`${artboardId}-caption`} name="Reel Story Caption" variant="bodyMessage" color="#FFFFFF" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.45)' }}>
              Designing smooth call visualizers & custom dark audio themes in Jetpack Compose. Feedback welcome!
            </SpecText>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, opacity: 0.78 }}>
              <ChevronUp size={14} color="#FFFFFF" />
              <SpecText id={`${artboardId}-swipe-hint`} name="Swipe Up Next Reel Hint" variant="badge" color="#E2E8F0">
                Swipe up for next public story
              </SpecText>
            </div>
          </div>

          {/* Right Vertical Reel Action Rail */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-action-rail`,
              name: 'Vertical Reel Action Rail',
              role: 'column',
              sizeHint: '48 dp × wrapContent',
            })}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              paddingBottom: 4,
              flexShrink: 0,
            }}
          >
            {[
              { id: 'like', icon: <Heart size={22} color="#F43F5E" fill="#F43F5E" />, label: '1.4K' },
              { id: 'reply', icon: <MessageCircle size={22} color="#FFFFFF" />, label: 'Reply' },
              { id: 'conn', icon: <UserPlus size={21} color="#A5B4FC" />, label: 'Add' },
              { id: 'share', icon: <Share2 size={21} color="#FFFFFF" />, label: 'Share' },
              { id: 'more', icon: <MoreVertical size={20} color="#FFFFFF" />, label: 'More' },
            ].map((act) => (
              <div key={act.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <div
                  {...inspectAttrs({
                    id: `${artboardId}-rail-${act.id}`,
                    name: `Reel ${act.label} Button`,
                    role: 'button',
                    bgToken: 'Reel / Scrim Circle (42%)',
                    sizeHint: '42 × 42 dp',
                  })}
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 999,
                    backgroundColor: 'rgba(15, 23, 42, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {act.icon}
                </div>
                <SpecText id={`${artboardId}-rail-l-${act.id}`} name="Rail Counter" variant="badge" color="#F8FAFC">
                  {act.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Direct Story Reply Composer */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-reply-dock`,
            name: 'Direct Story Reply Bar',
            role: 'row',
            bgToken: isDark ? 'Reel / Composer Dark (88%)' : 'Nav / Translucent Light (94%)',
            sizeHint: 'fillMaxWidth × 62 dp',
          })}
          style={{
            padding: '10px 14px',
            backgroundColor: isDark ? 'rgba(11, 15, 25, 0.88)' : 'rgba(255, 255, 255, 0.94)',
            borderTop: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 42,
              borderRadius: 21,
              backgroundColor: isDark ? 'rgba(248,250,252,0.10)' : p.surfaceSecondary,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <SpecText id={`${artboardId}-reply-ph`} name="Reply Input Placeholder" variant="bodyMessage" color={isDark ? '#CBD5E1' : p.textSecondary}>
              Reply to @sana.t...
            </SpecText>
            <Flame size={16} color="#F59E0B" />
          </div>
          <div
            {...inspectAttrs({
              id: `${artboardId}-reply-send`,
              name: 'Send Story Reply Button',
              role: 'button',
              bgToken: p.brandPrimaryToken,
              sizeHint: '42 × 42 dp',
            })}
            style={{
              width: 42,
              height: 42,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Send size={17} color="#FFFFFF" />
          </div>
        </div>

        <GestureNavBar artboardId={artboardId} palette={p} bgColor={isDark ? '#0B0F19' : '#FFFFFF'} />
      </div>
    </PhoneScreen>
  )
}

export function StoriesPublicReelViewerDarkScreen() {
  return <StoriesPublicReelViewerBase artboardId="stories-reel-dark" palette={DARK_PALETTE} />
}
export function StoriesPublicReelViewerLightScreen() {
  return <StoriesPublicReelViewerBase artboardId="stories-reel-light" palette={LIGHT_PALETTE} />
}
