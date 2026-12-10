import {
  ArrowLeft,
  ChevronRight,
  GitBranch,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Send,
  ThumbsUp,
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
import { DoubleCheckIcon } from '../components/ThreadlyIcons'
import { DARK_PALETTE, LIGHT_PALETTE, TYPE_SCALE, type ThreadlyPalette } from '../tokens'

function ChatThreadBase({
  artboardId,
  title,
  palette,
  replying = false,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
  replying?: boolean
}) {
  const p = palette

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Thread Header */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-top-bar`,
          name: 'Conversation Top Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 60 dp',
        })}
        style={{
          height: 60,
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
          <div
            {...inspectAttrs({
              id: `${artboardId}-back-btn`,
              name: 'Back Button',
              role: 'button',
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-back-icon`,
                name: 'Back Arrow Icon',
                role: 'icon',
                colorToken: p.textPrimaryToken,
              })}
              data-icon-name="ArrowLeft"
              data-icon-stroke="2"
              style={{ display: 'inline-flex', color: p.textPrimary }}
            >
              <ArrowLeft size={20} strokeWidth={2} />
            </span>
          </div>

          <AvatarCircle
            id={`${artboardId}-peer-avatar`}
            name="Maya Lin Avatar"
            initials="ML"
            bgColor="#4F46E5"
            bgToken="Avatar / Indigo"
            size={38}
            online={true}
            palette={p}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${artboardId}-peer-name`}
              name="Peer Display Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${artboardId}-peer-status`}
              name="Presence Status"
              variant="caption"
              color={p.statusOnline}
              colorToken={p.statusOnlineToken}
            >
              Online · Direct Thread
            </SpecText>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-call-btn`,
              name: 'Voice Call Button',
              role: 'button',
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-call-icon`,
                name: 'Phone Icon',
                role: 'icon',
                colorToken: p.textSecondaryToken,
              })}
              data-icon-name="Phone"
              data-icon-stroke="1.9"
              style={{ display: 'inline-flex', color: p.textSecondary }}
            >
              <Phone size={18} strokeWidth={1.9} />
            </span>
          </div>
          <div
            {...inspectAttrs({
              id: `${artboardId}-more-btn`,
              name: 'More Options Button',
              role: 'button',
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-more-icon`,
                name: 'More Icon',
                role: 'icon',
                colorToken: p.textSecondaryToken,
              })}
              data-icon-name="MoreVertical"
              data-icon-stroke="1.9"
              style={{ display: 'inline-flex', color: p.textSecondary }}
            >
              <MoreVertical size={18} strokeWidth={1.9} />
            </span>
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-messages-stream`,
          name: 'Message Stream Canvas',
          role: 'column',
          bgToken: p.surfacePrimaryToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 14,
          paddingBottom: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          overflowY: 'auto',
        }}
      >
        {/* Date Separator Pill */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-date-pill`,
              name: 'Date Divider Pill',
              role: 'badge',
              bgToken: p.surfaceSecondaryToken,
              colorToken: p.textSecondaryToken,
              typeToken: TYPE_SCALE.caption.token,
              sizeHint: 'wrapContent × 24 dp',
            })}
            style={{
              height: 24,
              paddingLeft: 12,
              paddingRight: 12,
              borderRadius: 999,
              backgroundColor: p.surfaceSecondary,
              color: p.textSecondary,
              fontSize: 11.5,
              fontWeight: 600,
              lineHeight: '24px',
            }}
          >
            Today
          </div>
        </div>

        {/* Incoming Bubble 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-msg-in-1`,
              name: 'Incoming Message Bubble',
              role: 'bubble',
              bgToken: p.bubbleIncomingToken,
              sizeHint: 'max 282 dp × wrapContent',
            })}
            style={{
              maxWidth: 282,
              paddingLeft: 14,
              paddingRight: 14,
              paddingTop: 10,
              paddingBottom: 10,
              backgroundColor: p.bubbleIncoming,
              borderTopLeftRadius: 18,
              borderTopRightRadius: 18,
              borderBottomRightRadius: 18,
              borderBottomLeftRadius: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${artboardId}-msg-in-1-text`}
              name="Incoming Message Text"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Morning! I pushed the updated chat bubble spacing and corner radii for mobile.
            </SpecText>
            <SpecText
              id={`${artboardId}-msg-in-1-time`}
              name="Incoming Timestamp"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ alignSelf: 'flex-end' }}
            >
              9:32 AM
            </SpecText>
          </div>
        </div>

        {/* Outgoing Bubble 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-msg-out-1`,
              name: 'Outgoing Message Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 282 dp × wrapContent',
            })}
            style={{
              maxWidth: 282,
              paddingLeft: 14,
              paddingRight: 14,
              paddingTop: 10,
              paddingBottom: 10,
              backgroundColor: p.bubbleOutgoing,
              borderTopLeftRadius: 18,
              borderTopRightRadius: 18,
              borderBottomLeftRadius: 18,
              borderBottomRightRadius: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${artboardId}-msg-out-1-text`}
              name="Outgoing Message Text"
              variant="bodyMessage"
              color={p.brandOnPrimary}
              colorToken={p.brandOnPrimaryToken}
            >
              Looks clean. Keeping tail corner at 4 dp gives great visual grouping.
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
              <SpecText
                id={`${artboardId}-msg-out-1-time`}
                name="Outgoing Timestamp"
                variant="caption"
                color="rgba(255, 255, 255, 0.76)"
                colorToken="Text / On Brand Muted (76%)"
              >
                9:35 AM
              </SpecText>
              <span
                {...inspectAttrs({
                  id: `${artboardId}-msg-out-1-read`,
                  name: 'Read Receipt Icon',
                  role: 'icon',
                  colorToken: 'Icon / On Brand',
                })}
                data-icon-name="DoubleCheck"
                data-icon-stroke="1.6"
                style={{ display: 'inline-flex', color: '#C7D2FE' }}
              >
                <DoubleCheckIcon size={14} color="#C7D2FE" />
              </span>
            </div>
          </div>

          {replying && (
            <div
              {...inspectAttrs({
                id: `${artboardId}-reaction-pill`,
                name: 'Message Reaction Pill',
                role: 'badge',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'wrapContent × 24 dp',
              })}
              style={{
                height: 24,
                paddingLeft: 8,
                paddingRight: 8,
                borderRadius: 999,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                marginRight: 4,
              }}
            >
              <ThumbsUp size={12} strokeWidth={2.2} color={p.brandPrimary} />
              <SpecText
                id={`${artboardId}-reaction-count`}
                name="Reaction Count"
                variant="badge"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                2
              </SpecText>
            </div>
          )}
        </div>

        {/* Incoming Bubble 2 WITH Inline Thread Action */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-msg-in-2`,
              name: 'Threaded Message Bubble',
              role: 'bubble',
              bgToken: p.bubbleIncomingToken,
              sizeHint: 'max 286 dp × wrapContent',
            })}
            style={{
              maxWidth: 286,
              paddingLeft: 14,
              paddingRight: 14,
              paddingTop: 10,
              paddingBottom: 10,
              backgroundColor: p.bubbleIncoming,
              borderTopLeftRadius: 18,
              borderTopRightRadius: 18,
              borderBottomRightRadius: 18,
              borderBottomLeftRadius: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <SpecText
              id={`${artboardId}-msg-in-2-text`}
              name="Threaded Message Text"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Can we lock the 1:1 Android dp spec before Friday? Let us keep feedback inside this sub-thread.
            </SpecText>

            {/* Inline Thread Pill */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-inline-thread-pill`,
                name: 'Inline Thread Pill',
                role: 'button',
                bgToken: p.threadAccentBgToken,
                sizeHint: 'fillMaxWidth × 32 dp',
              })}
              style={{
                height: 32,
                paddingLeft: 10,
                paddingRight: 8,
                borderRadius: 10,
                backgroundColor: p.threadAccentBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <GitBranch size={14} strokeWidth={2.2} color={p.threadAccentText} />
                <SpecText
                  id={`${artboardId}-inline-thread-label`}
                  name="Thread Reply Summary"
                  variant="labelMedium"
                  color={p.threadAccentText}
                  colorToken={p.threadAccentTextToken}
                >
                  3 replies · View thread
                </SpecText>
              </div>
              <ChevronRight size={14} strokeWidth={2.2} color={p.threadAccentText} />
            </div>

            <SpecText
              id={`${artboardId}-msg-in-2-time`}
              name="Threaded Message Timestamp"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ alignSelf: 'flex-end' }}
            >
              9:39 AM
            </SpecText>
          </div>
        </div>

        {/* Outgoing Bubble 2 (shown in Default & Dark Mode to fill stream naturally) */}
        {!replying && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-msg-out-2`,
                name: 'Outgoing Confirmation Bubble',
                role: 'bubble',
                bgToken: p.bubbleOutgoingToken,
                sizeHint: 'max 260 dp × wrapContent',
              })}
              style={{
                maxWidth: 260,
                paddingLeft: 14,
                paddingRight: 14,
                paddingTop: 10,
                paddingBottom: 10,
                backgroundColor: p.bubbleOutgoing,
                borderTopLeftRadius: 18,
                borderTopRightRadius: 18,
                borderBottomLeftRadius: 18,
                borderBottomRightRadius: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <SpecText
                id={`${artboardId}-msg-out-2-text`}
                name="Outgoing Confirmation Text"
                variant="bodyMessage"
                color={p.brandOnPrimary}
                colorToken={p.brandOnPrimaryToken}
              >
                On it! Reviewing the sub-thread now.
              </SpecText>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
                <SpecText
                  id={`${artboardId}-msg-out-2-time`}
                  name="Outgoing Timestamp"
                  variant="caption"
                  color="rgba(255, 255, 255, 0.76)"
                  colorToken="Text / On Brand Muted (76%)"
                >
                  9:40 AM
                </SpecText>
                <DoubleCheckIcon size={14} color="#C7D2FE" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Composer Area */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-composer-dock`,
          name: 'Composer Dock',
          role: 'surface',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × wrapContent',
        })}
        style={{
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          paddingLeft: 14,
          paddingRight: 14,
          paddingTop: 10,
          paddingBottom: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flexShrink: 0,
        }}
      >
        {/* Reply Context Banner (Replying state) */}
        {replying && (
          <div
            {...inspectAttrs({
              id: `${artboardId}-reply-banner`,
              name: 'Reply Context Banner',
              role: 'surface',
              bgToken: p.surfacePrimaryToken,
              sizeHint: 'fillMaxWidth × 48 dp',
            })}
            style={{
              height: 48,
              borderRadius: 12,
              backgroundColor: p.surfacePrimary,
              paddingLeft: 10,
              paddingRight: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-reply-accent-bar`,
                  name: 'Reply Accent Stripe',
                  role: 'divider',
                  bgToken: p.brandPrimaryToken,
                  sizeHint: '3 × 30 dp',
                })}
                style={{
                  width: 3,
                  height: 30,
                  borderRadius: 999,
                  backgroundColor: p.brandPrimary,
                  flexShrink: 0,
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                <SpecText
                  id={`${artboardId}-reply-author`}
                  name="Replying Author Label"
                  variant="caption"
                  color={p.brandPrimary}
                  colorToken={p.brandPrimaryToken}
                  style={{ fontWeight: 700 }}
                >
                  Replying to Maya Lin
                </SpecText>
                <SpecText
                  id={`${artboardId}-reply-excerpt`}
                  name="Reply Excerpt Text"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  Can we lock the 1:1 Android dp spec before Friday?
                </SpecText>
              </div>
            </div>
            <div
              {...inspectAttrs({
                id: `${artboardId}-reply-dismiss`,
                name: 'Dismiss Reply Button',
                role: 'button',
                sizeHint: '24 × 24 dp',
              })}
              style={{
                width: 24,
                height: 24,
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={15} strokeWidth={2.2} color={p.textTertiary} />
            </div>
          </div>
        )}

        {/* Composer Input Row */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-composer-row`,
            name: 'Composer Input Row',
            role: 'row',
            sizeHint: 'fillMaxWidth × 42 dp',
          })}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${artboardId}-attach-btn`,
              name: 'Attach Media Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              sizeHint: '40 × 40 dp',
            })}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              backgroundColor: p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-attach-icon`,
                name: 'Attach Icon',
                role: 'icon',
                colorToken: p.textSecondaryToken,
              })}
              data-icon-name="Paperclip"
              data-icon-stroke="2"
              style={{ display: 'inline-flex', color: p.textSecondary }}
            >
              <Paperclip size={18} strokeWidth={2} />
            </span>
          </div>

          <div
            {...inspectAttrs({
              id: `${artboardId}-message-input`,
              name: 'Message Text Field',
              role: 'input',
              bgToken: p.surfaceSecondaryToken,
              borderToken: replying ? p.brandPrimaryToken : undefined,
              sizeHint: 'flex 1 × 42 dp',
            })}
            style={{
              flex: 1,
              minHeight: 42,
              borderRadius: 21,
              backgroundColor: p.surfaceSecondary,
              border: replying ? `1.5px solid ${p.brandPrimary}` : '1px solid transparent',
              paddingLeft: 16,
              paddingRight: 14,
              paddingTop: 10,
              paddingBottom: 10,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <SpecText
              id={`${artboardId}-input-text`}
              name={replying ? 'Draft Message Text' : 'Composer Placeholder'}
              variant="bodyMessage"
              color={replying ? p.textPrimary : p.textTertiary}
              colorToken={replying ? p.textPrimaryToken : p.textTertiaryToken}
            >
              {replying ? 'Yes, finalizing the dp/sp tokens now' : 'Message Maya...'}
            </SpecText>
          </div>

          <div
            {...inspectAttrs({
              id: `${artboardId}-send-btn`,
              name: replying ? 'Send Message Button' : 'Voice Note Button',
              role: 'button',
              bgToken: replying ? p.brandPrimaryToken : p.surfaceSecondaryToken,
              sizeHint: '40 × 40 dp',
            })}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              backgroundColor: replying ? p.brandPrimary : p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-send-icon`,
                name: replying ? 'Send Icon' : 'Mic Icon',
                role: 'icon',
                colorToken: replying ? p.brandOnPrimaryToken : p.textSecondaryToken,
              })}
              data-icon-name={replying ? 'Send' : 'Mic'}
              data-icon-stroke="2"
              style={{
                display: 'inline-flex',
                color: replying ? p.brandOnPrimary : p.textSecondary,
              }}
            >
              {replying ? <Send size={17} strokeWidth={2.1} /> : <Mic size={18} strokeWidth={2} />}
            </span>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatThreadDefaultScreen() {
  return (
    <ChatThreadBase
      artboardId="thread-default"
      title="Chat Thread / Default"
      palette={LIGHT_PALETTE}
      replying={false}
    />
  )
}

export function ChatThreadReplyingScreen() {
  return (
    <ChatThreadBase
      artboardId="thread-replying"
      title="Chat Thread / Replying & Composing"
      palette={LIGHT_PALETTE}
      replying={true}
    />
  )
}

export function ChatThreadDarkScreen() {
  return (
    <ChatThreadBase
      artboardId="thread-dark"
      title="Chat Thread / Dark Mode"
      palette={DARK_PALETTE}
      replying={false}
    />
  )
}
