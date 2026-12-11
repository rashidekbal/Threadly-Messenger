import React from 'react'
import {
  ArrowLeft,
  AtSign,
  Ban,
  Bell,
  ChevronRight,
  CloudUpload,
  Compass,
  Database,
  FileDown,
  Fingerprint,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LockKeyhole,
  Mail,
  MessageSquare,
  Moon,
  Network,
  PhoneIncoming,
  QrCode,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Timer,
  Trash2,
  Users,
  Vibrate,
  Wifi,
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

function SettingsSubHeader({
  artboardId,
  title,
  palette: p,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-sub-header`,
        name: `${title} Top Bar`,
        role: 'row',
        bgToken: p.bgCanvasToken,
        borderToken: p.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 54 dp',
      })}
      style={{
        height: 54,
        paddingLeft: 14,
        paddingRight: 16,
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
            sizeHint: '34 × 34 dp',
          })}
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowLeft size={20} strokeWidth={2} color={p.textPrimary} />
        </div>
        <SpecText
          id={`${artboardId}-header-title`}
          name="Sub-Screen Title"
          variant="screenTitle"
          color={p.textPrimary}
          colorToken={p.textPrimaryToken}
        >
          {title}
        </SpecText>
      </div>

      <Search size={18} strokeWidth={2} color={p.textSecondary} />
    </div>
  )
}

function ToggleSwitch({
  id,
  name,
  checked,
  palette: p,
}: {
  id: string
  name: string
  checked: boolean
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'
  const trackBg = checked
    ? p.brandPrimary
    : isDark
      ? '#334155'
      : '#CBD5E1'

  return (
    <div
      {...inspectAttrs({
        id,
        name: `${name} Switch (${checked ? 'ON' : 'OFF'})`,
        role: 'button',
        bgToken: checked ? p.brandPrimaryToken : 'Switch / Track Off',
        sizeHint: '44 × 26 dp',
      })}
      style={{
        width: 44,
        height: 26,
        borderRadius: 999,
        backgroundColor: trackBg,
        padding: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: checked ? 'flex-end' : 'flex-start',
        flexShrink: 0,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${id}-thumb`,
          name: 'Switch Thumb',
          role: 'badge',
          bgToken: 'Switch / White Thumb',
          sizeHint: '20 × 20 dp',
        })}
        style={{
          width: 20,
          height: 20,
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.25)',
        }}
      />
    </div>
  )
}

interface SettingRowProps {
  id: string
  title: string
  subtitle?: string
  valueTag?: string
  icon?: React.ReactNode
  iconBg?: string
  iconBgToken?: string
  danger?: boolean
  toggle?: boolean
  chevron?: boolean
  showDivider?: boolean
  palette: ThreadlyPalette
}

function SettingRow({
  id,
  title,
  subtitle,
  valueTag,
  icon,
  iconBg,
  iconBgToken,
  danger,
  toggle,
  chevron = true,
  showDivider = false,
  palette: p,
}: SettingRowProps) {
  return (
    <div
      {...inspectAttrs({
        id,
        name: `Setting Row / ${title}`,
        role: 'row',
        sizeHint: 'fillMaxWidth × wrapContent',
      })}
      style={{
        paddingLeft: 14,
        paddingRight: 14,
        paddingTop: 12,
        paddingBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderTop: showDivider ? `1px solid ${p.borderHairline}` : 'none',
      }}
    >
      {icon && (
        <div
          {...inspectAttrs({
            id: `${id}-icon-box`,
            name: `${title} Icon Badge`,
            role: 'surface',
            bgToken: iconBgToken ?? p.surfaceSecondaryToken,
            sizeHint: '34 × 34 dp',
          })}
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            backgroundColor: iconBg ?? p.surfaceSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      )}

      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <SpecText
          id={`${id}-title`}
          name={`${title} Title`}
          variant="titleMedium"
          color={danger ? p.statusDanger : p.textPrimary}
          colorToken={danger ? p.statusDangerToken : p.textPrimaryToken}
          style={{ fontSize: 14.5 }}
        >
          {title}
        </SpecText>
        {subtitle && (
          <SpecText
            id={`${id}-sub`}
            name={`${title} Subtitle`}
            variant="caption"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ fontWeight: 400, lineHeight: '16px' }}
          >
            {subtitle}
          </SpecText>
        )}
      </div>

      {valueTag && (
        <span
          {...inspectAttrs({
            id: `${id}-val`,
            name: `${title} Value Pill`,
            role: 'badge',
            bgToken: p.threadAccentBgToken,
            colorToken: p.threadAccentTextToken,
          })}
          style={{
            fontSize: 11.5,
            fontWeight: 600,
            padding: '3px 8px',
            borderRadius: 999,
            backgroundColor: p.threadAccentBg,
            color: p.threadAccentText,
            flexShrink: 0,
          }}
        >
          {valueTag}
        </span>
      )}

      {toggle !== undefined ? (
        <ToggleSwitch id={`${id}-switch`} name={title} checked={toggle} palette={p} />
      ) : chevron ? (
        <ChevronRight size={16} color={p.textTertiary} style={{ flexShrink: 0 }} />
      ) : null}
    </div>
  )
}

function CategoryGroup({
  id,
  label,
  palette: p,
  children,
}: {
  id: string
  label: string
  palette: ThreadlyPalette
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <SpecText
        id={`${id}-label`}
        name={`${label} Category Header`}
        variant="caption"
        color={p.textTertiary}
        colorToken={p.textTertiaryToken}
        style={{
          paddingLeft: 4,
          fontWeight: 700,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </SpecText>
      <div
        {...inspectAttrs({
          id: `${id}-card`,
          name: `${label} Group Card`,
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
        {children}
      </div>
    </div>
  )
}

function SettingsMainBase({
  artboardId,
  title,
  palette: p,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      {/* Header */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-header`,
          name: 'Settings Top App Bar',
          role: 'row',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × 56 dp',
        })}
        style={{
          height: 56,
          paddingLeft: 14,
          paddingRight: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            {...inspectAttrs({
              id: `${artboardId}-back-btn`,
              name: 'Back to Home Button',
              role: 'button',
              bgToken: p.surfaceSecondaryToken,
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: p.surfaceSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={18} strokeWidth={2} color={p.textPrimary} />
          </div>
          <SpecText
            id={`${artboardId}-title`}
            name="Settings Screen Title"
            variant="brandTitle"
            color={p.textPrimary}
            colorToken={p.textPrimaryToken}
          >
            Settings
          </SpecText>
        </div>
        <div
          {...inspectAttrs({
            id: `${artboardId}-search-btn`,
            name: 'Search Settings Button',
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
          <Search size={17} strokeWidth={2} color={p.textSecondary} />
        </div>
      </div>

      {/* Scrollable Categories */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-scroll`,
          name: 'Settings Categories List',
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
          gap: 14,
          overflowY: 'auto',
        }}
      >
        {/* Profile Card */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-profile-card`,
            name: 'User Profile Summary Card',
            role: 'surface',
            bgToken: p.surfaceElevatedToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × 84 dp',
          })}
          style={{
            padding: 14,
            borderRadius: 18,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <AvatarCircle
            id={`${artboardId}-avatar`}
            name="Maya Lin Avatar"
            initials="ML"
            bgColor="#4F46E5"
            bgToken="Avatar / Indigo"
            size={54}
            online
            palette={p}
          />
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${artboardId}-profile-name`}
              name="Profile Display Name"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
              style={{ fontSize: 16 }}
            >
              Maya Lin
            </SpecText>
            <SpecText
              id={`${artboardId}-profile-handle`}
              name="User ID Handle"
              variant="caption"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
              style={{ fontWeight: 600 }}
            >
              @maya.lin
            </SpecText>
            <SpecText
              id={`${artboardId}-profile-bio`}
              name="About Status"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{
                fontWeight: 400,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Available · Designing Threadly mobile
            </SpecText>
          </div>
          <div
            {...inspectAttrs({
              id: `${artboardId}-qr-btn`,
              name: 'My QR Code Button',
              role: 'button',
              bgToken: p.brandSoftToken,
              sizeHint: '36 × 36 dp',
            })}
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <QrCode size={17} strokeWidth={2} color={p.brandPrimary} />
          </div>
        </div>

        {/* Category 1: Account & Privacy */}
        <CategoryGroup id={`${artboardId}-cat-account`} label="Account & Security" palette={p}>
          <SettingRow
            id={`${artboardId}-row-account`}
            title="Account"
            subtitle="Security alerts, passkeys, email, delete account"
            icon={<KeyRound size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-privacy`}
            title="Privacy"
            subtitle="Last seen, profile photo, read receipts, blocked"
            icon={<Lock size={17} color="#10B981" />}
            iconBg={isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5'}
            iconBgToken="Category / Green Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-avatar`}
            title="User ID & Profile"
            subtitle="Manage @maya.lin handle and QR link"
            icon={<AtSign size={17} color="#8B5CF6" />}
            iconBg={isDark ? 'rgba(139, 92, 246, 0.16)' : '#F5F3FF'}
            iconBgToken="Category / Violet Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>

        {/* Category 2: Messaging & Media */}
        <CategoryGroup id={`${artboardId}-cat-app`} label="Messaging & Preferences" palette={p}>
          <SettingRow
            id={`${artboardId}-row-chats`}
            title="Chats"
            subtitle="Theme, wallpaper, font size, chat backup"
            icon={<MessageSquare size={17} color="#0EA5E9" />}
            iconBg={isDark ? 'rgba(14, 165, 233, 0.16)' : '#EFF6FF'}
            iconBgToken="Category / Sky Soft"
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-calls-audio`}
            title="Calls & Audio"
            subtitle="Audio DSP presets, noise suppression, call screen theme"
            icon={<SlidersHorizontal size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-notif`}
            title="Notifications"
            subtitle="Message alerts, call ringtones, group sounds"
            icon={<Bell size={17} color="#F59E0B" />}
            iconBg={isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF7ED'}
            iconBgToken="Category / Amber Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-storage`}
            title="Storage & Data"
            subtitle="Network usage, auto-download, 1.8 GB used"
            icon={<Database size={17} color="#14B8A6" />}
            iconBg={isDark ? 'rgba(20, 184, 166, 0.16)' : '#F0FDFA'}
            iconBgToken="Category / Teal Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>

        {/* Category 3: Support */}
        <CategoryGroup id={`${artboardId}-cat-support`} label="General & Support" palette={p}>
          <SettingRow
            id={`${artboardId}-row-lang`}
            title="App Language"
            subtitle="English (United States)"
            icon={<Globe size={17} color={p.textSecondary} />}
            iconBg={p.surfaceSecondary}
            iconBgToken={p.surfaceSecondaryToken}
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-row-help`}
            title="Help & Feedback"
            subtitle="Help center, contact us, privacy policy"
            icon={<HelpCircle size={17} color={p.textSecondary} />}
            iconBg={p.surfaceSecondary}
            iconBgToken={p.surfaceSecondaryToken}
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsMainScreen() {
  return (
    <SettingsMainBase
      artboardId="settings-main"
      title="Settings / Main Categories"
      palette={LIGHT_PALETTE}
    />
  )
}

export function SettingsDarkScreen() {
  return (
    <SettingsMainBase
      artboardId="settings-dark"
      title="Settings / Dark Mode"
      palette={DARK_PALETTE}
    />
  )
}

export function SettingsAccountScreen() {
  const abId = 'settings-account'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Settings / Account" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Account" palette={p} />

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
        <CategoryGroup id={`${abId}-sec`} label="Security & Verification" palette={p}>
          <SettingRow
            id={`${abId}-sec-notif`}
            title="Security notifications"
            subtitle="Alert when a contact's E2EE key changes"
            icon={<ShieldCheck size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${abId}-two-step`}
            title="Two-step verification"
            subtitle="6-digit PIN required on new sign-ins"
            valueTag="Active"
            icon={<KeyRound size={17} color="#10B981" />}
            iconBg="#ECFDF5"
            iconBgToken="Category / Green Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-passkeys`}
            title="Passkeys"
            subtitle="Biometric sign-in on this device"
            icon={<Fingerprint size={17} color="#8B5CF6" />}
            iconBg="#F5F3FF"
            iconBgToken="Category / Violet Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-identity`} label="Identity & Data" palette={p}>
          <SettingRow
            id={`${abId}-email`}
            title="Email address"
            subtitle="maya.lin@studio.io · Verified"
            icon={<Mail size={17} color="#0EA5E9" />}
            iconBg="#EFF6FF"
            iconBgToken="Category / Sky Soft"
            palette={p}
          />
          <SettingRow
            id={`${abId}-userid`}
            title="Change User ID"
            subtitle="Current handle: @maya.lin"
            icon={<AtSign size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-export`}
            title="Request account info"
            subtitle="Export profile, contacts & settings report"
            icon={<FileDown size={17} color={p.textSecondary} />}
            iconBg={p.surfaceSecondary}
            iconBgToken={p.surfaceSecondaryToken}
            showDivider
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-danger`} label="Danger Zone" palette={p}>
          <SettingRow
            id={`${abId}-delete`}
            title="Delete my account"
            subtitle="Permanently remove account, messages & @maya.lin"
            danger
            icon={<Trash2 size={17} color={p.statusDanger} />}
            iconBg="#FEE2E2"
            iconBgToken="Semantic / Red Soft"
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

function SettingsPrivacyBase({
  abId,
  title,
  palette: p,
}: {
  abId: string
  title: string
  palette: ThreadlyPalette
}) {
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen artboardId={abId} title={title} palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Privacy" palette={p} />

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
        <CategoryGroup id={`${abId}-visibility`} label="Who Can See My Personal Info" palette={p}>
          <SettingRow
            id={`${abId}-last-seen`}
            title="Last seen and online"
            subtitle="Nobody · Same as last seen"
            palette={p}
          />
          <SettingRow
            id={`${abId}-photo`}
            title="Profile photo"
            subtitle="My contacts"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-about`}
            title="About & status"
            subtitle="Everyone"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-receipts`}
            title="Read receipts"
            subtitle="If off, you won't send or see read receipts"
            toggle={true}
            showDivider
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-disappearing`} label="Disappearing Messages" palette={p}>
          <SettingRow
            id={`${abId}-timer`}
            title="Default message timer"
            subtitle="Start new chats with disappearing messages"
            valueTag="7 days"
            icon={<Timer size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-discover`} label="Network, Discovery, Stories & Groups" palette={p}>
          <SettingRow
            id={`${abId}-discover-who`}
            title="Who can find me via Discover"
            subtitle="Nobody, Only 2nd, Only 3rd, or Both"
            valueTag="Only 2nd"
            icon={<Compass size={17} color="#8B5CF6" />}
            iconBg={isDark ? 'rgba(139, 92, 246, 0.16)' : '#F5F3FF'}
            iconBgToken="Category / Violet Soft"
            palette={p}
          />
          <SettingRow
            id={`${abId}-message-who`}
            title="Who can message me"
            subtitle="Only connections or Anyone"
            valueTag="Only connections"
            icon={<MessageSquare size={17} color="#0EA5E9" />}
            iconBg={isDark ? 'rgba(14, 165, 233, 0.16)' : '#EFF6FF'}
            iconBgToken="Category / Sky Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-show-mutuals`}
            title="Show my mutual connections to others"
            subtitle="Hide or show that you are connected with mutual contacts"
            icon={<Network size={17} color="#10B981" />}
            iconBg={isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5'}
            iconBgToken="Category / Green Soft"
            toggle={true}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-story-replies`}
            title="Who can reply to my stories"
            subtitle="Everyone, Only connections, or No one"
            valueTag="Only connections"
            icon={<MessageSquare size={17} color="#8B5CF6" />}
            iconBg={isDark ? 'rgba(139, 92, 246, 0.16)' : '#F5F3FF'}
            iconBgToken="Category / Violet Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-groups`}
            title="Who can add me to groups"
            subtitle="Anyone / Only connections · Requires approval / Auto"
            valueTag="Requires approval"
            icon={<Users size={17} color="#0EA5E9" />}
            iconBg={isDark ? 'rgba(14, 165, 233, 0.16)' : '#EFF6FF'}
            iconBgToken="Category / Sky Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-controls`} label="Calls, Blocking & Vault Security" palette={p}>
          <SettingRow
            id={`${abId}-calls`}
            title="Silence unknown callers"
            subtitle="Calls from unknown numbers are silenced"
            icon={<PhoneIncoming size={17} color="#10B981" />}
            iconBg={isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5'}
            iconBgToken="Category / Green Soft"
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${abId}-blocked`}
            title="Blocked contacts"
            subtitle="Manage blocked & unblocked accounts"
            valueTag="3"
            icon={<Ban size={17} color={p.statusDanger} />}
            iconBg={isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2'}
            iconBgToken="Semantic / Red Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-chatlock`}
            title="Chat lock & secret code"
            subtitle="Hide and lock private threads with biometrics"
            valueTag="2 locked"
            icon={<Lock size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-applock`}
            title="App lock"
            subtitle="Biometric unlock after 1 minute"
            icon={<LockKeyhole size={17} color="#8B5CF6" />}
            iconBg={isDark ? 'rgba(139, 92, 246, 0.16)' : '#F5F3FF'}
            iconBgToken="Category / Violet Soft"
            toggle={true}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-2fa`}
            title="Two-step verification (2FA PIN)"
            subtitle="6-digit recovery PIN on new logins"
            valueTag="On"
            icon={<KeyRound size={17} color="#F59E0B" />}
            iconBg={isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFFBEB'}
            iconBgToken="Category / Amber Soft"
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-safety`}
            title="Verify E2EE security codes"
            subtitle="Compare 60-digit keys & QR codes"
            icon={<ShieldCheck size={17} color="#10B981" />}
            iconBg={isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5'}
            iconBgToken="Category / Green Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsPrivacyScreen() {
  return (
    <SettingsPrivacyBase
      abId="settings-privacy"
      title="Settings / Privacy (Light)"
      palette={LIGHT_PALETTE}
    />
  )
}

export function SettingsPrivacyDarkScreen() {
  return (
    <SettingsPrivacyBase
      abId="settings-privacy-dark"
      title="Settings / Privacy (Dark)"
      palette={DARK_PALETTE}
    />
  )
}

function RadioOptionList({
  abId,
  groupId,
  label,
  options,
  palette: p,
}: {
  abId: string
  groupId: string
  label: string
  options: Array<{ key: string; title: string; subtitle: string; selected: boolean }>
  palette: ThreadlyPalette
}) {
  return (
    <CategoryGroup id={groupId} label={label} palette={p}>
      {options.map((opt, idx) => (
        <div
          key={opt.key}
          {...inspectAttrs({
            id: `${abId}-opt-${opt.key}`,
            name: `Option / ${opt.title}`,
            role: 'row',
            bgToken: opt.selected ? p.brandSoftToken : p.surfaceElevatedToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            paddingLeft: 14,
            paddingRight: 14,
            paddingTop: 12,
            paddingBottom: 12,
            backgroundColor: opt.selected ? 'rgba(79, 70, 229, 0.05)' : p.surfaceElevated,
            borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SpecText
              id={`${abId}-opt-${opt.key}-title`}
              name={`${opt.title} Label`}
              variant="titleMedium"
              color={opt.selected ? p.brandPrimary : p.textPrimary}
              colorToken={opt.selected ? p.brandPrimaryToken : p.textPrimaryToken}
              style={{ fontSize: 14.5 }}
            >
              {opt.title}
            </SpecText>
            <SpecText
              id={`${abId}-opt-${opt.key}-sub`}
              name={`${opt.title} Description`}
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ fontWeight: 400, lineHeight: '16px' }}
            >
              {opt.subtitle}
            </SpecText>
          </div>

          <div
            {...inspectAttrs({
              id: `${abId}-radio-${opt.key}`,
              name: `Radio Button (${opt.selected ? 'Selected' : 'Unselected'})`,
              role: 'button',
              borderToken: opt.selected ? p.brandPrimaryToken : p.borderHairlineToken,
              sizeHint: '20 × 20 dp',
            })}
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              border: opt.selected
                ? `2px solid ${p.brandPrimary}`
                : '2px solid #CBD5E1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {opt.selected && (
              <div
                {...inspectAttrs({
                  id: `${abId}-radio-${opt.key}-dot`,
                  name: 'Radio Selected Dot',
                  role: 'badge',
                  bgToken: p.brandPrimaryToken,
                  sizeHint: '10 × 10 dp',
                })}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: p.brandPrimary,
                }}
              />
            )}
          </div>
        </div>
      ))}
    </CategoryGroup>
  )
}

export function SettingsDiscoverabilityScreen() {
  const abId = 'settings-discoverability'
  const p = LIGHT_PALETTE

  const options = [
    {
      key: 'none',
      title: 'Nobody (No one)',
      subtitle: 'Hide my profile completely from Discover search & suggestions',
      selected: false,
    },
    {
      key: 'second',
      title: 'Only my 2nd degree',
      subtitle: 'Only people connected directly to your 1st-degree contacts',
      selected: true,
    },
    {
      key: 'third',
      title: 'Only my 3rd degree',
      subtitle: 'Only extended connections in your 3rd-degree network',
      selected: false,
    },
    {
      key: 'both',
      title: 'Both 2nd & 3rd degree',
      subtitle: 'Visible across your full 2nd and 3rd degree network',
      selected: false,
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Settings / Discover Privacy" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Discover Privacy" palette={p} />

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
        <div
          {...inspectAttrs({
            id: `${abId}-info-card`,
            name: 'Discoverability Explanation Card',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 13,
            borderRadius: 16,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 11,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Compass size={18} color={p.brandPrimary} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <SpecText
              id={`${abId}-info-title`}
              name="Banner Title"
              variant="titleMedium"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
              style={{ fontSize: 13.5 }}
            >
              Who can find me via Discover
            </SpecText>
            <SpecText
              id={`${abId}-info-sub`}
              name="Banner Subtitle"
              variant="caption"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
              style={{ fontWeight: 400, lineHeight: '16px' }}
            >
              Choose which connection degrees can see you in Discover. Your 1st-degree connections can always message you.
            </SpecText>
          </div>
        </div>

        <RadioOptionList
          abId={abId}
          groupId={`${abId}-radio-group`}
          label="Select Discover Audience"
          options={options}
          palette={p}
        />

        <CategoryGroup id={`${abId}-extra`} label="Mutual Connections & ID Visibility" palette={p}>
          <SettingRow
            id={`${abId}-mutual-path`}
            title="Show my mutual connections to others"
            subtitle="Allow others to see you are connected with mutual contacts in Discover"
            icon={<Network size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${abId}-direct-id`}
            title="Allow lookup by exact @User ID"
            subtitle="People who know @maya.lin can find you directly"
            icon={<AtSign size={17} color="#0EA5E9" />}
            iconBg="#EFF6FF"
            iconBgToken="Category / Sky Soft"
            toggle={true}
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsMessagePrivacyScreen() {
  const abId = 'settings-message-privacy'
  const p = LIGHT_PALETTE

  const options = [
    {
      key: 'connections',
      title: 'Only my connections',
      subtitle: 'Only 1st-degree connections can send direct messages to your inbox',
      selected: true,
    },
    {
      key: 'anyone',
      title: 'Anyone',
      subtitle: 'Anyone on Threadly with your @User ID or via Discover can message you',
      selected: false,
    },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Settings / Who Can Message Me" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Message Privacy" palette={p} />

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
        <div
          {...inspectAttrs({
            id: `${abId}-info-card`,
            name: 'Message Privacy Banner',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 13,
            borderRadius: 16,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 11,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <MessageSquare size={18} color={p.brandPrimary} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <SpecText
              id={`${abId}-info-title`}
              name="Banner Title"
              variant="titleMedium"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
              style={{ fontSize: 13.5 }}
            >
              Who can message me
            </SpecText>
            <SpecText
              id={`${abId}-info-sub`}
              name="Banner Subtitle"
              variant="caption"
              color={p.threadAccentText}
              colorToken={p.threadAccentTextToken}
              style={{ fontWeight: 400, lineHeight: '16px' }}
            >
              Restrict incoming messages to accepted connections or open your inbox to anyone.
            </SpecText>
          </div>
        </div>

        <RadioOptionList
          abId={abId}
          groupId={`${abId}-radio-group`}
          label="Select Messaging Audience"
          options={options}
          palette={p}
        />

        <CategoryGroup id={`${abId}-requests`} label="Requests & Spam Protection" palette={p}>
          <SettingRow
            id={`${abId}-req-folder`}
            title="Filter non-connection requests"
            subtitle="Route intro requests to a separate Requests tab"
            icon={<ShieldCheck size={17} color="#10B981" />}
            iconBg="#ECFDF5"
            iconBgToken="Category / Green Soft"
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${abId}-spam-guard`}
            title="Mute unverified links"
            subtitle="Hide link previews in first-time message requests"
            icon={<Lock size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            toggle={true}
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsChatsScreen() {
  const abId = 'settings-chats'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Settings / Chats & Appearance" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Chats" palette={p} />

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
        {/* Theme Selector Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <SpecText
            id={`${abId}-theme-lbl`}
            name="Appearance Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ paddingLeft: 4, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            DISPLAY &amp; THEME
          </SpecText>
          <div
            {...inspectAttrs({
              id: `${abId}-theme-card`,
              name: 'Theme Selector Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              padding: 12,
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
            }}
          >
            {[
              { key: 'system', label: 'System', icon: <Smartphone size={16} />, active: false },
              { key: 'light', label: 'Light', icon: <Sun size={16} />, active: true },
              { key: 'dark', label: 'Dark', icon: <Moon size={16} />, active: false },
            ].map((mode) => (
              <div
                key={mode.key}
                {...inspectAttrs({
                  id: `${abId}-theme-${mode.key}`,
                  name: `Theme Option / ${mode.label}`,
                  role: 'button',
                  bgToken: mode.active ? p.brandSoftToken : p.surfacePrimaryToken,
                  borderToken: mode.active ? p.brandPrimaryToken : p.borderHairlineToken,
                  sizeHint: 'flex 1 × 58 dp',
                })}
                style={{
                  height: 58,
                  borderRadius: 12,
                  backgroundColor: mode.active ? p.brandSoft : p.surfacePrimary,
                  border: mode.active
                    ? `1.5px solid ${p.brandPrimary}`
                    : `1px solid ${p.borderHairline}`,
                  color: mode.active ? p.brandPrimary : p.textSecondary,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                {mode.icon}
                <SpecText
                  id={`${abId}-theme-${mode.key}-lbl`}
                  name={`${mode.label} Theme Label`}
                  variant="badge"
                  color={mode.active ? p.brandPrimary : p.textSecondary}
                >
                  {mode.label}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        <CategoryGroup id={`${abId}-chat-opts`} label="Chat Settings" palette={p}>
          <SettingRow
            id={`${abId}-wallpaper`}
            title="Chat wallpaper"
            subtitle="Soft Alabaster · Default pattern"
            icon={<ImageIcon size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            palette={p}
          />
          <SettingRow
            id={`${abId}-enter-send`}
            title="Enter is send"
            subtitle="Enter key sends your message"
            toggle={false}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-media-vis`}
            title="Media visibility"
            subtitle="Show newly downloaded media in gallery"
            toggle={true}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-font-size`}
            title="Font size"
            subtitle="Message body text scale"
            valueTag="Medium (14.5 sp)"
            showDivider
            palette={p}
          />
        </CategoryGroup>

        <CategoryGroup id={`${abId}-backup`} label="Backup & History" palette={p}>
          <SettingRow
            id={`${abId}-cloud-backup`}
            title="Chat backup"
            subtitle="Last backup: Today, 2:10 AM · 412 MB"
            icon={<CloudUpload size={17} color="#10B981" />}
            iconBg="#ECFDF5"
            iconBgToken="Category / Green Soft"
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsNotificationsStorageScreen() {
  const abId = 'settings-notif-storage'
  const p = LIGHT_PALETTE

  return (
    <PhoneScreen artboardId={abId} title="Settings / Notifications & Storage" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <SettingsSubHeader artboardId={abId} title="Notifications & Data" palette={p} />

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
        <CategoryGroup id={`${abId}-msg-notif`} label="Messages & Calls Alerts" palette={p}>
          <SettingRow
            id={`${abId}-conv-tones`}
            title="Conversation tones"
            subtitle="Play sounds for incoming and outgoing messages"
            icon={<Bell size={17} color="#F59E0B" />}
            iconBg="#FFF7ED"
            iconBgToken="Category / Amber Soft"
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${abId}-high-pri`}
            title="High-priority previews"
            subtitle="Show previews at the top of your screen"
            toggle={true}
            showDivider
            palette={p}
          />
          <SettingRow
            id={`${abId}-vibrate`}
            title="Vibration & ringtone"
            subtitle="Default · Threadly Chime"
            icon={<Vibrate size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            showDivider
            palette={p}
          />
        </CategoryGroup>

        {/* Storage Usage Bar Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <SpecText
            id={`${abId}-storage-lbl`}
            name="Storage Section Header"
            variant="caption"
            color={p.textTertiary}
            colorToken={p.textTertiaryToken}
            style={{ paddingLeft: 4, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}
          >
            STORAGE USAGE
          </SpecText>
          <div
            {...inspectAttrs({
              id: `${abId}-storage-card`,
              name: 'Storage Usage Breakdown Card',
              role: 'surface',
              bgToken: p.surfaceElevatedToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{
              padding: 14,
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <SpecText
                id={`${abId}-storage-used`}
                name="Total Storage Used"
                variant="screenTitle"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                1.84 GB used
              </SpecText>
              <SpecText
                id={`${abId}-storage-free`}
                name="Available Space"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                62.1 GB free
              </SpecText>
            </div>

            {/* Segmented Bar */}
            <div
              {...inspectAttrs({
                id: `${abId}-storage-bar`,
                name: 'Storage Progress Bar',
                role: 'row',
                bgToken: p.surfaceSecondaryToken,
                sizeHint: 'fillMaxWidth × 8 dp',
              })}
              style={{
                height: 8,
                borderRadius: 999,
                backgroundColor: p.surfaceSecondary,
                overflow: 'hidden',
                display: 'flex',
                gap: 2,
              }}
            >
              <div style={{ width: '48%', backgroundColor: p.brandPrimary }} />
              <div style={{ width: '22%', backgroundColor: '#10B981' }} />
              <div style={{ width: '12%', backgroundColor: '#F59E0B' }} />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <SpecText
                id={`${abId}-leg-media`}
                name="Media Legend"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
              >
                Media 1.1 GB
              </SpecText>
              <SpecText
                id={`${abId}-leg-files`}
                name="Files Legend"
                variant="caption"
                color="#10B981"
                colorToken={p.statusOnlineToken}
              >
                Files 480 MB
              </SpecText>
              <SpecText
                id={`${abId}-leg-voice`}
                name="Voice Legend"
                variant="caption"
                color="#F59E0B"
                colorToken={p.statusWarningToken}
              >
                Voice 260 MB
              </SpecText>
            </div>
          </div>
        </div>

        <CategoryGroup id={`${abId}-network`} label="Media Auto-Download" palette={p}>
          <SettingRow
            id={`${abId}-wifi-dl`}
            title="When connected on Wi-Fi"
            subtitle="Photos, Audio, Videos, Documents"
            icon={<Wifi size={17} color="#14B8A6" />}
            iconBg="#F0FDFA"
            iconBgToken="Category / Teal Soft"
            palette={p}
          />
          <SettingRow
            id={`${abId}-low-data`}
            title="Use less data for calls"
            subtitle="Optimize audio & video call bitrate on cellular"
            toggle={true}
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={abId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

function SettingsStoryReplyPrivacyBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const options = [
    {
      key: 'everyone',
      title: 'Everyone',
      subtitle: 'Anyone viewing your public or connection stories can send a reply',
      selected: false,
    },
    {
      key: 'connections',
      title: 'Only my connections',
      subtitle: 'Only your 1st-degree connections can reply to your stories',
      selected: true,
    },
    {
      key: 'noone',
      title: 'No one',
      subtitle: 'Disable story replies completely for all viewers',
      selected: false,
    },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Settings / Story Replies (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <SettingsSubHeader artboardId={artboardId} title="Story Reply Privacy" palette={p} />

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
        <div
          style={{
            padding: 13,
            borderRadius: 16,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 11,
          }}
        >
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: isDark ? p.surfaceElevated : '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MessageSquare size={18} color={p.brandPrimary} />
          </div>
          <div>
            <SpecText id={`${artboardId}-info-t`} name="Info Title" variant="titleMedium" color={p.threadAccentText} colorToken={p.threadAccentTextToken} style={{ fontSize: 13.5 }}>
              Who can reply to my stories
            </SpecText>
            <SpecText id={`${artboardId}-info-s`} name="Info Subtitle" variant="caption" color={p.threadAccentText} colorToken={p.threadAccentTextToken} style={{ fontWeight: 400, lineHeight: '16px', marginTop: 2 }}>
              Control whether public reel viewers or only 1st-degree connections can reply directly to your stories.
            </SpecText>
          </div>
        </div>

        <RadioOptionList
          abId={artboardId}
          groupId={`${artboardId}-radio`}
          label="Story Reply Audience"
          options={options}
          palette={p}
        />

        <CategoryGroup id={`${artboardId}-pub`} label="Public Story Controls" palette={p}>
          <SettingRow
            id={`${artboardId}-pub-conn`}
            title="Show Connect button on Public Stories"
            subtitle="Allow non-connections watching reels to send a request"
            icon={<Users size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-pub-hide-blk`}
            title="Blocked contacts"
            subtitle="3 blocked accounts hidden from stories & replies"
            valueTag="3"
            icon={<Ban size={17} color={p.statusDanger} />}
            iconBg={isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2'}
            iconBgToken="Semantic / Red Soft"
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsStoryReplyPrivacyLightScreen() {
  return <SettingsStoryReplyPrivacyBase artboardId="settings-story-reply-light" palette={LIGHT_PALETTE} />
}
export function SettingsStoryReplyPrivacyDarkScreen() {
  return <SettingsStoryReplyPrivacyBase artboardId="settings-story-reply-dark" palette={DARK_PALETTE} />
}

function SettingsGroupPrivacyBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'

  const whoOptions = [
    {
      key: 'anyone',
      title: 'Anyone',
      subtitle: 'Any Threadly user can add or invite you to a group',
      selected: false,
    },
    {
      key: 'connections',
      title: 'Only my connections',
      subtitle: 'Only your 1st-degree connections can add you to groups',
      selected: true,
    },
  ]

  const approvalOptions = [
    {
      key: 'requires',
      title: 'Requires approval',
      subtitle: 'Hold additions as pending invite requests until you tap Accept',
      selected: true,
    },
    {
      key: 'auto',
      title: 'Auto-approve',
      subtitle: 'Automatically join groups added by allowed contacts immediately',
      selected: false,
    },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Settings / Group Privacy (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <SettingsSubHeader artboardId={artboardId} title="Group Add & Approval" palette={p} />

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
        <div
          {...inspectAttrs({
            id: `${artboardId}-info-card`,
            name: 'Group Privacy Info Card',
            role: 'surface',
            bgToken: p.threadAccentBgToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 13,
            borderRadius: 16,
            backgroundColor: p.threadAccentBg,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 11,
          }}
        >
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: isDark ? p.surfaceElevated : '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Users size={18} color={p.brandPrimary} />
          </div>
          <div>
            <SpecText id={`${artboardId}-info-t`} name="Info Title" variant="titleMedium" color={p.threadAccentText} colorToken={p.threadAccentTextToken} style={{ fontSize: 13.5 }}>
              Group Invite & Join Controls
            </SpecText>
            <SpecText id={`${artboardId}-info-s`} name="Info Subtitle" variant="caption" color={p.threadAccentText} colorToken={p.threadAccentTextToken} style={{ fontWeight: 400, lineHeight: '16px', marginTop: 2 }}>
              Decide who can add you to groups and whether you want to approve group invites before joining.
            </SpecText>
          </div>
        </div>

        <RadioOptionList
          abId={artboardId}
          groupId={`${artboardId}-who-radio`}
          label="Who Can Add Me to Groups"
          options={whoOptions}
          palette={p}
        />

        <RadioOptionList
          abId={artboardId}
          groupId={`${artboardId}-approval-radio`}
          label="Join Approval Mode"
          options={approvalOptions}
          palette={p}
        />

        <CategoryGroup id={`${artboardId}-extra`} label="Pending Invite Preferences" palette={p}>
          <SettingRow
            id={`${artboardId}-notify`}
            title="Notify on pending group invites"
            subtitle="Alert me when someone asks to add me to a group"
            icon={<Bell size={17} color={p.brandPrimary} />}
            iconBg={p.brandSoft}
            iconBgToken={p.brandSoftToken}
            toggle={true}
            palette={p}
          />
          <SettingRow
            id={`${artboardId}-blocked-note`}
            title="Blocked contacts"
            subtitle="Blocked accounts can never add or invite you"
            icon={<Ban size={17} color={p.statusDanger} />}
            iconBg={isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2'}
            iconBgToken="Semantic / Red Soft"
            chevron={false}
            showDivider
            palette={p}
          />
        </CategoryGroup>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} bgColor={p.surfacePrimary} bgToken={p.surfacePrimaryToken} />
    </PhoneScreen>
  )
}

export function SettingsGroupPrivacyLightScreen() {
  return <SettingsGroupPrivacyBase artboardId="settings-group-privacy-light" palette={LIGHT_PALETTE} />
}
export function SettingsGroupPrivacyDarkScreen() {
  return <SettingsGroupPrivacyBase artboardId="settings-group-privacy-dark" palette={DARK_PALETTE} />
}
