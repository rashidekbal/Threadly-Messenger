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
import {
  AvatarCircle,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DoubleCheckIcon } from '../components/ThreadlyIcons'
import { LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

const p = LIGHT_PALETTE

function MessageHeader({
  artboardId,
  title,
  subtitle,
  palette,
}: {
  artboardId: string
  title: string
  subtitle: string
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-header`,
        name: 'Message States Header',
        role: 'column',
        bgToken: palette.bgCanvasToken,
        borderToken: palette.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 56 dp',
      })}
      style={{
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 8,
        paddingBottom: 10,
        backgroundColor: palette.bgCanvas,
        borderBottom: `1px solid ${palette.borderHairline}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        flexShrink: 0,
      }}
    >
      <SpecText
        id={`${artboardId}-header-title`}
        name="Sheet Title"
        variant="screenTitle"
        color={palette.textPrimary}
        colorToken={palette.textPrimaryToken}
        style={{ fontSize: 16 }}
      >
        {title}
      </SpecText>
      <SpecText
        id={`${artboardId}-header-sub`}
        name="Sheet Subtitle"
        variant="caption"
        color={palette.textSecondary}
        colorToken={palette.textSecondaryToken}
      >
        {subtitle}
      </SpecText>
    </div>
  )
}

export function MessageSentFailedScreen() {
  const abId = 'msg-sent-failed'

  return (
    <PhoneScreen artboardId={abId} title="Message Card / Sent Types & Failed" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <MessageHeader
        artboardId={abId}
        title="Sent Message Types & Failed"
        subtitle="Sending, sent, delivered, read, photo, voice, document & failed retry"
        palette={p}
      />

      <div
        {...inspectAttrs({
          id: `${abId}-stream`,
          name: 'Message Stream Canvas',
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
          alignItems: 'flex-end',
          gap: 10,
          overflowY: 'auto',
        }}
      >
        {/* 1. Sending / Queued Text */}
        <div
          {...inspectAttrs({
            id: `${abId}-bubble-sending`,
            name: 'Outgoing Bubble (Sending)',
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
            id={`${abId}-sending-text`}
            name="Sending Message Text"
            variant="bodyMessage"
            color={p.brandOnPrimary}
            colorToken={p.brandOnPrimaryToken}
          >
            Uploading latest build notes...
          </SpecText>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
            <SpecText
              id={`${abId}-sending-time`}
              name="Sending Status"
              variant="caption"
              color="rgba(255,255,255,0.8)"
              colorToken="Text / On Brand Muted"
            >
              Sending
            </SpecText>
            <Clock size={11.5} strokeWidth={2.2} color="#FFFFFF" />
          </div>
        </div>

        {/* 2. Sent (Single Check) + Delivered + Read Compact Trio */}
        <div
          {...inspectAttrs({
            id: `${abId}-bubble-sent`,
            name: 'Outgoing Bubble (Sent 1 Check)',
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
            id={`${abId}-sent-text`}
            name="Sent Message Text"
            variant="bodyMessage"
            color={p.brandOnPrimary}
            colorToken={p.brandOnPrimaryToken}
          >
            Single check = sent to server. Double check = delivered & read.
          </SpecText>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, alignSelf: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <SpecText
                id={`${abId}-sent-time`}
                name="Sent Time"
                variant="caption"
                color="rgba(255,255,255,0.78)"
                colorToken="Text / On Brand Muted"
              >
                9:38 AM
              </SpecText>
              <Check size={12.5} strokeWidth={2.3} color="rgba(255,255,255,0.8)" />
              <DoubleCheckIcon size={13} color="rgba(255,255,255,0.65)" />
              <DoubleCheckIcon size={13} color="#A5F3FC" />
            </div>
          </div>
        </div>

        {/* 3. Sent Photo Media Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-bubble-photo`,
            name: 'Outgoing Photo Bubble',
            role: 'bubble',
            bgToken: p.bubbleOutgoingToken,
            sizeHint: '250 × wrapContent dp',
          })}
          style={{
            width: 250,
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
              id: `${abId}-photo-thumb`,
              name: 'Photo Preview Frame',
              role: 'surface',
              bgToken: 'Media / Indigo Frame',
              sizeHint: '238 × 106 dp',
            })}
            style={{
              height: 106,
              borderRadius: 13,
              backgroundColor: '#312E81',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              position: 'relative',
            }}
          >
            <ImageIcon size={26} strokeWidth={1.8} color="#C7D2FE" />
            <SpecText
              id={`${abId}-photo-meta`}
              name="Photo Resolution Pill"
              variant="caption"
              color="#E0E7FF"
              colorToken="Text / On Brand"
            >
              1080 × 1920 · 1.4 MB
            </SpecText>
          </div>
          <div
            style={{
              paddingLeft: 6,
              paddingRight: 6,
              paddingBottom: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <SpecText
              id={`${abId}-photo-caption`}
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

        {/* 4. Sent Voice Note Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-bubble-voice`,
            name: 'Outgoing Voice Note Bubble',
            role: 'bubble',
            bgToken: p.bubbleOutgoingToken,
            sizeHint: '264 × 58 dp',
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
              id: `${abId}-voice-play`,
              name: 'Voice Play Button',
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
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2.5, height: 18 }}>
              {[7, 13, 17, 10, 16, 12, 8, 15, 18, 11, 14, 9, 13, 7, 11, 8].map((h, i) => (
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SpecText
                id={`${abId}-voice-dur`}
                name="Voice Duration"
                variant="caption"
                color="rgba(255,255,255,0.85)"
                colorToken="Text / On Brand Muted"
              >
                0:42
              </SpecText>
              <Mic size={11.5} color="rgba(255,255,255,0.8)" />
            </div>
          </div>
        </div>

        {/* 5. Sent File Attachment Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-bubble-file`,
            name: 'Outgoing Document Bubble',
            role: 'bubble',
            bgToken: p.bubbleOutgoingToken,
            sizeHint: '264 × 62 dp',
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
              id: `${abId}-file-icon-box`,
              name: 'File Icon Container',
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
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${abId}-file-name`}
              name="Document Filename"
              variant="labelMedium"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
              style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
            >
              Threadly_Specs_v3.pdf
            </SpecText>
            <SpecText
              id={`${abId}-file-size`}
              name="File Size Meta"
              variant="caption"
              color="rgba(255,255,255,0.78)"
              colorToken="Text / On Brand Muted"
            >
              2.4 MB · PDF Document
            </SpecText>
          </div>
        </div>

        {/* 6. Failed Message Bubble + Retry Action */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${abId}-failed-badge`,
                name: 'Failed Exclamation Icon',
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
              <AlertCircle size={14} strokeWidth={2.3} color={p.statusDanger} />
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-bubble-failed`,
                name: 'Outgoing Failed Bubble',
                role: 'bubble',
                bgToken: 'Semantic / Failed Bubble',
                borderToken: p.statusDangerToken,
                sizeHint: 'max 248 dp × wrapContent',
              })}
              style={{
                maxWidth: 248,
                padding: '9px 13px',
                borderRadius: '18px 18px 4px 18px',
                backgroundColor: '#FEE2E2',
                border: `1.5px solid ${p.statusDanger}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <SpecText
                id={`${abId}-failed-text`}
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
              id: `${abId}-failed-retry-bar`,
              name: 'Tap to Retry Action',
              role: 'button',
              bgToken: 'Semantic / Red Soft',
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
            <RotateCw size={11} strokeWidth={2.4} color={p.statusDanger} />
            <SpecText
              id={`${abId}-failed-retry-text`}
              name="Retry Hint Copy"
              variant="caption"
              color={p.statusDanger}
              colorToken={p.statusDangerToken}
              style={{ fontWeight: 600 }}
            >
              Not delivered · Tap to retry
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function MessageReceivedReactionsScreen() {
  const abId = 'msg-received-reactions'

  return (
    <PhoneScreen artboardId={abId} title="Message Card / Received & Reactions" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <MessageHeader
        artboardId={abId}
        title="Received & Reactions"
        subtitle="Incoming bubbles, quoted reply, thread pill, multi-reactions & quick bar"
        palette={p}
      />

      <div
        {...inspectAttrs({
          id: `${abId}-stream`,
          name: 'Received Messages Stream',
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
          alignItems: 'flex-start',
          gap: 14,
          overflowY: 'auto',
        }}
      >
        {/* 1. Received Bubble with Multi-Reaction Pills */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <AvatarCircle
            id={`${abId}-avatar-1`}
            name="Maya Avatar"
            initials="ML"
            bgColor="#4F46E5"
            size={30}
            palette={p}
          />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-rx-bubble`,
                name: 'Incoming Bubble with Reactions',
                role: 'bubble',
                bgToken: p.bubbleIncomingToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'max 270 dp × wrapContent',
              })}
              style={{
                maxWidth: 270,
                padding: '10px 13px',
                borderRadius: '18px 18px 18px 4px',
                backgroundColor: '#FFFFFF',
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <SpecText
                id={`${abId}-rx-sender`}
                name="Group Sender Label"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 700 }}
              >
                Maya Lin
              </SpecText>
              <SpecText
                id={`${abId}-rx-text`}
                name="Received Message Body"
                variant="bodyMessage"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                All mobile auth &amp; history card specs are locked in! Ready for Android build.
              </SpecText>
              <SpecText
                id={`${abId}-rx-time`}
                name="Received Timestamp"
                variant="caption"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
                style={{ alignSelf: 'flex-end' }}
              >
                9:28 AM
              </SpecText>
            </div>

            {/* Reaction Pills Row */}
            <div
              {...inspectAttrs({
                id: `${abId}-rx-bar`,
                name: 'Message Reactions Row',
                role: 'row',
                sizeHint: 'wrapContent × 26 dp',
              })}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              {/* Active User-Selected Reaction */}
              <div
                {...inspectAttrs({
                  id: `${abId}-rx-pill-1`,
                  name: 'Active Reaction Pill (Heart)',
                  role: 'chip',
                  bgToken: p.threadAccentBgToken,
                  borderToken: p.brandPrimaryToken,
                  sizeHint: '48 × 26 dp',
                })}
                style={{
                  height: 26,
                  paddingLeft: 8,
                  paddingRight: 8,
                  borderRadius: 999,
                  backgroundColor: p.threadAccentBg,
                  border: `1px solid ${p.brandPrimary}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Heart size={12} strokeWidth={2.3} color="#E11D48" fill="#E11D48" />
                <SpecText
                  id={`${abId}-rx-cnt-1`}
                  name="Reaction Count"
                  variant="badge"
                  color={p.threadAccentText}
                  colorToken={p.threadAccentTextToken}
                >
                  4
                </SpecText>
              </div>

              {/* Neutral Reaction Pill */}
              <div
                {...inspectAttrs({
                  id: `${abId}-rx-pill-2`,
                  name: 'Reaction Pill (ThumbsUp)',
                  role: 'chip',
                  bgToken: p.surfaceElevatedToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: '46 × 26 dp',
                })}
                style={{
                  height: 26,
                  paddingLeft: 8,
                  paddingRight: 8,
                  borderRadius: 999,
                  backgroundColor: p.surfaceElevated,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <ThumbsUp size={12} strokeWidth={2.2} color={p.textSecondary} />
                <SpecText
                  id={`${abId}-rx-cnt-2`}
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
                  id: `${abId}-rx-pill-3`,
                  name: 'Reaction Pill (Flame)',
                  role: 'chip',
                  bgToken: p.surfaceElevatedToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: '44 × 26 dp',
                })}
                style={{
                  height: 26,
                  paddingLeft: 8,
                  paddingRight: 8,
                  borderRadius: 999,
                  backgroundColor: p.surfaceElevated,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Flame size={12} strokeWidth={2.2} color="#F59E0B" />
                <SpecText
                  id={`${abId}-rx-cnt-3`}
                  name="Reaction Count"
                  variant="badge"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                >
                  1
                </SpecText>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Floating Quick-Reaction Picker Popover */}
        <div
          {...inspectAttrs({
            id: `${abId}-quick-picker`,
            name: 'Long-Press Quick Reaction Tray',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '6',
            sizeHint: 'wrapContent × 44 dp',
          })}
          style={{
            marginLeft: 38,
            height: 44,
            paddingLeft: 10,
            paddingRight: 10,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {[
            { id: 'q1', node: <Heart size={16} color="#E11D48" fill="#E11D48" />, active: true },
            { id: 'q2', node: <ThumbsUp size={16} color={p.brandPrimary} />, active: false },
            { id: 'q3', node: <Flame size={16} color="#F59E0B" />, active: false },
            { id: 'q4', node: <Sparkles size={16} color="#8B5CF6" />, active: false },
            { id: 'q5', node: <GitBranch size={16} color={p.textSecondary} />, active: false },
          ].map((item) => (
            <div
              key={item.id}
              {...inspectAttrs({
                id: `${abId}-${item.id}`,
                name: 'Quick Reaction Option',
                role: 'button',
                bgToken: item.active ? p.threadAccentBgToken : 'Transparent',
                sizeHint: '32 × 32 dp',
              })}
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                backgroundColor: item.active ? p.threadAccentBg : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {item.node}
            </div>
          ))}
        </div>

        {/* 3. Received Quoted-Reply Bubble + Inline Thread */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <AvatarCircle
            id={`${abId}-avatar-2`}
            name="Arjun Avatar"
            initials="AK"
            bgColor="#0EA5E9"
            size={30}
            palette={p}
          />
          <div
            {...inspectAttrs({
              id: `${abId}-quoted-bubble`,
              name: 'Received Quoted-Reply Bubble',
              role: 'bubble',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'max 276 dp × wrapContent',
            })}
            style={{
              maxWidth: 276,
              padding: 10,
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {/* Quoted Message Box */}
            <div
              {...inspectAttrs({
                id: `${abId}-quote-box`,
                name: 'Quoted Message Block',
                role: 'surface',
                bgToken: p.surfacePrimaryToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                padding: '7px 10px',
                borderRadius: 10,
                backgroundColor: p.surfacePrimary,
                borderLeft: `3px solid ${p.brandPrimary}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <SpecText
                id={`${abId}-quote-author`}
                name="Quoted Author"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 700 }}
              >
                You
              </SpecText>
              <SpecText
                id={`${abId}-quote-excerpt`}
                name="Quoted Excerpt"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 400 }}
              >
                Single check = sent to server. Double check = delivered...
              </SpecText>
            </div>

            <SpecText
              id={`${abId}-quoted-reply-text`}
              name="Reply Text"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Got it! Added the failed retry banner and reaction pills to Compose.
            </SpecText>

            <SpecText
              id={`${abId}-quoted-time`}
              name="Reply Timestamp"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ alignSelf: 'flex-end' }}
            >
              9:41 AM
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}
