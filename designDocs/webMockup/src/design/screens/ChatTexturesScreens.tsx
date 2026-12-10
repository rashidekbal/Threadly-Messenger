import {
  ArrowLeft,
  Check,
  MoreVertical,
  Paperclip,
  Phone,
  Send,
  SlidersHorizontal,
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
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

export interface ChatTextureSpec {
  id: string
  name: string
  baseHex: string
  baseToken: string
  patternNote: string
  patternCss: string
  patternSize: string
  palette: ThreadlyPalette
}

const svgUri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

export const CHAT_TEXTURES: ChatTextureSpec[] = [
  {
    id: 'soft-dots',
    name: 'Soft Dots Grid',
    baseHex: '#F4F6FB',
    baseToken: 'Texture / Soft Dots Base',
    patternNote: 'Indigo 7% dot + cross matrix (24dp tile)',
    patternCss: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="4" cy="4" r="1.2" fill="#4F46E5" fill-opacity="0.10"/><circle cx="16" cy="16" r="1.2" fill="#4F46E5" fill-opacity="0.10"/><path d="M16 3v2M15 4h2" stroke="#4F46E5" stroke-opacity="0.08" stroke-width="1"/></svg>`,
    ),
    patternSize: '24px 24px',
    palette: LIGHT_PALETTE,
  },
  {
    id: 'thread-weave',
    name: 'Threadly Weave',
    baseHex: '#F8F7F4',
    baseToken: 'Texture / Warm Weave Base',
    patternNote: 'Warm linen diagonal thread hatch (20dp tile)',
    patternCss: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><path d="M0 20L20 0M-5 5L5 -5M15 25L25 15" stroke="#6366F1" stroke-opacity="0.065" stroke-width="1"/><path d="M0 0L20 20" stroke="#94A3B8" stroke-opacity="0.06" stroke-width="0.8"/></svg>`,
    ),
    patternSize: '20px 20px',
    palette: LIGHT_PALETTE,
  },
  {
    id: 'contour-waves',
    name: 'Contour Waves',
    baseHex: '#F0F6F5',
    baseToken: 'Texture / Sage Contour Base',
    patternNote: 'Organic topographic waves (48dp tile)',
    patternCss: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M0 14C12 8 24 20 48 14" stroke="#0D9488" stroke-opacity="0.09" stroke-width="1.2"/><path d="M0 32C16 26 32 38 48 32" stroke="#0D9488" stroke-opacity="0.09" stroke-width="1.2"/><circle cx="24" cy="24" r="6" stroke="#0D9488" stroke-opacity="0.06" stroke-width="1"/></svg>`,
    ),
    patternSize: '48px 48px',
    palette: LIGHT_PALETTE,
  },
  {
    id: 'dark-mesh',
    name: 'Dark Constellation',
    baseHex: '#0B0F19',
    baseToken: 'Texture / Dark Mesh Base',
    patternNote: 'Midnight geometric diamond + star nodes (32dp tile)',
    patternCss: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 0L32 16L16 32L0 16Z" stroke="#818CF8" stroke-opacity="0.08" stroke-width="0.9"/><circle cx="16" cy="16" r="1.1" fill="#A5B4FC" fill-opacity="0.16"/><circle cx="0" cy="0" r="1" fill="#A5B4FC" fill-opacity="0.12"/></svg>`,
    ),
    patternSize: '32px 32px',
    palette: DARK_PALETTE,
  },
]

function TexturedChatSample({
  artboardId,
  title,
  texture,
}: {
  artboardId: string
  title: string
  texture: ChatTextureSpec
}) {
  const p = texture.palette
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Bar */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-top-bar`,
          name: 'Chat Top Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 58 dp',
        })}
        style={{
          height: 58,
          paddingLeft: 12,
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
          <AvatarCircle
            id={`${artboardId}-avatar`}
            name="Maya Avatar"
            initials="ML"
            bgColor="#4F46E5"
            size={36}
            online
            palette={p}
          />
          <div>
            <SpecText
              id={`${artboardId}-peer`}
              name="Peer Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${artboardId}-sub`}
              name="Texture Active Label"
              variant="caption"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
            >
              {texture.name}
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Phone size={18} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Textured Stream Canvas */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-textured-stream`,
          name: `Textured Wallpaper (${texture.name})`,
          role: 'surface',
          bgToken: texture.baseToken,
          notes: texture.patternNote,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          backgroundColor: texture.baseHex,
          backgroundImage: texture.patternCss,
          backgroundSize: texture.patternSize,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-date-pill`,
              name: 'Translucent Date Pill',
              role: 'badge',
              bgToken: isDark ? 'Surface / Dark Pill (85%)' : 'Surface / Light Pill (85%)',
              sizeHint: 'wrapContent × 24 dp',
            })}
            style={{
              height: 24,
              padding: '0 12px',
              borderRadius: 999,
              backgroundColor: isDark
                ? 'rgba(23, 32, 51, 0.88)'
                : 'rgba(255, 255, 255, 0.88)',
              border: `1px solid ${p.borderHairline}`,
              fontSize: 11.5,
              fontWeight: 600,
              lineHeight: '22px',
              color: p.textSecondary,
            }}
          >
            {texture.name}
          </div>
        </div>

        {/* Incoming Bubble over Texture */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-msg-in`,
            name: 'Incoming Bubble on Texture',
            role: 'bubble',
            bgToken: isDark ? p.bubbleIncomingToken : 'Surface / Card Light',
            borderToken: p.borderHairlineToken,
            sizeHint: 'max 276 dp × wrapContent',
          })}
          style={{
            maxWidth: 276,
            padding: '10px 14px',
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: isDark ? p.bubbleIncoming : '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            boxShadow: isDark ? 'none' : '0 2px 6px rgba(15, 23, 42, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <SpecText
            id={`${artboardId}-in-txt`}
            name="Incoming Message"
            variant="bodyMessage"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Testing the {texture.name} chat wallpaper behind message bubbles.
          </SpecText>
          <SpecText
            id={`${artboardId}-in-time`}
            name="Incoming Time"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ alignSelf: 'flex-end' }}
          >
            9:38 AM
          </SpecText>
        </div>

        {/* Outgoing Bubble over Texture */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-msg-out`,
              name: 'Outgoing Bubble on Texture',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 276 dp × wrapContent',
            })}
            style={{
              maxWidth: 276,
              padding: '10px 14px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              boxShadow: '0 4px 12px rgba(79, 70, 229, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${artboardId}-out-txt`}
              name="Outgoing Message"
              variant="bodyMessage"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
            >
              Contrast stays super crisp and readable without distracting from text.
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
              <SpecText
                id={`${artboardId}-out-time`}
                name="Outgoing Time"
                variant="caption"
                color="rgba(255,255,255,0.78)"
                colorToken="Text / On Brand Muted"
              >
                9:40 AM
              </SpecText>
              <DoubleCheckIcon size={14} color="#C7D2FE" />
            </div>
          </div>
        </div>

        {/* Texture Spec Tag Floating Pill */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-spec-card`,
            name: 'Texture Token Info Card',
            role: 'surface',
            bgToken: isDark ? 'rgba(23,32,51,0.9)' : 'rgba(255,255,255,0.92)',
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            marginTop: 'auto',
            padding: '9px 12px',
            borderRadius: 12,
            backgroundColor: isDark
              ? 'rgba(23, 32, 51, 0.92)'
              : 'rgba(255, 255, 255, 0.92)',
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <SpecText
            id={`${artboardId}-spec-note`}
            name="Texture Pattern Spec"
            variant="caption"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            {texture.patternNote}
          </SpecText>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10.5,
              fontWeight: 700,
              color: p.brandPrimary,
            }}
          >
            {texture.baseHex}
          </span>
        </div>
      </div>

      {/* Composer */}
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
            backgroundColor: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Send size={16} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatTextureDotsScreen() {
  return (
    <TexturedChatSample
      artboardId="chat-tex-dots"
      title="Chat Texture / Soft Dots"
      texture={CHAT_TEXTURES[0]}
    />
  )
}

export function ChatTextureWeaveScreen() {
  return (
    <TexturedChatSample
      artboardId="chat-tex-weave"
      title="Chat Texture / Thread Weave"
      texture={CHAT_TEXTURES[1]}
    />
  )
}

export function ChatTextureWavesScreen() {
  return (
    <TexturedChatSample
      artboardId="chat-tex-waves"
      title="Chat Texture / Contour Waves"
      texture={CHAT_TEXTURES[2]}
    />
  )
}

export function ChatTextureDarkMeshScreen() {
  return (
    <TexturedChatSample
      artboardId="chat-tex-dark-mesh"
      title="Chat Texture / Dark Constellation"
      texture={CHAT_TEXTURES[3]}
    />
  )
}

export function ChatWallpaperPickerScreen() {
  const abId = 'chat-wallpaper-picker'
  const p = LIGHT_PALETTE

  const tiles = [
    ...CHAT_TEXTURES,
    {
      id: 'warm-linen',
      name: 'Warm Paper',
      baseHex: '#FBF7F0',
      baseToken: 'Texture / Warm Paper',
      patternNote: 'Subtle dot grain',
      patternCss: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><circle cx="3" cy="3" r="0.9" fill="#B45309" fill-opacity="0.10"/><circle cx="11" cy="11" r="0.9" fill="#B45309" fill-opacity="0.10"/></svg>`,
      ),
      patternSize: '16px 16px',
      palette: LIGHT_PALETTE,
    },
    {
      id: 'solid-plain',
      name: 'Solid Clean',
      baseHex: '#F7F8FC',
      baseToken: p.surfacePrimaryToken,
      patternNote: 'No pattern',
      patternCss: 'none',
      patternSize: 'auto',
      palette: LIGHT_PALETTE,
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Chat Texture / Wallpaper Picker" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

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
          <SpecText
            id={`${abId}-title`}
            name="Wallpaper Screen Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Chat Wallpaper
          </SpecText>
        </div>
        <SlidersHorizontal size={17} color={p.textSecondary} />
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
          overflowY: 'auto',
        }}
      >
        {/* Live Preview Window */}
        <div
          {...inspectAttrs({
            id: `${abId}-live-preview`,
            name: 'Live Texture Preview Box',
            role: 'surface',
            bgToken: CHAT_TEXTURES[1].baseToken,
            sizeHint: 'fillMaxWidth × 140 dp',
          })}
          style={{
            height: 140,
            borderRadius: 18,
            backgroundColor: CHAT_TEXTURES[1].baseHex,
            backgroundImage: CHAT_TEXTURES[1].patternCss,
            backgroundSize: CHAT_TEXTURES[1].patternSize,
            border: `1px solid ${p.borderHairline}`,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '7px 11px',
              borderRadius: '14px 14px 14px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              fontSize: 12.5,
              color: p.textPrimary,
            }}
          >
            How does Threadly Weave look?
          </div>
          <div
            style={{
              alignSelf: 'flex-end',
              padding: '7px 11px',
              borderRadius: '14px 14px 4px 14px',
              backgroundColor: p.brandPrimary,
              fontSize: 12.5,
              color: '#FFFFFF',
            }}
          >
            Subtle, crisp &amp; easy to read!
          </div>
        </div>

        {/* 2x3 Texture Grid */}
        <SpecText
          id={`${abId}-grid-lbl`}
          name="Textures Grid Label"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
        >
          SELECT CHAT TEXTURE (6)
        </SpecText>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {tiles.map((tile, i) => {
            const selected = i === 1
            const darkTile = tile.id === 'dark-mesh'
            return (
              <div
                key={tile.id}
                {...inspectAttrs({
                  id: `${abId}-tile-${tile.id}`,
                  name: `Texture Tile / ${tile.name}`,
                  role: 'button',
                  bgToken: tile.baseToken,
                  borderToken: selected ? p.brandPrimaryToken : p.borderHairlineToken,
                  sizeHint: 'flex 1 × 104 dp',
                })}
                style={{
                  height: 104,
                  borderRadius: 14,
                  backgroundColor: tile.baseHex,
                  backgroundImage: tile.patternCss,
                  backgroundSize: tile.patternSize,
                  border: selected
                    ? `2px solid ${p.brandPrimary}`
                    : `1px solid ${p.borderHairline}`,
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  {selected && (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 999,
                        backgroundColor: p.brandPrimary,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={12} strokeWidth={3} color="#FFFFFF" />
                    </div>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: darkTile ? '#F8FAFC' : p.textPrimary,
                  }}
                >
                  {tile.name}
                </span>
              </div>
            )
          })}
        </div>

        {/* Pattern Opacity Slider Row */}
        <div
          {...inspectAttrs({
            id: `${abId}-opacity-card`,
            name: 'Pattern Opacity Control',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 68 dp',
          })}
          style={{
            padding: 12,
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <SpecText
              id={`${abId}-op-lbl`}
              name="Opacity Label"
              variant="labelMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Texture Intensity
            </SpecText>
            <SpecText
              id={`${abId}-op-val`}
              name="Opacity Value"
              variant="caption"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              style={{ fontWeight: 700 }}
            >
              6% subtle
            </SpecText>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 999,
              backgroundColor: p.surfaceSecondary,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{ width: '38%', height: 6, borderRadius: 999, backgroundColor: p.brandPrimary }} />
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: `2.5px solid ${p.brandPrimary}`,
                marginLeft: -8,
              }}
            />
          </div>
        </div>

        {/* Apply CTA */}
        <div
          {...inspectAttrs({
            id: `${abId}-apply-btn`,
            name: 'Apply Wallpaper CTA',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            colorToken: p.brandOnPrimaryToken,
            sizeHint: 'fillMaxWidth × 48 dp',
          })}
          style={{
            height: 48,
            borderRadius: 14,
            backgroundColor: p.brandPrimary,
            color: '#FFFFFF',
            fontSize: 14.5,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Apply Wallpaper to Chat
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}
