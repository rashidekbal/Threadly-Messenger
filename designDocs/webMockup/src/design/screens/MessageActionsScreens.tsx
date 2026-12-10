import {
  ArrowLeft,
  Ban,
  Check,
  Copy,
  Flame,
  Forward,
  Heart,
  Info,
  Pencil,
  Reply,
  ShieldCheck,
  ThumbsUp,
  Trash2,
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
import { LIGHT_PALETTE } from '../tokens'

const p = LIGHT_PALETTE

export function MessageActionMenuScreen() {
  const abId = 'msg-action-menu'

  const menuItems = [
    { id: 'reply', label: 'Reply', icon: <Reply size={16} color={p.textPrimary} />, danger: false },
    { id: 'forward', label: 'Forward', icon: <Forward size={16} color={p.textPrimary} />, danger: false },
    { id: 'copy', label: 'Copy text', icon: <Copy size={16} color={p.textPrimary} />, danger: false },
    { id: 'edit', label: 'Edit message', icon: <Pencil size={16} color={p.brandPrimary} />, danger: false, highlight: true },
    { id: 'info', label: 'Message info', icon: <Info size={16} color={p.textPrimary} />, danger: false },
    { id: 'delete', label: 'Delete', icon: <Trash2 size={16} color={p.statusDanger} />, danger: true },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Message / Selection & Action Menu" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Top Selection Bar */}
      <div
        {...inspectAttrs({
          id: `${abId}-cab`,
          name: 'Message Selection Top Bar',
          role: 'row',
          bgToken: p.brandPrimaryToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
          padding: '0 14px',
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
            id={`${abId}-count`}
            name="Selected Count"
            variant="screenTitle"
            color="#FFFFFF"
            colorToken={p.brandOnPrimaryToken}
          >
            1 selected
          </SpecText>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Reply size={18} color="#FFFFFF" />
          <Pencil size={17} color="#FFFFFF" />
          <Trash2 size={18} color="#FFFFFF" />
          <Info size={18} color="#FFFFFF" />
        </div>
      </div>

      {/* Dimmed Stream + Focused Bubble + Popover Menu */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          position: 'relative',
        }}
      >
        <div
          style={{
            maxWidth: 255,
            padding: '9px 13px',
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            fontSize: 13.5,
            color: p.textSecondary,
            opacity: 0.55,
          }}
        >
          Did we finalize the Android dp/sp tokens?
        </div>

        {/* Quick Reaction Tray */}
        <div
          {...inspectAttrs({
            id: `${abId}-rx-tray`,
            name: 'Quick Reaction Bar',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            elevationDp: '6',
            sizeHint: 'wrapContent × 40 dp',
          })}
          style={{
            alignSelf: 'flex-end',
            height: 40,
            padding: '0 12px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            boxShadow: '0 8px 22px rgba(15, 23, 42, 0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <Heart size={16} color="#E11D48" fill="#E11D48" />
          <ThumbsUp size={16} color={p.brandPrimary} />
          <Flame size={16} color="#F59E0B" />
        </div>

        {/* Selected Outgoing Bubble */}
        <div
          {...inspectAttrs({
            id: `${abId}-selected-bubble`,
            name: 'Selected Outgoing Message',
            role: 'bubble',
            bgToken: p.bubbleOutgoingToken,
            sizeHint: 'max 276 dp × wrapContent',
          })}
          style={{
            alignSelf: 'flex-end',
            maxWidth: 276,
            padding: '10px 14px',
            borderRadius: '18px 18px 4px 18px',
            backgroundColor: p.bubbleOutgoing,
            boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <SpecText
            id={`${abId}-bubble-txt`}
            name="Selected Message Body"
            variant="bodyMessage"
            color="#FFFFFF"
            colorToken={p.brandOnPrimaryToken}
          >
            Let us lock the 1:1 Android dp spec today.
          </SpecText>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, alignSelf: 'flex-end' }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>9:35 AM</span>
            <DoubleCheckIcon size={13} color="#C7D2FE" />
          </div>
        </div>

        {/* Context Action Menu Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-menu-card`,
            name: 'Message Context Menu',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            elevationDp: '8',
            sizeHint: '220 dp × wrapContent',
          })}
          style={{
            alignSelf: 'flex-end',
            width: 220,
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            boxShadow: '0 14px 32px rgba(15, 23, 42, 0.16)',
            overflow: 'hidden',
          }}
        >
          {menuItems.map((item, idx) => (
            <div
              key={item.id}
              {...inspectAttrs({
                id: `${abId}-opt-${item.id}`,
                name: `Action / ${item.label}`,
                role: 'row',
                bgToken: item.highlight ? p.brandSoftToken : p.surfaceElevatedToken,
                sizeHint: 'fillMaxWidth × 42 dp',
              })}
              style={{
                height: 42,
                padding: '0 14px',
                backgroundColor: item.highlight ? 'rgba(79, 70, 229, 0.06)' : p.surfaceElevated,
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <SpecText
                id={`${abId}-opt-${item.id}-lbl`}
                name={`${item.label} Label`}
                variant="labelMedium"
                color={
                  item.danger
                    ? p.statusDanger
                    : item.highlight
                      ? p.brandPrimary
                      : p.textPrimary
                }
                colorToken={
                  item.danger
                    ? p.statusDangerToken
                    : item.highlight
                      ? p.brandPrimaryToken
                      : p.textPrimaryToken
                }
                style={{ fontSize: 13.5 }}
              >
                {item.label}
              </SpecText>
              {item.icon}
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function MessageDeleteDialogScreen() {
  const abId = 'msg-delete-dialog'

  return (
    <PhoneScreen artboardId={abId} title="Message / Delete for Me & Everyone" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 56,
            padding: '0 14px',
            backgroundColor: p.bgCanvas,
            borderBottom: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <ArrowLeft size={20} color={p.textPrimary} />
          <AvatarCircle
            id={`${abId}-av`}
            name="Maya Lin"
            initials="ML"
            bgColor="#4F46E5"
            size={34}
            palette={p}
          />
          <span style={{ fontSize: 15, fontWeight: 600, color: p.textPrimary }}>Maya Lin</span>
        </div>

        {/* Scrim + Center Modal */}
        <div
          {...inspectAttrs({
            id: `${abId}-scrim`,
            name: 'Delete Modal Scrim (45%)',
            role: 'surface',
            bgToken: 'Overlay / Scrim 45%',
            sizeHint: 'fillMaxWidth × flex 1',
          })}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-dialog`,
              name: 'Delete Message Dialog Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              elevationDp: '12',
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              width: '100%',
              borderRadius: 22,
              backgroundColor: p.surfaceElevated,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 20px 44px rgba(15, 23, 42, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  backgroundColor: '#FEE2E2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Trash2 size={18} color={p.statusDanger} />
              </div>
              <SpecText
                id={`${abId}-dialog-title`}
                name="Delete Dialog Title"
                variant="screenTitle"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Delete message?
              </SpecText>
            </div>

            <SpecText
              id={`${abId}-dialog-sub`}
              name="Delete Dialog Description"
              variant="bodyPreview"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ lineHeight: '19px' }}
            >
              Deleting for everyone removes this message for all participants in this chat.
            </SpecText>

            {/* Delete for Everyone */}
            <div
              {...inspectAttrs({
                id: `${abId}-del-everyone`,
                name: 'Delete for Everyone Button',
                role: 'button',
                bgToken: p.statusDangerToken,
                colorToken: p.brandOnPrimaryToken,
                sizeHint: 'fillMaxWidth × 44 dp',
              })}
              style={{
                height: 44,
                borderRadius: 12,
                backgroundColor: p.statusDanger,
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Delete for everyone
            </div>

            {/* Delete for Me */}
            <div
              {...inspectAttrs({
                id: `${abId}-del-me`,
                name: 'Delete for Me Button',
                role: 'button',
                bgToken: 'Semantic / Red Soft',
                colorToken: p.statusDangerToken,
                sizeHint: 'fillMaxWidth × 44 dp',
              })}
              style={{
                height: 44,
                borderRadius: 12,
                backgroundColor: '#FEE2E2',
                color: p.statusDanger,
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Delete for me
            </div>

            {/* Cancel */}
            <div
              {...inspectAttrs({
                id: `${abId}-cancel`,
                name: 'Cancel Delete Button',
                role: 'button',
                bgToken: p.surfaceSecondaryToken,
                sizeHint: 'fillMaxWidth × 42 dp',
              })}
              style={{
                height: 42,
                borderRadius: 12,
                backgroundColor: p.surfaceSecondary,
                color: p.textPrimary,
                fontSize: 13.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Cancel
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function MessageEditComposerScreen() {
  const abId = 'msg-edit-composer'

  return (
    <PhoneScreen artboardId={abId} title="Message / Editing Message" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 56,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <ArrowLeft size={20} color={p.textPrimary} />
        <AvatarCircle
          id={`${abId}-av`}
          name="Maya Lin"
          initials="ML"
          bgColor="#4F46E5"
          size={36}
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
            id={`${abId}-sub`}
            name="Online Status"
            variant="caption"
            color={p.statusOnline}
            colorToken={p.statusOnlineToken}
          >
            Online
          </SpecText>
        </div>
      </div>

      {/* Chat Stream */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          gap: 10,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            maxWidth: 260,
            padding: '10px 13px',
            borderRadius: '18px 18px 18px 4px',
            backgroundColor: '#FFFFFF',
            border: `1px solid ${p.borderHairline}`,
            fontSize: 14,
            color: p.textPrimary,
          }}
        >
          Did we finalize the Android dp/sp tokens?
        </div>

        <div
          style={{
            alignSelf: 'flex-end',
            maxWidth: 266,
            padding: '10px 13px',
            borderRadius: '18px 18px 4px 18px',
            backgroundColor: p.bubbleOutgoing,
            border: '2px solid #A5B4FC',
            fontSize: 14,
            color: '#FFFFFF',
          }}
        >
          Let us lock the 1:1 Android dp spec today.
        </div>
      </div>

      {/* Docked Edit Composer */}
      <div
        {...inspectAttrs({
          id: `${abId}-edit-dock`,
          name: 'Edit Message Composer Dock',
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
          gap: 9,
        }}
      >
        {/* Editing Context Banner */}
        <div
          {...inspectAttrs({
            id: `${abId}-edit-banner`,
            name: 'Editing Message Banner',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × 48 dp',
          })}
          style={{
            height: 48,
            borderRadius: 12,
            backgroundColor: p.threadAccentBg,
            padding: '0 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <Pencil size={15} color={p.brandPrimary} style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <SpecText
                id={`${abId}-edit-title`}
                name="Editing Banner Title"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 700 }}
              >
                Edit message
              </SpecText>
              <SpecText
                id={`${abId}-edit-orig`}
                name="Original Message Excerpt"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                Let us lock the 1:1 Android dp spec today.
              </SpecText>
            </div>
          </div>
          <X size={16} color={p.textSecondary} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-edit-input`,
              name: 'Edit Message Text Field',
              role: 'input',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: 'flex 1 × 44 dp',
            })}
            style={{
              flex: 1,
              minHeight: 44,
              borderRadius: 20,
              backgroundColor: p.surfaceSecondary,
              border: `1.5px solid ${p.brandPrimary}`,
              padding: '9px 14px',
              fontSize: 14,
              lineHeight: '19px',
              color: p.textPrimary,
            }}
          >
            Let us lock the 1:1 Android dp &amp; sp spec before 5 PM
          </div>
          <div
            {...inspectAttrs({
              id: `${abId}-save-edit-btn`,
              name: 'Save Edited Message CTA',
              role: 'button',
              bgToken: p.statusOnlineToken,
              sizeHint: '42 × 42 dp',
            })}
            style={{
              width: 42,
              height: 42,
              borderRadius: 999,
              backgroundColor: p.statusOnline,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Check size={19} strokeWidth={2.6} color="#FFFFFF" />
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function MessageEditedDeletedCardsScreen() {
  const abId = 'msg-edited-deleted'

  return (
    <PhoneScreen artboardId={abId} title="Message / Edited & Deleted Cards" palette={p}>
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
        <SpecText
          id={`${abId}-header`}
          name="Header Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
          style={{ fontSize: 16 }}
        >
          Edited &amp; Deleted Message Cards
        </SpecText>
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
        {/* 1. Outgoing Edited Message Card */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Outgoing Edited Message Card
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-out-edited`,
              name: 'Outgoing Edited Message Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 282 dp × wrapContent',
            })}
            style={{
              maxWidth: 282,
              padding: '10px 14px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${abId}-out-ed-txt`}
              name="Edited Message Text"
              variant="bodyMessage"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
            >
              Let us lock the 1:1 Android dp &amp; sp spec before 5 PM
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, alignSelf: 'flex-end' }}>
              <SpecText
                id={`${abId}-out-ed-tag`}
                name="Edited Badge Label"
                variant="caption"
                color="rgba(255,255,255,0.78)"
                colorToken="Text / On Brand Muted"
                style={{ fontStyle: 'italic' }}
              >
                Edited · 9:36 AM
              </SpecText>
              <DoubleCheckIcon size={13} color="#C7D2FE" />
            </div>
          </div>
        </div>

        {/* 2. Incoming Edited Message Card */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Incoming Edited Message Card
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-in-edited`,
              name: 'Incoming Edited Message Bubble',
              role: 'bubble',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'max 278 dp × wrapContent',
            })}
            style={{
              maxWidth: 278,
              padding: '10px 14px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#FFFFFF',
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${abId}-in-ed-txt`}
              name="Incoming Edited Text"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Updated XML layout uploaded — ready for review.
            </SpecText>
            <SpecText
              id={`${abId}-in-ed-tag`}
              name="Incoming Edited Label"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ alignSelf: 'flex-end', fontStyle: 'italic' }}
            >
              Edited · 9:38 AM
            </SpecText>
          </div>
        </div>

        {/* 3. Outgoing Deleted for Everyone Card */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Outgoing Deleted for Everyone
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-out-deleted`,
              name: 'You Deleted Message Bubble',
              role: 'bubble',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'wrapContent × 40 dp',
            })}
            style={{
              height: 40,
              padding: '0 13px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.surfaceSecondary,
              border: `1px solid ${p.borderHairline}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <Ban size={13.5} color={p.textTertiary} />
            <SpecText
              id={`${abId}-out-del-txt`}
              name="Deleted Placeholder Copy"
              variant="bodyPreview"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ fontStyle: 'italic' }}
            >
              You deleted this message
            </SpecText>
          </div>
        </div>

        {/* 4. Incoming Deleted for Everyone Card */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, color: p.textTertiary }}>
            Incoming Deleted for Everyone
          </span>
          <div
            {...inspectAttrs({
              id: `${abId}-in-deleted`,
              name: 'This Message Was Deleted Bubble',
              role: 'bubble',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'wrapContent × 40 dp',
            })}
            style={{
              height: 40,
              padding: '0 13px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: p.surfaceSecondary,
              border: `1px solid ${p.borderHairline}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <Ban size={13.5} color={p.textTertiary} />
            <SpecText
              id={`${abId}-in-del-txt`}
              name="Incoming Deleted Copy"
              variant="bodyPreview"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
              style={{ fontStyle: 'italic' }}
            >
              This message was deleted
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function MessageInfoScreen() {
  const abId = 'msg-info-screen'

  return (
    <PhoneScreen artboardId={abId} title="Message / Message Info (Sent, State, Seen)" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div
        style={{
          height: 54,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          borderBottom: `1px solid ${p.borderHairline}`,
          flexShrink: 0,
        }}
      >
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText
          id={`${abId}-title`}
          name="Message Info Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          Message info
        </SpecText>
      </div>

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflowY: 'auto',
        }}
      >
        {/* Message Preview Backdrop */}
        <div
          {...inspectAttrs({
            id: `${abId}-preview-stage`,
            name: 'Message Preview Stage',
            role: 'surface',
            bgToken: 'Texture / Thread Weave',
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: '18px 16px',
            backgroundColor: '#EEF1F7',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            {...inspectAttrs({
              id: `${abId}-bubble`,
              name: 'Inspected Outgoing Bubble',
              role: 'bubble',
              bgToken: p.bubbleOutgoingToken,
              sizeHint: 'max 282 dp × wrapContent',
            })}
            style={{
              maxWidth: 282,
              padding: '10px 14px',
              borderRadius: '18px 18px 4px 18px',
              backgroundColor: p.bubbleOutgoing,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <SpecText
              id={`${abId}-bubble-txt`}
              name="Message Body"
              variant="bodyMessage"
              color="#FFFFFF"
              colorToken={p.brandOnPrimaryToken}
            >
              Let us lock the 1:1 Android dp &amp; sp spec before 5 PM
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, alignSelf: 'flex-end' }}>
              <span style={{ fontSize: 11, fontStyle: 'italic', color: 'rgba(255,255,255,0.82)' }}>
                Edited · 9:35 AM
              </span>
              <DoubleCheckIcon size={13} color="#A5F3FC" />
            </div>
          </div>
        </div>

        {/* Delivery & Seen Timeline Card */}
        <div style={{ padding: '0 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-timeline-card`,
              name: 'Delivery & Seen Status Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              overflow: 'hidden',
            }}
          >
            {/* Seen / Read */}
            <div
              {...inspectAttrs({
                id: `${abId}-row-seen`,
                name: 'Read / Seen Status Row',
                role: 'row',
                sizeHint: 'fillMaxWidth × 62 dp',
              })}
              style={{
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <DoubleCheckIcon size={17} color={p.brandPrimary} />
                <div>
                  <SpecText
                    id={`${abId}-seen-lbl`}
                    name="Seen Label"
                    variant="titleMedium"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                  >
                    Read (Seen)
                  </SpecText>
                  <SpecText
                    id={`${abId}-seen-sub`}
                    name="Seen Recipient"
                    variant="caption"
                    color={p.textSecondary}
                    colorToken={p.textSecondaryToken}
                    style={{ fontWeight: 400 }}
                  >
                    Maya Lin · Viewed 2m after delivery
                  </SpecText>
                </div>
              </div>
              <SpecText
                id={`${abId}-seen-time`}
                name="Seen Timestamp"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 600 }}
              >
                Today, 9:37 AM
              </SpecText>
            </div>

            {/* Delivered */}
            <div
              {...inspectAttrs({
                id: `${abId}-row-delivered`,
                name: 'Delivered Status Row',
                role: 'row',
                sizeHint: 'fillMaxWidth × 56 dp',
              })}
              style={{
                padding: '12px 14px',
                borderTop: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <DoubleCheckIcon size={17} color={p.textTertiary} />
                <SpecText
                  id={`${abId}-deliv-lbl`}
                  name="Delivered Label"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  Delivered
                </SpecText>
              </div>
              <SpecText
                id={`${abId}-deliv-time`}
                name="Delivered Timestamp"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                Today, 9:35 AM
              </SpecText>
            </div>

            {/* Sent */}
            <div
              {...inspectAttrs({
                id: `${abId}-row-sent`,
                name: 'Sent Status Row',
                role: 'row',
                sizeHint: 'fillMaxWidth × 56 dp',
              })}
              style={{
                padding: '12px 14px',
                borderTop: `1px solid ${p.borderHairline}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Check size={16} color={p.textTertiary} />
                <SpecText
                  id={`${abId}-sent-lbl`}
                  name="Sent Label"
                  variant="titleMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  Sent
                </SpecText>
              </div>
              <SpecText
                id={`${abId}-sent-time`}
                name="Sent Timestamp"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                Today, 9:35 AM
              </SpecText>
            </div>
          </div>

          {/* Edit History & E2EE Card */}
          <div
            {...inspectAttrs({
              id: `${abId}-meta-card`,
              name: 'Edit & Encryption Info Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              padding: 12,
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Pencil size={13} color={p.brandPrimary} />
              <SpecText
                id={`${abId}-edit-meta`}
                name="Edit Timestamp Copy"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                Edited once · Today, 9:36 AM
              </SpecText>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <ShieldCheck size={13} color={p.statusOnline} />
              <SpecText
                id={`${abId}-e2ee-meta`}
                name="Encryption Status"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                End-to-end encrypted · State: Read
              </SpecText>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}
