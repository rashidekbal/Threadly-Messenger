import React from 'react'
import {
  ArrowLeft,
  AtSign,
  Check,
  ChevronRight,
  ChevronsRight,
  CornerUpRight,
  ExternalLink,
  FileText,
  Forward,
  Headphones,
  Image as ImageIcon,
  MoreVertical,
  Phone,
  Search,
  Send,
  Star,
  Trash2,
  UserPlus,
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
import { DoubleCheckIcon, ThreadlyLogoMark } from '../components/ThreadlyIcons'
import { LIGHT_PALETTE } from '../tokens'

const p = LIGHT_PALETTE

export function ForwardSelectChatScreen() {
  const abId = 'forward-select-chat'

  return (
    <PhoneScreen artboardId={abId} title="Forward / Multi-Select Messages" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Contextual Multi-Select Action Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-cab`,
          name: 'Contextual Selection Action Bar',
          role: 'row',
          bgToken: p.brandPrimaryToken,
          sizeHint: 'fillMaxWidth × 58 dp',
        })}
        style={{
          height: 58,
          paddingLeft: 14,
          paddingRight: 14,
          backgroundColor: p.brandPrimary,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <X size={20} color="#FFFFFF" />
          <SpecText
            id={`${abId}-cab-count`}
            name="Selected Count Title"
            variant="screenTitle"
            color="#FFFFFF"
            colorToken={p.brandOnPrimaryToken}
          >
            2 selected
          </SpecText>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Star size={18} color="#FFFFFF" />
          <Trash2 size={18} color="#FFFFFF" />
          <div
            {...inspectAttrs({
              id: `${abId}-cab-forward-btn`,
              name: 'Forward Action Button',
              role: 'button',
              bgToken: 'Overlay / White 20%',
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: 'rgba(255,255,255,0.20)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Forward size={18} strokeWidth={2.2} color="#FFFFFF" />
          </div>
        </div>
      </div>

      {/* Message Stream with 2 Selected Messages */}
      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Unselected Bubble */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: 0.72 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              border: '1.8px solid #CBD5E1',
              flexShrink: 0,
            }}
          />
          <div
            style={{
              maxWidth: 266,
              padding: '10px 13px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              fontSize: 14,
              color: p.textPrimary,
            }}
          >
            Here are the finalized XML dimensions for Android.
          </div>
        </div>

        {/* Selected Message 1 (Photo) */}
        <div
          {...inspectAttrs({
            id: `${abId}-sel-row-1`,
            name: 'Selected Photo Row',
            role: 'row',
            bgToken: p.brandSoftToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 8,
            borderRadius: 16,
            backgroundColor: p.brandSoft,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-chk-1`,
              name: 'Selection Checkmark 1',
              role: 'badge',
              bgToken: p.brandPrimaryToken,
              sizeHint: '20 × 20 dp',
            })}
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Check size={12} strokeWidth={3} color="#FFFFFF" />
          </div>

          <div
            style={{
              width: 230,
              padding: 6,
              borderRadius: '16px 16px 16px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
            }}
          >
            <div
              style={{
                height: 92,
                borderRadius: 11,
                backgroundColor: '#312E81',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ImageIcon size={26} color="#C7D2FE" />
            </div>
            <span style={{ fontSize: 12.5, padding: '0 4px 2px', color: p.textPrimary }}>
              History_Card_Spec.png
            </span>
          </div>
        </div>

        {/* Selected Message 2 (Text) */}
        <div
          {...inspectAttrs({
            id: `${abId}-sel-row-2`,
            name: 'Selected Text Row',
            role: 'row',
            bgToken: p.brandSoftToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 8,
            borderRadius: 16,
            backgroundColor: p.brandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Check size={12} strokeWidth={3} color="#FFFFFF" />
          </div>

          <div
            style={{
              maxWidth: 254,
              padding: '10px 13px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.brandPrimary,
              color: '#FFFFFF',
              fontSize: 14,
              lineHeight: '19px',
            }}
          >
            Forwarding both the PNG spec and summary note to Design Systems.
          </div>
        </div>
      </div>

      {/* Bottom Forward Action Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-bottom-bar`,
          name: 'Bottom Selection Action Bar',
          role: 'surface',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 62 dp',
        })}
        style={{
          height: 62,
          padding: '0 18px',
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <SpecText
          id={`${abId}-sel-summary`}
          name="Selection Summary"
          variant="bodyPreview"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          1 Photo · 1 Text selected
        </SpecText>

        <div
          {...inspectAttrs({
            id: `${abId}-forward-cta`,
            name: 'Forward CTA Pill',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            colorToken: p.brandOnPrimaryToken,
            sizeHint: 'wrapContent × 40 dp',
          })}
          style={{
            height: 40,
            padding: '0 16px',
            borderRadius: 999,
            backgroundColor: p.brandPrimary,
            color: '#FFFFFF',
            fontSize: 13.5,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Forward size={15} />
          <span>Forward</span>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

interface UnifiedRecipientItem {
  id: string
  name: string
  sub: string
  initials: string
  bg: string
  selected: boolean
}

function UnifiedSendPickerShell({
  abId,
  artboardTitle,
  headerTitle,
  isExternalIntent = false,
  headerBadge,
  payloadBanner,
  searchQuery,
  inlineNewUser,
  recipients,
  selectedChips,
  captionPlaceholder,
}: {
  abId: string
  artboardTitle: string
  headerTitle: string
  isExternalIntent?: boolean
  headerBadge: string
  payloadBanner: React.ReactNode
  searchQuery?: string
  inlineNewUser?: {
    name: string
    handle: string
    degree: string
    initials: string
    bg: string
    connectedAndSelected: boolean
  }
  recipients: UnifiedRecipientItem[]
  selectedChips: string[]
  captionPlaceholder: string
}) {
  return (
    <PhoneScreen artboardId={abId} title={artboardTitle} palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Unified Top Bar (Same structure for Forward & Share to Threadly) */}
      <div
        {...inspectAttrs({
          id: `${abId}-header`,
          name: isExternalIntent ? 'Share Intent Header' : 'Forward Header',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isExternalIntent ? (
            <>
              <X size={20} color={p.textPrimary} />
              <ThreadlyLogoMark size={24} color={p.brandPrimary} />
            </>
          ) : (
            <ArrowLeft size={20} color={p.textPrimary} />
          )}
          <SpecText
            id={`${abId}-title`}
            name="Picker Screen Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontSize: 16 }}
          >
            {headerTitle}
          </SpecText>
        </div>

        <span
          {...inspectAttrs({
            id: `${abId}-badge`,
            name: 'Source / Count Badge',
            role: 'badge',
            bgToken: p.threadAccentBgToken,
            colorToken: p.threadAccentTextToken,
          })}
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 9px',
            borderRadius: 999,
            backgroundColor: p.threadAccentBg,
            color: p.threadAccentText,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {isExternalIntent && <ExternalLink size={11} />}
          {headerBadge}
        </span>
      </div>

      {/* Scroll Body */}
      <div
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
        {/* Payload Preview Banner */}
        {payloadBanner}

        {/* Unified Search Bar (supports @User ID lookup) */}
        <div
          {...inspectAttrs({
            id: `${abId}-search`,
            name: 'Search Recipients or @User ID',
            role: 'input',
            bgToken: p.surfaceElevatedToken,
            borderToken: searchQuery ? p.brandPrimaryToken : p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 42 dp',
          })}
          style={{
            height: 42,
            borderRadius: 12,
            backgroundColor: p.surfaceElevated,
            border: searchQuery
              ? `1.5px solid ${p.brandPrimary}`
              : `1px solid ${p.borderHairline}`,
            padding: '0 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Search size={15} color={searchQuery ? p.brandPrimary : p.textTertiary} />
            <SpecText
              id={`${abId}-search-val`}
              name={searchQuery ? 'Typed Search Query' : 'Search Placeholder'}
              variant="bodyPreview"
              color={searchQuery ? p.textPrimary : p.textTertiary}
              colorToken={searchQuery ? p.textPrimaryToken : p.textTertiaryToken}
            >
              {searchQuery ?? 'Search chats, groups or enter @user_id'}
            </SpecText>
          </div>
          {searchQuery && <X size={14} color={p.textTertiary} />}
        </div>

        {/* Add New Connection & Send Action Card (Available in BOTH Forward & External Share) */}
        <div
          {...inspectAttrs({
            id: `${abId}-add-new-conn-card`,
            name: 'Add New Connection & Send Row',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × 56 dp',
          })}
          style={{
            padding: '10px 12px',
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1px dashed ${p.brandPrimary}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-add-conn-icon`,
              name: 'Add Connection Icon Badge',
              role: 'surface',
              bgToken: p.brandSoftToken,
              sizeHint: '34 × 34 dp',
            })}
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <UserPlus size={16} strokeWidth={2.1} color={p.brandPrimary} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <SpecText
              id={`${abId}-add-conn-title`}
              name="Add New Connection Title"
              variant="titleMedium"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              style={{ fontSize: 13.5 }}
            >
              Add new connection &amp; send
            </SpecText>
            <SpecText
              id={`${abId}-add-conn-sub`}
              name="Add New Connection Subtitle"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              Connect by @User ID or 2nd/3rd Discover, then send
            </SpecText>
          </div>
          <ChevronRight size={16} color={p.brandPrimary} />
        </div>

        {/* Inline Unadded User Match (Connect & Send in 1 tap!) */}
        {inlineNewUser && (
          <div
            {...inspectAttrs({
              id: `${abId}-inline-new-user`,
              name: 'New User Match (Connect & Send)',
              role: 'surface',
              bgToken: p.brandSoftToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: 'fillMaxWidth × 68 dp',
            })}
            style={{
              padding: '10px 12px',
              borderRadius: 15,
              backgroundColor: 'rgba(79, 70, 229, 0.08)',
              border: `1.5px solid ${p.brandPrimary}`,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              flexShrink: 0,
            }}
          >
            <AvatarCircle
              id={`${abId}-new-av`}
              name={inlineNewUser.name}
              initials={inlineNewUser.initials}
              bgColor={inlineNewUser.bg}
              size={42}
              palette={p}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <SpecText
                  id={`${abId}-new-name`}
                  name="New User Name"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {inlineNewUser.name}
                </SpecText>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: 999,
                    backgroundColor: p.threadAccentBg,
                    color: p.threadAccentText,
                  }}
                >
                  {inlineNewUser.degree}
                </span>
              </div>
              <SpecText
                id={`${abId}-new-handle`}
                name="New User Handle"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 600 }}
              >
                {inlineNewUser.handle} · Will connect &amp; send
              </SpecText>
            </div>
            <div
              {...inspectAttrs({
                id: `${abId}-connect-send-pill`,
                name: 'Connect & Select Pill',
                role: 'button',
                bgToken: p.brandPrimaryToken,
                colorToken: p.brandOnPrimaryToken,
                sizeHint: 'wrapContent × 30 dp',
              })}
              style={{
                height: 30,
                padding: '0 10px',
                borderRadius: 999,
                backgroundColor: p.brandPrimary,
                color: '#FFFFFF',
                fontSize: 11.5,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                flexShrink: 0,
              }}
            >
              <Check size={12} strokeWidth={3} />
              <span>Added</span>
            </div>
          </div>
        )}

        <SpecText
          id={`${abId}-sec-lbl`}
          name="Recent Chats Header"
          variant="caption"
          color={p.textTertiary}
          colorToken={p.textTertiaryToken}
          style={{ fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', paddingLeft: 4 }}
        >
          RECENT CHATS &amp; CONNECTIONS
        </SpecText>

        {recipients.map((t) => (
          <div
            key={t.id}
            {...inspectAttrs({
              id: `${abId}-row-${t.id}`,
              name: `Recipient Row / ${t.name}`,
              role: 'surface',
              bgToken: t.selected ? p.brandSoftToken : p.surfaceElevatedToken,
              borderToken: t.selected ? p.brandPrimaryToken : p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 62 dp',
            })}
            style={{
              padding: '10px 12px',
              borderRadius: 15,
              backgroundColor: t.selected ? 'rgba(79, 70, 229, 0.06)' : p.surfaceElevated,
              border: t.selected
                ? `1.5px solid ${p.brandPrimary}`
                : `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              flexShrink: 0,
            }}
          >
            <AvatarCircle
              id={`${abId}-${t.id}-av`}
              name={t.name}
              initials={t.initials}
              bgColor={t.bg}
              size={40}
              palette={p}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <SpecText
                id={`${abId}-${t.id}-name`}
                name="Recipient Name"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                {t.name}
              </SpecText>
              <SpecText
                id={`${abId}-${t.id}-sub`}
                name="Recipient Meta"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 400 }}
              >
                {t.sub}
              </SpecText>
            </div>
            <div
              {...inspectAttrs({
                id: `${abId}-${t.id}-chk`,
                name: t.selected ? 'Selected Checkbox' : 'Unselected Checkbox',
                role: 'button',
                bgToken: t.selected ? p.brandPrimaryToken : 'Transparent',
                sizeHint: '22 × 22 dp',
              })}
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: t.selected ? p.brandPrimary : 'transparent',
                border: t.selected ? 'none' : '1.8px solid #CBD5E1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {t.selected && <Check size={13} strokeWidth={3} color="#FFFFFF" />}
            </div>
          </div>
        ))}
      </div>

      {/* Unified Bottom Confirm & Send Dock */}
      <div
        {...inspectAttrs({
          id: `${abId}-send-dock`,
          name: 'Unified Confirm & Send Dock',
          role: 'surface',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × wrapContent',
        })}
        style={{
          backgroundColor: p.bgCanvas,
          borderTop: `1px solid ${p.borderHairline}`,
          padding: '10px 14px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          {selectedChips.map((label, idx) => (
            <span
              key={label}
              {...inspectAttrs({
                id: `${abId}-chip-${idx}`,
                name: `Selected Recipient / ${label}`,
                role: 'chip',
                bgToken: p.threadAccentBgToken,
                colorToken: p.threadAccentTextToken,
              })}
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 999,
                backgroundColor: p.threadAccentBg,
                color: p.threadAccentText,
              }}
            >
              {label}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              flex: 1,
              height: 40,
              borderRadius: 20,
              backgroundColor: p.surfaceSecondary,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 13.5,
              color: p.textTertiary,
            }}
          >
            {captionPlaceholder}
          </div>
          <div
            {...inspectAttrs({
              id: `${abId}-send-btn`,
              name: 'Confirm Send CTA',
              role: 'button',
              bgToken: p.brandPrimaryToken,
              sizeHint: '44 × 44 dp',
            })}
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Send size={17} color="#FFFFFF" />
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

const DEFAULT_TARGETS: UnifiedRecipientItem[] = [
  { id: 't1', name: 'Maya Lin', sub: '@maya.lin · Online', initials: 'ML', bg: '#4F46E5', selected: true },
  { id: 't2', name: 'Design Systems', sub: 'Group · 12 members', initials: 'DS', bg: '#0EA5E9', selected: true },
  { id: 't3', name: 'Arjun Kapoor', sub: '@arjun.k · 1st connection', initials: 'AK', bg: '#10B981', selected: false },
  { id: 't4', name: 'Noah Patel', sub: '@noah.p · 1st connection', initials: 'NP', bg: '#F59E0B', selected: false },
]

export function ForwardRecipientPickerScreen() {
  const abId = 'forward-picker'
  return (
    <UnifiedSendPickerShell
      abId={abId}
      artboardTitle="Forward / Recipient Picker"
      headerTitle="Forward to..."
      headerBadge="2 items"
      payloadBanner={
        <div
          {...inspectAttrs({
            id: `${abId}-fwd-preview`,
            name: 'Forward Payload Summary',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 54 dp',
          })}
          style={{
            padding: '9px 12px',
            borderRadius: 13,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            flexShrink: 0,
          }}
        >
          <Forward size={16} color={p.brandPrimary} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <SpecText
              id={`${abId}-fwd-p-t`}
              name="Forward Preview Title"
              variant="labelMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Forwarding 1 Photo + 1 Message
            </SpecText>
            <SpecText
              id={`${abId}-fwd-p-s`}
              name="Forward Preview Sub"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400 }}
            >
              History_Card_Spec.png · &ldquo;Forwarding both...&rdquo;
            </SpecText>
          </div>
        </div>
      }
      recipients={DEFAULT_TARGETS}
      selectedChips={['Maya Lin', 'Design Systems']}
      captionPlaceholder="Add a message (optional)..."
    />
  )
}

export function ForwardAddConnectionScreen() {
  const abId = 'forward-add-connection'
  return (
    <UnifiedSendPickerShell
      abId={abId}
      artboardTitle="Forward & Share / Add Connection Inline"
      headerTitle="Forward to..."
      headerBadge="Connect + Send"
      searchQuery="@elena.rostova"
      inlineNewUser={{
        name: 'Elena Rostova',
        handle: '@elena.rostova',
        degree: '2nd',
        initials: 'ER',
        bg: '#8B5CF6',
        connectedAndSelected: true,
      }}
      payloadBanner={
        <div
          style={{
            padding: '8px 12px',
            borderRadius: 12,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <AtSign size={14} color={p.brandPrimary} />
          <span style={{ fontSize: 12, color: p.textSecondary }}>
            Connect with a new @User ID and send in one step
          </span>
        </div>
      }
      recipients={[
        { id: 't1', name: 'Maya Lin', sub: '@maya.lin · Online', initials: 'ML', bg: '#4F46E5', selected: true },
        { id: 't3', name: 'Arjun Kapoor', sub: '@arjun.k · 1st connection', initials: 'AK', bg: '#10B981', selected: false },
      ]}
      selectedChips={['+ Elena Rostova', 'Maya Lin']}
      captionPlaceholder="Add an intro note (optional)..."
    />
  )
}

export function ExternalIntentTextScreen() {
  const abId = 'intent-share-text'
  return (
    <UnifiedSendPickerShell
      abId={abId}
      artboardTitle="Share to Threadly / Text & Link (Intent)"
      headerTitle="Share to Threadly"
      isExternalIntent
      headerBadge="From Chrome"
      payloadBanner={
        <div
          {...inspectAttrs({
            id: `${abId}-payload-card`,
            name: 'External Text Intent Payload Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 11,
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1.5px solid ${p.brandPrimary}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                fontWeight: 700,
                color: p.brandPrimary,
              }}
            >
              ACTION_SEND · text/plain
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: p.brandPrimary }}>Edit</span>
          </div>
          <SpecText
            id={`${abId}-intent-url`}
            name="Shared URL Text"
            variant="labelMedium"
            color={p.brandPrimary}
            colorToken={p.brandPrimaryToken}
          >
            https://threadly.app/docs/android-xml-guide
          </SpecText>
          <SpecText
            id={`${abId}-intent-snippet`}
            name="Shared Text Snippet"
            variant="caption"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontWeight: 400 }}
          >
            1:1 mobile dp &amp; sp guide for Threadly components.
          </SpecText>
        </div>
      }
      recipients={DEFAULT_TARGETS}
      selectedChips={['Maya Lin', 'Design Systems']}
      captionPlaceholder="Add a note with this link..."
    />
  )
}

export function ExternalIntentMediaScreen() {
  const abId = 'intent-share-media'
  return (
    <UnifiedSendPickerShell
      abId={abId}
      artboardTitle="Share to Threadly / Media (Intent)"
      headerTitle="Share to Threadly"
      isExternalIntent
      headerBadge="Gallery · 2 items"
      payloadBanner={
        <div
          {...inspectAttrs({
            id: `${abId}-media-strip`,
            name: 'External Media Intent Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 10,
            borderRadius: 14,
            backgroundColor: p.surfaceElevated,
            border: `1.5px solid ${p.brandPrimary}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              color: p.brandPrimary,
            }}
          >
            ACTION_SEND_MULTIPLE · image/* &amp; audio/*
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div
              style={{
                height: 62,
                borderRadius: 10,
                backgroundColor: '#312E81',
                padding: '6px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: '#FFFFFF',
              }}
            >
              <ImageIcon size={18} color="#C7D2FE" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 600 }}>IMG_Design.jpg</div>
                <div style={{ fontSize: 10, opacity: 0.78 }}>1.6 MB</div>
              </div>
            </div>
            <div
              style={{
                height: 62,
                borderRadius: 10,
                backgroundColor: p.threadAccentBg,
                padding: '6px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: p.threadAccentText,
              }}
            >
              <Headphones size={18} color={p.brandPrimary} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 600 }}>Voice_Memo.m4a</div>
                <div style={{ fontSize: 10, opacity: 0.85 }}>0:34</div>
              </div>
            </div>
          </div>
        </div>
      }
      recipients={DEFAULT_TARGETS}
      selectedChips={['Maya Lin', 'Design Systems']}
      captionPlaceholder="Add a caption for shared media..."
    />
  )
}

export function ForwardedChatBubblesScreen() {
  const abId = 'forwarded-chat'

  return (
    <PhoneScreen artboardId={abId} title="Forward / Forwarded Chat Bubbles" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top Thread Header */}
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
            name="Design Systems"
            initials="DS"
            bgColor="#0EA5E9"
            size={36}
            palette={p}
          />
          <div>
            <SpecText
              id={`${abId}-title`}
              name="Thread Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Design Systems
            </SpecText>
            <SpecText
              id={`${abId}-sub`}
              name="Group Subtitle"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              12 members · Forwarded items
            </SpecText>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Phone size={18} color={p.textSecondary} />
          <MoreVertical size={18} color={p.textSecondary} />
        </div>
      </div>

      {/* Forwarded Message Bubbles Stream */}
      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* 1. Incoming Single-Forwarded Text Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-in-fwd-text`,
            name: 'Incoming Forwarded Text Bubble',
            role: 'bubble',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'max 278 dp × wrapContent',
          })}
          style={{
            maxWidth: 278,
            padding: '9px 13px',
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <CornerUpRight size={12} color={p.textTertiary} />
            <SpecText
              id={`${abId}-fwd-lbl-1`}
              name="Forwarded Text"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ fontStyle: 'italic', fontWeight: 500 }}
            >
              Forwarded
            </SpecText>
          </div>

          <SpecText
            id={`${abId}-fwd-body-1`}
            name="Forwarded Body Copy"
            variant="bodyMessage"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Updated token table: Card radius 16 dp, caption 11.5 sp, primary #4F46E5.
          </SpecText>
          <SpecText
            id={`${abId}-fwd-t1`}
            name="Time"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ alignSelf: 'flex-end' }}
          >
            9:41 AM
          </SpecText>
        </div>

        {/* 2. Incoming "Forwarded many times" Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-in-fwd-many`,
            name: 'Incoming Forwarded Many Times Bubble',
            role: 'bubble',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'max 278 dp × wrapContent',
          })}
          style={{
            maxWidth: 278,
            padding: '9px 13px',
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ChevronsRight size={13} color={p.statusWarning} />
            <SpecText
              id={`${abId}-fwd-many-lbl`}
              name="Forwarded Many Times Label"
              variant="caption"
              color={p.statusWarning}
              colorToken={p.statusWarningToken}
              style={{ fontStyle: 'italic', fontWeight: 600 }}
            >
              Forwarded many times
            </SpecText>
          </div>
          <SpecText
            id={`${abId}-fwd-many-body`}
            name="Forwarded Many Body"
            variant="bodyMessage"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Reminder: QA freeze begins Friday 5 PM UTC across all mobile branches.
          </SpecText>
          <SpecText
            id={`${abId}-fwd-t2`}
            name="Time"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ alignSelf: 'flex-end' }}
          >
            9:42 AM
          </SpecText>
        </div>

        {/* 3. Outgoing Forwarded Photo Bubble */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-out-fwd-photo`,
              name: 'Outgoing Forwarded Photo Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '248 dp × wrapContent',
            })}
            style={{
              width: 248,
              padding: 7,
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 4 }}>
              <CornerUpRight size={12} color="rgba(255,255,255,0.8)" />
              <SpecText
                id={`${abId}-out-fwd-lbl`}
                name="Outgoing Forwarded Label"
                variant="caption"
                color="rgba(255,255,255,0.82)"
                colorToken="Text / On Brand Muted"
                style={{ fontStyle: 'italic', fontWeight: 500 }}
              >
                Forwarded
              </SpecText>
            </div>
            <div
              style={{
                height: 98,
                borderRadius: 12,
                backgroundColor: '#312E81',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ImageIcon size={26} color="#C7D2FE" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
              <SpecText
                id={`${abId}-out-fwd-cap`}
                name="Forwarded Caption"
                variant="bodyPreview"
                color="#FFFFFF"
                colorToken={p.brandOnPrimaryToken}
              >
                History_Card_Spec.png
              </SpecText>
              <DoubleCheckIcon size={13} color="#C7D2FE" />
            </div>
          </div>
        </div>

        {/* 4. Outgoing Forwarded PDF Document */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            {...inspectAttrs({
              id: `${abId}-out-fwd-doc`,
              name: 'Outgoing Forwarded File Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: '258 dp × wrapContent',
            })}
            style={{
              width: 258,
              padding: '9px 11px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <CornerUpRight size={11.5} color="rgba(255,255,255,0.8)" />
              <span style={{ fontSize: 11, fontStyle: 'italic', color: 'rgba(255,255,255,0.82)' }}>
                Forwarded
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FileText size={16} color="#FFFFFF" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
                  Threadly_XML_Tokens.pdf
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>1.8 MB · PDF</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}
