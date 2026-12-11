import {
  AlertCircle,
  ArrowLeft,
  AtSign,
  Briefcase,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  Image as ImageIcon,
  Lock,
  Mail,
  Moon,
  Palette,
  Pencil,
  PhoneOff,
  QrCode,
  RotateCw,
  ShieldCheck,
  Trash2,
  User,
  X,
  ZoomIn,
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

function HeaderBar({
  artboardId,
  palette: p,
  title,
  rightSlot,
}: {
  artboardId: string
  palette: ThreadlyPalette
  title: string
  rightSlot?: React.ReactNode
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-header`,
        name: 'Top Header Bar',
        role: 'row',
        bgToken: p.bgCanvasToken,
        borderToken: p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 52 dp',
      })}
      style={{
        height: 52,
        padding: '0 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: p.bgCanvas,
        borderBottom: `1px solid ${p.borderHairline}`,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          {...inspectAttrs({
            id: `${artboardId}-back-btn`,
            name: 'Back Button',
            role: 'button',
            colorToken: p.textPrimaryToken,
            sizeHint: '24 × 24 dp',
          })}
          style={{ display: 'inline-flex', color: p.textPrimary }}
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </span>
        <SpecText
          id={`${artboardId}-title`}
          name="Header Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          {title}
        </SpecText>
      </div>
      {rightSlot ?? <div style={{ width: 24 }} />}
    </div>
  )
}

// ---------------------------------------------------------------------------
// 1. My Profile Overview (View & Entry to Edit Pic, About, User ID)
// ---------------------------------------------------------------------------
function MyProfileOverviewBase({
  artboardId,
  palette: p,
}: {
  artboardId: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen
      artboardId={artboardId}
      title={`My Profile / Overview (${isDark ? 'Dark' : 'Light'})`}
      palette={p}
    >
      <StatusBar artboardId={artboardId} palette={p} />
      <HeaderBar
        artboardId={artboardId}
        palette={p}
        title="My Profile"
        rightSlot={
          <div
            {...inspectAttrs({
              id: `${artboardId}-qr-btn`,
              name: 'Share QR Button',
              role: 'button',
              bgToken: p.threadAccentBgToken,
              sizeHint: '34 × 34 dp',
              notes: 'Opens My Profile & QR Card',
            })}
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: p.threadAccentBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <QrCode size={17} color={p.brandPrimary} />
          </div>
        }
      />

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
        {/* Profile Avatar Hero Card */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-hero-card`,
            name: 'Profile Hero Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            borderRadius: 20,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div style={{ position: 'relative' }}>
            <AvatarCircle
              id={`${artboardId}-avatar`}
              name="My Profile Photo"
              initials="AR"
              bgColor={p.brandPrimary}
              bgToken={p.brandPrimaryToken}
              size={88}
              palette={p}
            />
            <div
              {...inspectAttrs({
                id: `${artboardId}-edit-pic-fab`,
                name: 'Edit Profile Picture Button',
                role: 'button',
                bgToken: p.brandPrimaryToken,
                borderToken: p.surfaceElevatedToken,
                sizeHint: '30 × 30 dp',
                notes: 'Opens Edit Profile Photo Sheet',
              })}
              style={{
                position: 'absolute',
                right: -2,
                bottom: -2,
                width: 30,
                height: 30,
                borderRadius: 999,
                backgroundColor: p.brandPrimary,
                border: `2.5px solid ${p.surfaceElevated}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Camera size={14} color="#FFFFFF" strokeWidth={2.2} />
            </div>
          </div>

          <SpecText
            id={`${artboardId}-display-name`}
            name="Display Name"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Alex Rivera
          </SpecText>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <SpecText
              id={`${artboardId}-handle-pill`}
              name="Public User ID"
              variant="titleMedium"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
            >
              @alex.rivera
            </SpecText>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 8px',
                borderRadius: 999,
                backgroundColor: p.threadAccentBg,
              }}
            >
              <CheckCircle2 size={11} color={p.statusOnline} />
              <SpecText
                id={`${artboardId}-active-tag`}
                name="Active Status Tag"
                variant="badge"
                color={p.threadAccentText}
                colorToken={p.threadAccentTextToken}
              >
                Active
              </SpecText>
            </div>
          </div>

          {/* Quick Actions */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              width: '100%',
              marginTop: 6,
            }}
          >
            {[
              { id: 'photo', label: 'Change Pic', icon: <Camera size={15} color={p.brandPrimary} /> },
              { id: 'copy', label: 'Copy ID', icon: <Copy size={15} color={p.brandPrimary} /> },
              { id: 'preview', label: 'Public View', icon: <Eye size={15} color={p.textSecondary} /> },
            ].map((act) => (
              <div
                key={act.id}
                {...inspectAttrs({
                  id: `${artboardId}-qa-${act.id}`,
                  name: `${act.label} Quick Action`,
                  role: 'button',
                  bgToken: p.surfacePrimaryToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: '104 × 54 dp',
                })}
                style={{
                  padding: '8px 6px',
                  borderRadius: 12,
                  backgroundColor: p.surfacePrimary,
                  border: `1px solid ${p.borderHairline}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                {act.icon}
                <SpecText
                  id={`${artboardId}-qa-lbl-${act.id}`}
                  name={act.label}
                  variant="badge"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {act.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Editable Identity Section */}
        <SpecText
          id={`${artboardId}-sec-id`}
          name="Identity Section Label"
          variant="caption"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          PUBLIC IDENTITY
        </SpecText>

        <div
          {...inspectAttrs({
            id: `${artboardId}-identity-card`,
            name: 'Editable Identity Fields Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
          })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {[
            {
              id: 'name',
              label: 'Display Name',
              value: 'Alex Rivera',
              hint: 'Shown to connections and in group chats.',
              icon: <User size={17} color={p.brandPrimary} />,
            },
            {
              id: 'userid',
              label: 'User ID',
              value: '@alex.rivera',
              hint: 'Unique public handle used for Discover and direct adds.',
              icon: <AtSign size={17} color={p.brandPrimary} />,
            },
            {
              id: 'about',
              label: 'About',
              value: 'Product Engineer • Designing encrypted messaging.',
              hint: 'Visible according to Privacy → About visibility.',
              icon: <Pencil size={17} color={p.brandPrimary} />,
            },
          ].map((row, idx) => (
            <div
              key={row.id}
              {...inspectAttrs({
                id: `${artboardId}-row-${row.id}`,
                name: `Edit ${row.label} Row`,
                role: 'row',
                bgToken: p.surfaceElevatedToken,
                notes: `Tapping opens Edit ${row.label} screen`,
              })}
              style={{
                padding: '12px 14px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  backgroundColor: p.threadAccentBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {row.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SpecText
                  id={`${artboardId}-lbl-${row.id}`}
                  name={`${row.label} Label`}
                  variant="badge"
                  color={p.textTertiary}
                  colorToken={p.textTertiaryToken}
                >
                  {row.label}
                </SpecText>
                <SpecText
                  id={`${artboardId}-val-${row.id}`}
                  name={`${row.label} Value`}
                  variant="bodyPreview"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                  style={{ fontWeight: 600 }}
                >
                  {row.value}
                </SpecText>
                <SpecText
                  id={`${artboardId}-hint-${row.id}`}
                  name={`${row.label} Hint`}
                  variant="badge"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                >
                  {row.hint}
                </SpecText>
              </div>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-edit-btn-${row.id}`,
                  name: `Edit ${row.label} Icon`,
                  role: 'button',
                  colorToken: p.brandPrimaryToken,
                  sizeHint: '28 × 28 dp',
                })}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  backgroundColor: p.surfacePrimary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Pencil size={14} color={p.brandPrimary} />
              </div>
            </div>
          ))}
        </div>

        {/* Account Verification & Privacy Summary */}
        <SpecText
          id={`${artboardId}-sec-acct`}
          name="Account Info Header"
          variant="caption"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          ACCOUNT & VISIBILITY
        </SpecText>

        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {[
            {
              id: 'email',
              title: 'Verified Login Email',
              value: 'alex.rivera@threadly.app',
              icon: <Mail size={16} color={p.statusOnline} />,
            },
            {
              id: 'pic-vis',
              title: 'Profile Photo Visibility',
              value: 'Contacts only · Manage in Privacy',
              icon: <Lock size={16} color={p.textSecondary} />,
            },
          ].map((item, idx) => (
            <div
              key={item.id}
              style={{
                padding: '11px 14px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  backgroundColor: p.surfacePrimary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </div>
              <div style={{ flex: 1 }}>
                <SpecText
                  id={`${artboardId}-meta-t-${item.id}`}
                  name={item.title}
                  variant="badge"
                  color={p.textSecondary}
                  colorToken={p.textSecondaryToken}
                >
                  {item.title}
                </SpecText>
                <SpecText
                  id={`${artboardId}-meta-v-${item.id}`}
                  name={`${item.title} Value`}
                  variant="bodyPreview"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                  style={{ fontWeight: 500 }}
                >
                  {item.value}
                </SpecText>
              </div>
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function MyProfileOverviewLightScreen() {
  return <MyProfileOverviewBase artboardId="my-profile-overview-light" palette={LIGHT_PALETTE} />
}
export function MyProfileOverviewDarkScreen() {
  return <MyProfileOverviewBase artboardId="my-profile-overview-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2A. Edit Profile Picture — Source Picker & Avatar Tint Sheet
// ---------------------------------------------------------------------------
function EditProfilePhotoSheetBase({
  artboardId,
  palette: p,
}: {
  artboardId: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'
  const swatches = ['#4F46E5', '#0D9488', '#0284C7', '#7C3AED', '#DB2777', '#D97706']

  return (
    <PhoneScreen
      artboardId={artboardId}
      title={`Edit Profile / Photo Picker (${isDark ? 'Dark' : 'Light'})`}
      palette={p}
    >
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Dimmed My Profile Background */}
      <div
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        <div
          style={{
            padding: 18,
            opacity: 0.35,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            marginBottom: 'auto',
            marginTop: 28,
          }}
        >
          <AvatarCircle
            id={`${artboardId}-bg-av`}
            name="Dimmed Avatar"
            initials="AR"
            bgColor={p.brandPrimary}
            size={80}
            palette={p}
          />
          <SpecText id={`${artboardId}-bg-name`} name="Dimmed Name" variant="brandTitle" color={p.textPrimary}>
            Alex Rivera
          </SpecText>
        </div>

        {/* Scrim */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.45)',
          }}
        />

        {/* Bottom Sheet */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-photo-sheet`,
            name: 'Profile Photo Picker Sheet',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            elevationDp: '16',
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            position: 'relative',
            zIndex: 5,
            backgroundColor: p.surfaceElevated,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            borderTop: `1px solid ${p.borderHairline}`,
            padding: '10px 16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {/* Sheet Drag Handle */}
          <div
            style={{
              width: 38,
              height: 4,
              borderRadius: 999,
              backgroundColor: p.borderHairline,
              alignSelf: 'center',
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <SpecText
              id={`${artboardId}-sheet-title`}
              name="Sheet Title"
              variant="screenTitle"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Edit Profile Photo
            </SpecText>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                backgroundColor: p.surfaceSecondary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={15} color={p.textSecondary} />
            </div>
          </div>

          {/* Current Avatar Preview */}
          <div
            style={{
              padding: 14,
              borderRadius: 16,
              backgroundColor: p.surfacePrimary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <AvatarCircle
              id={`${artboardId}-preview-av`}
              name="Current Avatar Preview"
              initials="AR"
              bgColor={p.brandPrimary}
              size={64}
              palette={p}
            />
            <div style={{ flex: 1 }}>
              <SpecText
                id={`${artboardId}-preview-title`}
                name="Avatar Preview Label"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Current Profile Photo
              </SpecText>
              <SpecText
                id={`${artboardId}-preview-sub`}
                name="Visibility Note"
                variant="badge"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                Visible to Contacts only · 512 × 512 px circular crop
              </SpecText>
            </div>
          </div>

          {/* Photo Source Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {[
              { id: 'cam', label: 'Camera', col: p.brandPrimary, bg: p.threadAccentBg, icon: <Camera size={19} color={p.brandPrimary} /> },
              { id: 'gal', label: 'Gallery', col: '#0D9488', bg: isDark ? 'rgba(13,148,136,0.18)' : '#CCFBF1', icon: <ImageIcon size={19} color="#0D9488" /> },
              { id: 'mon', label: 'Monogram', col: '#7C3AED', bg: isDark ? 'rgba(124,58,237,0.18)' : '#F3E8FF', icon: <Palette size={19} color="#7C3AED" /> },
              { id: 'rem', label: 'Remove', col: p.statusDanger, bg: isDark ? 'rgba(239,68,68,0.18)' : '#FEE2E2', icon: <Trash2 size={19} color={p.statusDanger} /> },
            ].map((opt) => (
              <div
                key={opt.id}
                {...inspectAttrs({
                  id: `${artboardId}-opt-${opt.id}`,
                  name: `${opt.label} Photo Action`,
                  role: 'button',
                  bgToken: p.surfacePrimaryToken,
                  sizeHint: '84 × 78 dp',
                })}
                style={{
                  borderRadius: 14,
                  backgroundColor: p.surfacePrimary,
                  border: `1px solid ${p.borderHairline}`,
                  padding: '10px 4px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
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
                  name={opt.label}
                  variant="badge"
                  color={opt.id === 'rem' ? p.statusDanger : p.textPrimary}
                  colorToken={opt.id === 'rem' ? p.statusDangerToken : p.textPrimaryToken}
                >
                  {opt.label}
                </SpecText>
              </div>
            ))}
          </div>

          {/* Monogram Tint Swatches */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SpecText
              id={`${artboardId}-swatch-hdr`}
              name="Avatar Color Swatches Label"
              variant="badge"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              QUICK MONOGRAM BACKGROUND
            </SpecText>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {swatches.map((hex, i) => (
                <div
                  key={hex}
                  {...inspectAttrs({
                    id: `${artboardId}-swatch-${i}`,
                    name: `Avatar Tint ${hex}`,
                    role: 'button',
                    sizeHint: '42 × 42 dp',
                  })}
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 999,
                    backgroundColor: hex,
                    border: i === 0 ? `2.5px solid ${p.textPrimary}` : '2px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {i === 0 && <Check size={16} color="#FFFFFF" strokeWidth={2.5} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.surfaceElevated} />
    </PhoneScreen>
  )
}

export function EditProfilePhotoSheetLightScreen() {
  return <EditProfilePhotoSheetBase artboardId="edit-photo-sheet-light" palette={LIGHT_PALETTE} />
}
export function EditProfilePhotoSheetDarkScreen() {
  return <EditProfilePhotoSheetBase artboardId="edit-photo-sheet-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2B. Edit Profile Picture — Circular Crop & Framing Flow
// ---------------------------------------------------------------------------
export function EditProfilePhotoCropScreen() {
  const p = DARK_PALETTE
  const artboardId = 'edit-photo-crop'

  return (
    <PhoneScreen artboardId={artboardId} title="Edit Profile / Crop & Save Photo" palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <HeaderBar
        artboardId={artboardId}
        palette={p}
        title="Move and Scale"
        rightSlot={
          <div
            {...inspectAttrs({
              id: `${artboardId}-rotate-btn`,
              name: 'Rotate 90 Degrees Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              sizeHint: '34 × 34 dp',
            })}
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RotateCw size={16} color={p.textPrimary} />
          </div>
        }
      />

      {/* Darkroom Crop Stage */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#05070E',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '28px 18px 22px',
        }}
      >
        <div
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.08)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <ZoomIn size={13} color="#A5B4FC" />
          <SpecText id={`${artboardId}-crop-hint`} name="Crop Gesture Hint" variant="badge" color="#E2E8F0">
            Pinch to zoom · Drag to center inside circle
          </SpecText>
        </div>

        {/* Circular Crop Frame */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-crop-mask`,
            name: 'Circular Photo Crop Mask',
            role: 'container',
            sizeHint: '276 × 276 dp',
          })}
          style={{
            width: 276,
            height: 276,
            borderRadius: 20,
            background: 'radial-gradient(circle at 42% 35%, #6366F1, #1E1B4B 72%)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Simulated Portrait Silhouette */}
          <div
            style={{
              width: 224,
              height: 224,
              borderRadius: 999,
              border: '2px solid #FFFFFF',
              boxShadow: '0 0 0 80px rgba(5, 7, 14, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <User size={76} color="rgba(255,255,255,0.9)" strokeWidth={1.6} />
            <SpecText id={`${artboardId}-crop-res`} name="Output Size Badge" variant="badge" color="#C7D2FE">
              512 × 512 dp
            </SpecText>
          </div>
        </div>

        {/* Bottom Crop Actions */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 6px',
            }}
          >
            <SpecText id={`${artboardId}-zoom-lbl`} name="Zoom Scale" variant="caption" color={p.textSecondary}>
              Zoom 1.25×
            </SpecText>
            <div style={{ flex: 1, height: 4, borderRadius: 999, backgroundColor: '#1E293B', margin: '0 12px', position: 'relative' }}>
              <div style={{ width: '58%', height: '100%', borderRadius: 999, backgroundColor: p.brandPrimary }} />
              <div style={{ position: 'absolute', left: '56%', top: -5, width: 14, height: 14, borderRadius: 999, backgroundColor: '#FFFFFF' }} />
            </div>
            <SpecText id={`${artboardId}-reset-lbl`} name="Reset Crop" variant="caption" color="#A5B4FC">
              Reset
            </SpecText>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 10 }}>
            <div
              {...inspectAttrs({
                id: `${artboardId}-cancel`,
                name: 'Cancel Crop Button',
                role: 'button',
                bgToken: p.surfaceSecondaryToken,
                sizeHint: '1fr × 46 dp',
              })}
              style={{
                height: 46,
                borderRadius: 13,
                backgroundColor: p.surfaceSecondary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SpecText id={`${artboardId}-cancel-txt`} name="Cancel Text" variant="labelMedium" color={p.textPrimary}>
                Cancel
              </SpecText>
            </div>
            <div
              {...inspectAttrs({
                id: `${artboardId}-save`,
                name: 'Save Profile Photo CTA',
                role: 'button',
                bgToken: p.brandPrimaryToken,
                sizeHint: '1.4fr × 46 dp',
              })}
              style={{
                height: 46,
                borderRadius: 13,
                backgroundColor: p.brandPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Check size={17} color="#FFFFFF" strokeWidth={2.4} />
              <SpecText id={`${artboardId}-save-txt`} name="Save Photo Text" variant="labelMedium" color="#FFFFFF">
                Save Photo
              </SpecText>
            </div>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor="#05070E" />
    </PhoneScreen>
  )
}

// ---------------------------------------------------------------------------
// 3. Edit About / Bio Flow (Light & Dark)
// ---------------------------------------------------------------------------
function EditAboutBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const presets = [
    { id: 'avail', text: 'Available', icon: <CheckCircle2 size={15} color={p.statusOnline} />, active: false },
    { id: 'work', text: 'At work', icon: <Briefcase size={15} color={p.brandPrimary} />, active: false },
    { id: 'meet', text: 'In a meeting', icon: <Clock size={15} color={p.statusWarning} />, active: false },
    { id: 'focus', text: 'Focus mode — slow replies', icon: <Moon size={15} color="#7C3AED" />, active: false },
    { id: 'urgent', text: 'Only urgent calls', icon: <PhoneOff size={15} color={p.statusDanger} />, active: false },
  ]

  return (
    <PhoneScreen
      artboardId={artboardId}
      title={`Edit Profile / About (${isDark ? 'Dark' : 'Light'})`}
      palette={p}
    >
      <StatusBar artboardId={artboardId} palette={p} />
      <HeaderBar artboardId={artboardId} palette={p} title="Edit About" />

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <SpecText
              id={`${artboardId}-lbl`}
              name="About Input Label"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              CURRENTLY SET TO
            </SpecText>
            <SpecText
              id={`${artboardId}-cnt`}
              name="Character Counter"
              variant="badge"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              51 / 140
            </SpecText>
          </div>

          {/* Focused Multiline Input */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-bio-input`,
              name: 'About Multiline Input',
              role: 'input',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.brandPrimaryToken,
              sizeHint: 'fillMaxWidth × 104 dp',
            })}
            style={{
              minHeight: 104,
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1.5px solid ${p.brandPrimary}`,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <SpecText
              id={`${artboardId}-bio-text`}
              name="Editable Bio Value"
              variant="bodyMessage"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Product Engineer • Designing encrypted messaging.|
            </SpecText>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <SpecText
                id={`${artboardId}-clear`}
                name="Clear Bio Button"
                variant="badge"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
              >
                Clear text
              </SpecText>
            </div>
          </div>

          <SpecText
            id={`${artboardId}-vis-note`}
            name="About Privacy Hint"
            variant="badge"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            Visible to everyone matching your Privacy → About rule.
          </SpecText>
        </div>

        {/* Preset Statuses */}
        <SpecText
          id={`${artboardId}-presets-lbl`}
          name="Quick Presets Header"
          variant="caption"
          color={p.textSecondary}
          colorToken={p.textSecondaryToken}
        >
          OR SELECT A QUICK STATUS
        </SpecText>

        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            overflow: 'hidden',
          }}
        >
          {presets.map((pr, idx) => (
            <div
              key={pr.id}
              {...inspectAttrs({
                id: `${artboardId}-preset-${pr.id}`,
                name: `About Preset: ${pr.text}`,
                role: 'row',
                bgToken: p.surfaceElevatedToken,
                sizeHint: 'fillMaxWidth × 48 dp',
              })}
              style={{
                padding: '12px 14px',
                borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {pr.icon}
              <SpecText
                id={`${artboardId}-preset-t-${pr.id}`}
                name={pr.text}
                variant="bodyPreview"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                {pr.text}
              </SpecText>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-save-btn`,
              name: 'Save About Button',
              role: 'button',
              bgToken: p.brandPrimaryToken,
              sizeHint: 'fillMaxWidth × 48 dp',
            })}
            style={{
              height: 48,
              borderRadius: 14,
              backgroundColor: p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Check size={17} color="#FFFFFF" strokeWidth={2.4} />
            <SpecText id={`${artboardId}-save-txt`} name="Save CTA" variant="labelMedium" color="#FFFFFF">
              Save About
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function EditAboutLightScreen() {
  return <EditAboutBase artboardId="edit-about-light" palette={LIGHT_PALETTE} />
}
export function EditAboutDarkScreen() {
  return <EditAboutBase artboardId="edit-about-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 4. Edit User ID (@handle) Flow (Available & Taken Error — Light & Dark)
// ---------------------------------------------------------------------------
function EditUserIdBase({
  artboardId,
  palette: p,
  isError = false,
}: {
  artboardId: string
  palette: ThreadlyPalette
  isError?: boolean
}) {
  const isDark = p.mode === 'dark'
  const candidate = isError ? 'alex' : 'alex.r.dev'

  return (
    <PhoneScreen
      artboardId={artboardId}
      title={`Edit Profile / User ID ${isError ? 'Error' : 'Available'} (${isDark ? 'Dark' : 'Light'})`}
      palette={p}
    >
      <StatusBar artboardId={artboardId} palette={p} />
      <HeaderBar artboardId={artboardId} palette={p} title="Change User ID" />

      <div
        className="phone-scroll-area"
        style={{
          flex: 1,
          backgroundColor: p.surfacePrimary,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Current Handle Banner */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 12,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <SpecText
            id={`${artboardId}-cur-lbl`}
            name="Current ID Label"
            variant="caption"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            Current handle
          </SpecText>
          <SpecText
            id={`${artboardId}-cur-val`}
            name="Current Handle"
            variant="labelMedium"
            color={p.brandPrimary}
            colorToken={p.brandPrimaryToken}
          >
            @alex.rivera
          </SpecText>
        </div>

        {/* New Handle Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <SpecText
            id={`${artboardId}-inp-lbl`}
            name="New User ID Label"
            variant="caption"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            NEW PUBLIC @USER ID
          </SpecText>

          <div
            {...inspectAttrs({
              id: `${artboardId}-id-field`,
              name: 'New User ID Input Field',
              role: 'input',
              bgToken: p.surfaceElevatedToken,
              borderToken: isError ? p.statusDangerToken : p.statusOnlineToken,
              sizeHint: 'fillMaxWidth × 50 dp',
            })}
            style={{
              height: 50,
              borderRadius: 14,
              backgroundColor: p.surfaceElevated,
              border: `1.5px solid ${isError ? p.statusDanger : p.statusOnline}`,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <SpecText
                id={`${artboardId}-at`}
                name="At Prefix"
                variant="titleMedium"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                @
              </SpecText>
              <SpecText
                id={`${artboardId}-val`}
                name="Typed User ID"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                {candidate}
              </SpecText>
            </div>
            {isError ? (
              <AlertCircle size={18} color={p.statusDanger} />
            ) : (
              <CheckCircle2 size={18} color={p.statusOnline} />
            )}
          </div>

          {isError ? (
            <SpecText
              id={`${artboardId}-err-msg`}
              name="Unavailable Error Text"
              variant="badge"
              color={p.statusDanger}
              colorToken={p.statusDangerToken}
            >
              @alex is already claimed. Pick another handle or choose a suggestion below.
            </SpecText>
          ) : (
            <SpecText
              id={`${artboardId}-ok-msg`}
              name="Available Confirmation Text"
              variant="badge"
              color={p.statusOnline}
              colorToken={p.statusOnlineToken}
            >
              @alex.r.dev is available · Share link: threadly.me/@alex.r.dev
            </SpecText>
          )}
        </div>

        {/* Suggestions when Taken */}
        {isError && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SpecText
              id={`${artboardId}-sug-lbl`}
              name="Suggestions Label"
              variant="badge"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              AVAILABLE SUGGESTIONS
            </SpecText>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['@alex.r.dev', '@alex_rivera24', '@arivera.eng'].map((sug) => (
                <div
                  key={sug}
                  {...inspectAttrs({
                    id: `${artboardId}-sug-${sug}`,
                    name: `Suggestion Chip ${sug}`,
                    role: 'chip',
                    bgToken: p.threadAccentBgToken,
                    sizeHint: 'wrapContent × 30 dp',
                  })}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 999,
                    backgroundColor: p.threadAccentBg,
                  }}
                >
                  <SpecText
                    id={`${artboardId}-sug-txt-${sug}`}
                    name={sug}
                    variant="caption"
                    color={p.threadAccentText}
                    colorToken={p.threadAccentTextToken}
                    style={{ fontWeight: 600 }}
                  >
                    {sug}
                  </SpecText>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Validation & Cooldown Card */}
        <div
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 9,
          }}
        >
          <SpecText
            id={`${artboardId}-rules-hdr`}
            name="Handle Rules Title"
            variant="caption"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
            style={{ fontWeight: 700 }}
          >
            HANDLE REQUIREMENTS
          </SpecText>
          {[
            'Use 5–24 lowercase letters, numbers, dots, or underscores.',
            'Your existing chats, contacts, and internal UUID stay unchanged.',
            'Your previous @alex.rivera handle enters a 14-day release cooldown.',
          ].map((rule, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <ShieldCheck size={14} color={p.brandPrimary} style={{ marginTop: 2, flexShrink: 0 }} />
              <SpecText
                id={`${artboardId}-rule-${idx}`}
                name={`Rule ${idx + 1}`}
                variant="badge"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                {rule}
              </SpecText>
            </div>
          ))}
        </div>

        {/* Update CTA */}
        <div style={{ marginTop: 'auto' }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-update-btn`,
              name: 'Update User ID CTA',
              role: 'button',
              bgToken: isError ? p.surfaceSecondaryToken : p.brandPrimaryToken,
              sizeHint: 'fillMaxWidth × 48 dp',
            })}
            style={{
              height: 48,
              borderRadius: 14,
              backgroundColor: isError ? p.surfaceSecondary : p.brandPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <SpecText
              id={`${artboardId}-update-txt`}
              name="Update Button Label"
              variant="labelMedium"
              color={isError ? p.textTertiary : '#FFFFFF'}
              colorToken={isError ? p.textTertiaryToken : undefined}
            >
              Update User ID
            </SpecText>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function EditUserIdAvailableLightScreen() {
  return <EditUserIdBase artboardId="edit-userid-ok-light" palette={LIGHT_PALETTE} />
}
export function EditUserIdTakenErrorLightScreen() {
  return <EditUserIdBase artboardId="edit-userid-err-light" palette={LIGHT_PALETTE} isError />
}
export function EditUserIdAvailableDarkScreen() {
  return <EditUserIdBase artboardId="edit-userid-ok-dark" palette={DARK_PALETTE} />
}
