import {
  ArrowLeft,
  BarChart3,
  Calendar,
  Camera,
  Check,
  FileText,
  Headphones,
  Image as ImageIcon,
  Lock,
  MapPin,
  Mic,
  MoreVertical,
  Phone,
  Send,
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

function AttachmentDialogBase({
  artboardId,
  title,
  palette: p,
  selectedRecentIdx,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
  selectedRecentIdx?: number
}) {
  const isDark = p.mode === 'dark'

  const attachmentOptions = [
    {
      id: 'gallery',
      label: 'Gallery',
      iconColor: isDark ? '#A5B4FC' : '#4F46E5',
      bg: isDark ? 'rgba(99, 102, 241, 0.20)' : '#EEF2FF',
      bgToken: 'Attach / Indigo Tint',
      icon: <ImageIcon size={22} strokeWidth={2} color={isDark ? '#A5B4FC' : '#4F46E5'} />,
    },
    {
      id: 'camera',
      label: 'Camera',
      iconColor: isDark ? '#FDA4AF' : '#E11D48',
      bg: isDark ? 'rgba(244, 63, 94, 0.20)' : '#FFF1F2',
      bgToken: 'Attach / Rose Tint',
      icon: <Camera size={22} strokeWidth={2} color={isDark ? '#FDA4AF' : '#E11D48'} />,
    },
    {
      id: 'document',
      label: 'Document',
      iconColor: isDark ? '#C4B5FD' : '#7C3AED',
      bg: isDark ? 'rgba(139, 92, 246, 0.20)' : '#F5F3FF',
      bgToken: 'Attach / Violet Tint',
      icon: <FileText size={22} strokeWidth={2} color={isDark ? '#C4B5FD' : '#7C3AED'} />,
    },
    {
      id: 'audio',
      label: 'Audio',
      iconColor: isDark ? '#FCD34D' : '#D97706',
      bg: isDark ? 'rgba(245, 158, 11, 0.20)' : '#FFFBEB',
      bgToken: 'Attach / Amber Tint',
      icon: <Headphones size={22} strokeWidth={2} color={isDark ? '#FCD34D' : '#D97706'} />,
    },
    {
      id: 'location',
      label: 'Location',
      iconColor: isDark ? '#6EE7B7' : '#059669',
      bg: isDark ? 'rgba(16, 185, 129, 0.20)' : '#ECFDF5',
      bgToken: 'Attach / Emerald Tint',
      icon: <MapPin size={22} strokeWidth={2} color={isDark ? '#6EE7B7' : '#059669'} />,
    },
    {
      id: 'contact',
      label: 'Contact',
      iconColor: isDark ? '#7DD3FC' : '#0284C7',
      bg: isDark ? 'rgba(14, 165, 233, 0.20)' : '#F0F9FF',
      bgToken: 'Attach / Sky Tint',
      icon: <Users size={22} strokeWidth={2} color={isDark ? '#7DD3FC' : '#0284C7'} />,
    },
    {
      id: 'poll',
      label: 'Poll',
      iconColor: isDark ? '#5EEAD4' : '#0D9488',
      bg: isDark ? 'rgba(20, 184, 166, 0.20)' : '#F0FDFA',
      bgToken: 'Attach / Teal Tint',
      icon: <BarChart3 size={22} strokeWidth={2} color={isDark ? '#5EEAD4' : '#0D9488'} />,
    },
    {
      id: 'event',
      label: 'Schedule',
      iconColor: isDark ? '#CBD5E1' : '#475569',
      bg: isDark ? 'rgba(148, 163, 184, 0.18)' : '#F1F5F9',
      bgToken: 'Attach / Slate Tint',
      icon: <Calendar size={22} strokeWidth={2} color={isDark ? '#CBD5E1' : '#475569'} />,
    },
  ]

  const recentItems = [
    { id: 'r1', label: 'UI_Spec.png', top: '#4F46E5', bottom: '#818CF8' },
    { id: 'r2', label: 'Call_Wave.jpg', top: '#0D9488', bottom: '#2DD4BF' },
    { id: 'r3', label: 'Wireframe.png', top: '#7C3AED', bottom: '#C084FC' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Dimmed Thread Header Backdrop */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-top-bar`,
          name: 'Chat Thread Top Bar',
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
          opacity: 0.45,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} strokeWidth={2} color={p.textPrimary} />
          <AvatarCircle
            id={`${artboardId}-peer-avatar`}
            name="Maya Lin Avatar"
            initials="ML"
            bgColor="#4F46E5"
            bgToken="Avatar / Indigo"
            size={36}
            online
            palette={p}
          />
          <div>
            <SpecText
              id={`${artboardId}-peer-name`}
              name="Peer Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${artboardId}-peer-status`}
              name="Peer Status"
              variant="caption"
              color={p.statusOnline}
              colorToken={p.statusOnlineToken}
            >
              Online
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Phone size={18} color={p.textSecondary} />
          <Video size={19} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Chat Stream Underlay + Scrim + Attachment Sheet */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          backgroundColor: p.surfacePrimary,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
        }}
      >
        {/* Background Sample Messages */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            opacity: 0.55,
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: 255,
              padding: '10px 14px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.bubbleIncoming,
              fontSize: 13.5,
              color: p.textPrimary,
            }}
          >
            Send over the latest audio spec sheet or call screenshot when ready.
          </div>
          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: 235,
              padding: '10px 14px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              fontSize: 13.5,
              color: '#FFFFFF',
            }}
          >
            Attaching it right now from Gallery!
          </div>
        </div>

        {/* Dimming Scrim */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-scrim`,
            name: 'Attachment Dialog Scrim',
            role: 'container',
            bgToken: isDark ? 'Scrim / Dark (64%)' : 'Scrim / Light (36%)',
            sizeHint: 'fillMaxWidth × flex 1',
          })}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: isDark ? 'rgba(2, 6, 23, 0.64)' : 'rgba(15, 23, 42, 0.36)',
          }}
        />

        {/* Attachment Picker Sheet */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-attach-sheet`,
            name: 'In-Chat Attachment Open Dialog',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '14',
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            position: 'relative',
            zIndex: 2,
            marginLeft: 10,
            marginRight: 10,
            marginBottom: 10,
            borderRadius: 24,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            boxShadow: isDark
              ? '0 20px 44px rgba(0, 0, 0, 0.65)'
              : '0 20px 44px rgba(15, 23, 42, 0.20)',
            padding: '10px 16px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {/* Sheet Drag Handle */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-handle`,
                name: 'Sheet Drag Handle',
                role: 'divider',
                bgToken: p.borderHairlineToken,
                sizeHint: '38 × 4 dp',
              })}
              style={{
                width: 38,
                height: 4,
                borderRadius: 999,
                backgroundColor: p.textTertiary,
                opacity: 0.45,
              }}
            />
          </div>

          {/* Sheet Title + Close */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <SpecText
                id={`${artboardId}-sheet-title`}
                name="Dialog Title"
                variant="screenTitle"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Share Attachment
              </SpecText>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                <Lock size={11} strokeWidth={2.2} color={p.statusOnline} />
                <SpecText
                  id={`${artboardId}-sheet-sub`}
                  name="Encryption & Limit Caption"
                  variant="badge"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                >
                  End-to-end encrypted • Up to 100 MB
                </SpecText>
              </div>
            </div>

            <div
              {...inspectAttrs({
                id: `${artboardId}-close-btn`,
                name: 'Close Attachment Dialog Button',
                role: 'button',
                bgToken: p.surfaceSecondaryToken,
                sizeHint: '30 × 30 dp',
              })}
              style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                backgroundColor: p.surfaceSecondary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} strokeWidth={2.2} color={p.textSecondary} />
            </div>
          </div>

          {/* Quick Recent Media Strip */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SpecText
                id={`${artboardId}-recent-hdr`}
                name="Recent Media Header"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 600 }}
              >
                Quick Recent Media
              </SpecText>
              <SpecText
                id={`${artboardId}-recent-all`}
                name="All Media Action"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 600 }}
              >
                Browse all
              </SpecText>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {recentItems.map((item, idx) => {
                const isSel = selectedRecentIdx === idx
                return (
                  <div
                    key={item.id}
                    {...inspectAttrs({
                      id: `${artboardId}-recent-${item.id}`,
                      name: `Recent Thumbnail (${item.label})`,
                      role: 'surface',
                      borderToken: isSel ? p.brandPrimaryToken : p.borderHairlineToken,
                      sizeHint: '78 × 72 dp',
                    })}
                    style={{
                      height: 72,
                      borderRadius: 12,
                      position: 'relative',
                      overflow: 'hidden',
                      border: isSel ? `2px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                      background: `linear-gradient(135deg, ${item.top}, ${item.bottom})`,
                      padding: 6,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          backgroundColor: isSel ? p.brandPrimary : 'rgba(15, 23, 42, 0.35)',
                          border: '1.5px solid #FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {isSel && <Check size={11} strokeWidth={2.8} color="#FFFFFF" />}
                      </div>
                    </div>
                    <SpecText
                      id={`${artboardId}-r-lbl-${item.id}`}
                      name="Thumbnail Filename"
                      variant="badge"
                      color="#FFFFFF"
                      style={{
                        fontSize: 9.5,
                        textShadow: '0 1px 2px rgba(0,0,0,0.45)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.label}
                    </SpecText>
                  </div>
                )
              })}

              {/* Open Full Camera Quick Tile */}
              <div
                {...inspectAttrs({
                  id: `${artboardId}-quick-cam`,
                  name: 'Quick Camera Capture Tile',
                  role: 'button',
                  bgToken: p.surfaceSecondaryToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: '78 × 72 dp',
                })}
                style={{
                  height: 72,
                  borderRadius: 12,
                  backgroundColor: p.surfaceSecondary,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                <Camera size={20} strokeWidth={2} color={p.textPrimary} />
                <SpecText
                  id={`${artboardId}-quick-cam-lbl`}
                  name="Camera Tile Label"
                  variant="badge"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                >
                  Camera
                </SpecText>
              </div>
            </div>
          </div>

          {/* 4x2 Primary Attachment Grid */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-grid`,
              name: 'Attachment Categories 4×2 Grid',
              role: 'container',
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              rowGap: 14,
              columnGap: 8,
              paddingTop: 2,
            }}
          >
            {attachmentOptions.map((opt) => (
              <div
                key={opt.id}
                {...inspectAttrs({
                  id: `${artboardId}-opt-${opt.id}`,
                  name: `${opt.label} Attachment Option`,
                  role: 'button',
                  sizeHint: '72 × 74 dp',
                })}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  {...inspectAttrs({
                    id: `${artboardId}-opt-box-${opt.id}`,
                    name: `${opt.label} Icon Container`,
                    role: 'surface',
                    bgToken: opt.bgToken,
                    sizeHint: '52 × 52 dp',
                  })}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: opt.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {opt.icon}
                </div>
                <SpecText
                  id={`${artboardId}-opt-lbl-${opt.id}`}
                  name={`${opt.label} Label`}
                  variant="caption"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                  style={{ fontWeight: 500 }}
                >
                  {opt.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Anchored Bottom Composer Row (Attach active state) */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-composer`,
          name: 'Composer Bar (Attach Open State)',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 62 dp',
        })}
        style={{
          padding: '10px 12px',
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          {...inspectAttrs({
            id: `${artboardId}-attach-active-btn`,
            name: 'Close Attachment Toggle Button',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            sizeHint: '40 × 40 dp',
          })}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            backgroundColor: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <X size={19} strokeWidth={2.2} color="#FFFFFF" />
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-input-pill`,
            name: 'Message Input Box',
            role: 'input',
            bgToken: p.surfaceSecondaryToken,
            sizeHint: 'flex 1 × 42 dp',
          })}
          style={{
            flex: 1,
            height: 42,
            borderRadius: 21,
            backgroundColor: p.surfaceSecondary,
            paddingLeft: 16,
            paddingRight: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <SpecText
            id={`${artboardId}-input-placeholder`}
            name="Composer Text"
            variant="bodyMessage"
            color={selectedRecentIdx !== undefined ? p.textPrimary : p.textTertiary}
            colorToken={selectedRecentIdx !== undefined ? p.textPrimaryToken : p.textTertiaryToken}
          >
            {selectedRecentIdx !== undefined ? '1 photo selected — Add caption...' : 'Message Maya...'}
          </SpecText>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-send-or-mic`,
            name: selectedRecentIdx !== undefined ? 'Send Media Button' : 'Voice Note Button',
            role: 'button',
            bgToken: selectedRecentIdx !== undefined ? p.brandPrimaryToken : p.surfaceSecondaryToken,
            sizeHint: '40 × 40 dp',
          })}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            backgroundColor: selectedRecentIdx !== undefined ? p.brandPrimary : p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {selectedRecentIdx !== undefined ? (
            <Send size={18} strokeWidth={2} color="#FFFFFF" />
          ) : (
            <Mic size={19} strokeWidth={2} color={p.textSecondary} />
          )}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatAttachmentDialogLightScreen() {
  return (
    <AttachmentDialogBase
      artboardId="chat-attach-dialog-light"
      title="Chat / Attachment Open Dialog"
      palette={LIGHT_PALETTE}
    />
  )
}

export function ChatAttachmentDialogDarkScreen() {
  return (
    <AttachmentDialogBase
      artboardId="chat-attach-dialog-dark"
      title="Chat / Attachment Dialog (Dark)"
      palette={DARK_PALETTE}
      selectedRecentIdx={0}
    />
  )
}
