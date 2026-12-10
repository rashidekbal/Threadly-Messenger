import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Delete,
  EyeOff,
  Fingerprint,
  KeyRound,
  Lock,
  LockKeyhole,
  ShieldCheck,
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

export function ChatLockFolderPromptScreen() {
  const abId = 'chatlock-folder'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Chat Lock / Locked Folder & Sheet" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      {/* Dimmed Inbox Top Portion with Locked Chats Entry */}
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
            padding: '12px 16px',
            backgroundColor: p.bgCanvas,
            borderBottom: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <SpecText
            id={`${abId}-inbox-title`}
            name="Inbox Title"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Threadly
          </SpecText>
          <LockKeyhole size={18} color={p.brandPrimary} />
        </div>

        {/* Locked Chats Folder Row */}
        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            {...inspectAttrs({
              id: `${abId}-locked-folder`,
              name: 'Locked Chats Folder Banner',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 62 dp',
            })}
            style={{
              padding: '12px 14px',
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${abId}-folder-icon`,
                name: 'Locked Folder Icon Badge',
                role: 'surface',
                bgToken: p.brandSoftToken,
                sizeHint: '38 × 38 dp',
              })}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: p.brandSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Lock size={17} strokeWidth={2.1} color={p.brandPrimary} />
            </div>
            <div style={{ flex: 1 }}>
              <SpecText
                id={`${abId}-folder-title`}
                name="Locked Folder Title"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Locked Chats
              </SpecText>
              <SpecText
                id={`${abId}-folder-sub`}
                name="Locked Count Subtitle"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ fontWeight: 400 }}
              >
                3 hidden conversations · Tap to unlock
              </SpecText>
            </div>
            <ChevronRight size={16} color={p.textTertiary} />
          </div>

          {/* Background Chat Card (Dimmed behind Sheet) */}
          <div
            style={{
              padding: '11px 12px',
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              opacity: 0.55,
            }}
          >
            <AvatarCircle
              id={`${abId}-bg-av`}
              name="Arjun"
              initials="AK"
              bgColor="#0EA5E9"
              size={44}
              palette={p}
            />
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: p.textPrimary }}>Arjun Kapoor</div>
              <div style={{ fontSize: 13, color: p.textSecondary }}>Updated Android XML specs</div>
            </div>
          </div>
        </div>

        {/* Scrim Overlay */}
        <div
          {...inspectAttrs({
            id: `${abId}-scrim`,
            name: 'Modal Backdrop Scrim (42%)',
            role: 'surface',
            bgToken: 'Overlay / Scrim 42%',
            sizeHint: 'fillMaxWidth × flex 1',
          })}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.42)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          {/* Lock Chat Bottom Sheet */}
          <div
            {...inspectAttrs({
              id: `${abId}-sheet`,
              name: 'Lock This Chat Bottom Sheet',
              role: 'surface',
              bgToken: p.bgCanvasToken,
              elevationDp: '12',
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              backgroundColor: p.bgCanvas,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: '12px 22px 22px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              boxShadow: '0 -12px 32px rgba(15, 23, 42, 0.18)',
            }}
          >
            {/* Drag Handle */}
            <div
              {...inspectAttrs({
                id: `${abId}-handle`,
                name: 'Sheet Drag Handle',
                role: 'divider',
                bgToken: p.borderHairlineToken,
                sizeHint: '40 × 4 dp',
              })}
              style={{
                width: 40,
                height: 4,
                borderRadius: 999,
                backgroundColor: '#CBD5E1',
                marginBottom: 4,
              }}
            />

            <div
              {...inspectAttrs({
                id: `${abId}-sheet-badge`,
                name: 'Biometric Lock Badge',
                role: 'surface',
                bgToken: p.brandSoftToken,
                sizeHint: '56 × 56 dp',
              })}
              style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                backgroundColor: p.brandSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Fingerprint size={28} strokeWidth={1.9} color={p.brandPrimary} />
            </div>

            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 5 }}>
              <SpecText
                id={`${abId}-sheet-title`}
                name="Lock Prompt Title"
                variant="screenTitle"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Lock chat with Maya Lin?
              </SpecText>
              <SpecText
                id={`${abId}-sheet-sub`}
                name="Lock Prompt Description"
                variant="bodyPreview"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ lineHeight: '19px' }}
              >
                This chat moves to Locked Chats and hides message previews in notifications.
              </SpecText>
            </div>

            {/* Feature Bullets */}
            <div
              {...inspectAttrs({
                id: `${abId}-bullets-box`,
                name: 'Lock Guarantees Card',
                role: 'surface',
                bgToken: p.surfacePrimaryToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 14,
                backgroundColor: p.surfacePrimary,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <EyeOff size={15} color={p.brandPrimary} />
                <SpecText
                  id={`${abId}-b1`}
                  name="Bullet 1"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  Notifications show &ldquo;New message&rdquo; without sender or text
                </SpecText>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={15} color="#10B981" />
                <SpecText
                  id={`${abId}-b2`}
                  name="Bullet 2"
                  variant="caption"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                  style={{ fontWeight: 400 }}
                >
                  Unlock with Fingerprint, Face ID, or Secret Code
                </SpecText>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 10, width: '100%', marginTop: 2 }}>
              <div
                {...inspectAttrs({
                  id: `${abId}-cancel-btn`,
                  name: 'Cancel Lock Button',
                  role: 'button',
                  bgToken: p.surfaceSecondaryToken,
                  sizeHint: 'flex 1 × 46 dp',
                })}
                style={{
                  flex: 1,
                  height: 46,
                  borderRadius: 13,
                  backgroundColor: p.surfaceSecondary,
                  color: p.textPrimary,
                  fontSize: 14,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Cancel
              </div>
              <div
                {...inspectAttrs({
                  id: `${abId}-confirm-btn`,
                  name: 'Confirm Lock Chat CTA',
                  role: 'button',
                  bgToken: p.brandPrimaryToken,
                  colorToken: p.brandOnPrimaryToken,
                  sizeHint: '1.4fr × 46 dp',
                })}
                style={{
                  flex: 1.4,
                  height: 46,
                  borderRadius: 13,
                  backgroundColor: p.brandPrimary,
                  color: '#FFFFFF',
                  fontSize: 14,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <Lock size={15} />
                <span>Lock Chat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

function BiometricGateBase({
  artboardId,
  title,
  palette: p,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
}) {
  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Top Back */}
      <div
        style={{
          height: 52,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: p.surfacePrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowLeft size={18} color={p.textPrimary} />
        </div>
        <span
          {...inspectAttrs({
            id: `${artboardId}-e2ee-tag`,
            name: 'Locked Vault Pill',
            role: 'badge',
            bgToken: p.threadAccentBgToken,
            colorToken: p.threadAccentTextToken,
          })}
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: '4px 10px',
            borderRadius: 999,
            backgroundColor: p.threadAccentBg,
            color: p.threadAccentText,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Lock size={11} />
          Chat Lock Active
        </span>
      </div>

      {/* Center Lock Gate */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-vault-body`,
          name: 'Biometric Lock Gate Body',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          padding: '28px 28px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 28 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-lock-badge`,
              name: 'Vault Lock Squircle',
              role: 'surface',
              bgToken: p.brandSoftToken,
              sizeHint: '68 × 68 dp',
            })}
            style={{
              width: 68,
              height: 68,
              borderRadius: 22,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LockKeyhole size={30} strokeWidth={1.9} color={p.brandPrimary} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <SpecText
              id={`${artboardId}-title`}
              name="Locked Chat Title"
              variant="brandTitle"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Locked Chat
            </SpecText>
            <SpecText
              id={`${artboardId}-sub`}
              name="Biometric Prompt Copy"
              variant="bodyPreview"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              Verify with Fingerprint or Face ID to view Maya Lin&apos;s messages.
            </SpecText>
          </div>
        </div>

        {/* Concentric Biometric Ring */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-bio-outer`,
            name: 'Biometric Sensor Outer Ring',
            role: 'button',
            bgToken: p.brandSoftToken,
            sizeHint: '108 × 108 dp',
          })}
          style={{
            width: 108,
            height: 108,
            borderRadius: 999,
            backgroundColor: p.brandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            {...inspectAttrs({
              id: `${artboardId}-bio-inner`,
              name: 'Biometric Sensor Core',
              role: 'button',
              bgToken: p.brandPrimaryToken,
              sizeHint: '74 × 74 dp',
            })}
            style={{
              width: 74,
              height: 74,
              borderRadius: 999,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 26px rgba(79, 70, 229, 0.35)',
            }}
          >
            <Fingerprint size={36} strokeWidth={1.8} color="#FFFFFF" />
          </div>
        </div>

        {/* Bottom Switch to Secret Code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
          <SpecText
            id={`${artboardId}-sensor-hint`}
            name="Sensor Status Text"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
          >
            Touch the fingerprint sensor
          </SpecText>

          <div
            {...inspectAttrs({
              id: `${artboardId}-use-pin-btn`,
              name: 'Use Secret Code Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 48 dp',
            })}
            style={{
              height: 48,
              borderRadius: 14,
              backgroundColor: p.surfaceSecondary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <KeyRound size={16} color={p.textPrimary} />
            <SpecText
              id={`${artboardId}-use-pin-lbl`}
              name="Secret Code Button Label"
              variant="labelMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
              style={{ fontSize: 14 }}
            >
              Use Secret Code
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ChatLockBiometricScreen() {
  return (
    <BiometricGateBase
      artboardId="chatlock-biometric"
      title="Chat Lock / Biometric Gate"
      palette={LIGHT_PALETTE}
    />
  )
}

export function ChatLockDarkScreen() {
  return (
    <BiometricGateBase
      artboardId="chatlock-dark"
      title="Chat Lock / Dark Mode"
      palette={DARK_PALETTE}
    />
  )
}

export function ChatLockPinErrorScreen() {
  const abId = 'chatlock-pin-error'
  const p = LIGHT_PALETTE
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'bio', '0', 'del']

  return (
    <PhoneScreen artboardId={abId} title="Chat Lock / Secret Code Error" palette={p}>
      <StatusBar artboardId={abId} palette={p} />

      <div style={{ height: 50, padding: '0 16px', display: 'flex', alignItems: 'center' }}>
        <ArrowLeft size={20} color={p.textPrimary} />
      </div>

      <div
        style={{
          flex: 1,
          padding: '12px 26px 18px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              backgroundColor: '#FEE2E2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <KeyRound size={24} color={p.statusDanger} />
          </div>
          <SpecText
            id={`${abId}-title`}
            name="Secret Code Title"
            variant="screenTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Enter Secret Code
          </SpecText>

          {/* 6 PIN Dots (Error Red Ring) */}
          <div
            {...inspectAttrs({
              id: `${abId}-dots-row`,
              name: 'Secret Code PIN Dots (Error)',
              role: 'row',
              sizeHint: 'wrapContent × 24 dp',
            })}
            style={{ display: 'flex', gap: 12, marginTop: 10, marginBottom: 6 }}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                {...inspectAttrs({
                  id: `${abId}-dot-${i + 1}`,
                  name: `PIN Dot ${i + 1}`,
                  role: 'badge',
                  bgToken: p.statusDangerToken,
                  sizeHint: '14 × 14 dp',
                })}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: p.statusDanger,
                }}
              />
            ))}
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-err-pill`,
              name: 'Incorrect PIN Banner',
              role: 'badge',
              bgToken: 'Semantic / Red Soft',
            })}
            style={{
              padding: '5px 11px',
              borderRadius: 999,
              backgroundColor: '#FEE2E2',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <AlertCircle size={13} color={p.statusDanger} />
            <SpecText
              id={`${abId}-err-text`}
              name="Incorrect PIN Text"
              variant="caption"
              color={p.statusDanger}
              colorToken={p.statusDangerToken}
              style={{ fontWeight: 600 }}
            >
              Incorrect secret code · 4 attempts left
            </SpecText>
          </div>
        </div>

        {/* Numeric Keypad */}
        <div
          {...inspectAttrs({
            id: `${abId}-keypad`,
            name: 'Secret Code Keypad Grid',
            role: 'column',
            sizeHint: '276 × 288 dp',
          })}
          style={{
            width: 276,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 14,
          }}
        >
          {keys.map((k) => {
            const isAction = k === 'bio' || k === 'del'
            return (
              <div
                key={k}
                {...inspectAttrs({
                  id: `${abId}-key-${k}`,
                  name: `Keypad Key / ${k}`,
                  role: 'button',
                  bgToken: isAction ? 'Transparent' : p.surfacePrimaryToken,
                  borderToken: isAction ? undefined : p.borderHairlineToken,
                  sizeHint: '68 × 62 dp',
                })}
                style={{
                  height: 62,
                  borderRadius: 18,
                  backgroundColor: isAction ? 'transparent' : p.surfacePrimary,
                  border: isAction ? 'none' : `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {k === 'bio' ? (
                  <Fingerprint size={24} color={p.brandPrimary} />
                ) : k === 'del' ? (
                  <Delete size={22} color={p.textSecondary} />
                ) : (
                  <SpecText
                    id={`${abId}-key-${k}-lbl`}
                    name={`Digit ${k}`}
                    variant="brandTitle"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                    style={{ fontSize: 22 }}
                  >
                    {k}
                  </SpecText>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}
