import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Camera,
  Check,
  CheckCircle2,
  EyeOff,
  Lock,
  Mail,
  MailCheck,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import {
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import {
  FacebookLogoIcon,
  GoogleLogoIcon,
} from '../components/ThreadlyIcons'
import { LIGHT_PALETTE, TYPE_SCALE } from '../tokens'

const p = LIGHT_PALETTE
const FACEBOOK_BLUE = '#1877F2'

function StepHeader({
  artboardId,
  step,
  total = 3,
  badgeText,
}: {
  artboardId: string
  step: number
  total?: number
  badgeText?: string
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-step-header`,
        name: 'Registration Step Header',
        role: 'row',
        bgToken: p.bgCanvasToken,
        sizeHint: 'fillMaxWidth × 48 dp',
      })}
      style={{
        height: 48,
        paddingLeft: 16,
        paddingRight: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        flexShrink: 0,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${artboardId}-back-btn`,
          name: 'Back Button',
          role: 'button',
          bgToken: p.surfacePrimaryToken,
          sizeHint: '36 × 36 dp',
        })}
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          backgroundColor: p.surfacePrimary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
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
          <ArrowLeft size={18} strokeWidth={2} />
        </span>
      </div>

      {/* 3-Step Segmented Progress */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-progress-bar`,
          name: `Step ${step} of ${total} Progress`,
          role: 'row',
          sizeHint: '132 × 4 dp',
        })}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          flex: 1,
          maxWidth: 140,
        }}
      >
        {Array.from({ length: total }).map((_, idx) => {
          const filled = idx < step
          return (
            <div
              key={idx}
              {...inspectAttrs({
                id: `${artboardId}-progress-seg-${idx + 1}`,
                name: `Step ${idx + 1} Bar`,
                role: 'divider',
                bgToken: filled ? p.brandPrimaryToken : p.surfaceSecondaryToken,
                sizeHint: 'flex 1 × 4 dp',
              })}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 999,
                backgroundColor: filled ? p.brandPrimary : p.surfaceSecondary,
              }}
            />
          )
        })}
      </div>

      <div
        {...inspectAttrs({
          id: `${artboardId}-step-badge`,
          name: 'Step Indicator Badge',
          role: 'badge',
          bgToken: badgeText ? p.threadAccentBgToken : p.surfacePrimaryToken,
          colorToken: badgeText ? p.threadAccentTextToken : p.textSecondaryToken,
          typeToken: TYPE_SCALE.caption.token,
          sizeHint: 'wrapContent × 24 dp',
        })}
        style={{
          height: 24,
          paddingLeft: 9,
          paddingRight: 9,
          borderRadius: 999,
          backgroundColor: badgeText ? p.threadAccentBg : p.surfacePrimary,
          color: badgeText ? p.threadAccentText : p.textSecondary,
          fontSize: 11.5,
          fontWeight: 600,
          lineHeight: '24px',
          flexShrink: 0,
        }}
      >
        {badgeText ?? `Step ${step} of ${total}`}
      </div>
    </div>
  )
}

export function RegisterAccountScreen() {
  const abId = 'register-form'

  return (
    <PhoneScreen artboardId={abId} title="Register / Account Setup" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <StepHeader artboardId={abId} step={1} />

      <div
        {...inspectAttrs({
          id: `${abId}-body`,
          name: 'Registration Form Body',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingLeft: 24,
          paddingRight: 24,
          paddingTop: 10,
          paddingBottom: 14,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Title & Subtitle */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
            <span
              {...inspectAttrs({
                id: `${abId}-title`,
                name: 'Registration Title',
                role: 'text',
                colorToken: p.textPrimaryToken,
                typeToken: 'Display / Auth Title',
              })}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 23,
                fontWeight: 700,
                lineHeight: '29px',
                letterSpacing: -0.45,
                color: p.textPrimary,
              }}
            >
              Create your account
            </span>
            <SpecText
              id={`${abId}-subtitle`}
              name="Registration Subtitle"
              variant="bodyPreview"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              Sign up fast with Google, Facebook, or your email address.
            </SpecText>
          </div>

          {/* Social Sign-Up Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div
              {...inspectAttrs({
                id: `${abId}-google-btn`,
                name: 'Sign Up with Google Button',
                role: 'button',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                elevationDp: '1',
                sizeHint: 'fillMaxWidth × 46 dp',
              })}
              style={{
                height: 46,
                borderRadius: 14,
                backgroundColor: p.surfaceElevated,
                border: '1px solid rgba(15, 23, 42, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
              }}
            >
              <GoogleLogoIcon size={18} />
              <SpecText
                id={`${abId}-google-label`}
                name="Google Sign-Up Label"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
                style={{ fontSize: 14.5 }}
              >
                Continue with Google
              </SpecText>
            </div>

            <div
              {...inspectAttrs({
                id: `${abId}-facebook-btn`,
                name: 'Sign Up with Facebook Button',
                role: 'button',
                bgToken: 'Brand / Facebook Blue',
                colorToken: 'Text / On Brand',
                sizeHint: 'fillMaxWidth × 46 dp',
              })}
              style={{
                height: 46,
                borderRadius: 14,
                backgroundColor: FACEBOOK_BLUE,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <FacebookLogoIcon size={18} color="#FFFFFF" />
              <SpecText
                id={`${abId}-facebook-label`}
                name="Facebook Sign-Up Label"
                variant="titleMedium"
                color="#FFFFFF"
                colorToken="Text / On Brand"
                style={{ fontSize: 14.5 }}
              >
                Continue with Facebook
              </SpecText>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: 32,
              marginTop: 6,
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ flex: 1, height: 1, backgroundColor: p.borderHairline }} />
            <SpecText
              id={`${abId}-divider-label`}
              name="Divider Label"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              or register with email
            </SpecText>
            <div style={{ flex: 1, height: 1, backgroundColor: p.borderHairline }} />
          </div>

          {/* Email Field */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <SpecText
                id={`${abId}-email-label`}
                name="Email Field Label"
                variant="labelMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Email address
              </SpecText>
              <div
                {...inspectAttrs({
                  id: `${abId}-email-input`,
                  name: 'Email Input Field',
                  role: 'input',
                  bgToken: p.surfaceSecondaryToken,
                  borderToken: p.borderHairlineToken,
                  sizeHint: 'fillMaxWidth × 46 dp',
                })}
                style={{
                  height: 46,
                  borderRadius: 14,
                  backgroundColor: p.surfaceSecondary,
                  border: `1px solid ${p.borderHairline}`,
                  paddingLeft: 14,
                  paddingRight: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Mail size={16} strokeWidth={1.9} color={p.textSecondary} />
                  <SpecText
                    id={`${abId}-email-value`}
                    name="Entered Email Address"
                    variant="bodyMessage"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                  >
                    maya.lin@studio.io
                  </SpecText>
                </div>
                <span
                  {...inspectAttrs({
                    id: `${abId}-email-valid-icon`,
                    name: 'Valid Email Check',
                    role: 'icon',
                    colorToken: p.statusOnlineToken,
                  })}
                  data-icon-name="CheckCircle2"
                  data-icon-stroke="2"
                  style={{ display: 'inline-flex', color: p.statusOnline }}
                >
                  <CheckCircle2 size={16} strokeWidth={2} />
                </span>
              </div>
            </div>

            {/* Password + Strength Meter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <SpecText
                id={`${abId}-pw-label`}
                name="Password Field Label"
                variant="labelMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Create password
              </SpecText>
              <div
                {...inspectAttrs({
                  id: `${abId}-pw-input`,
                  name: 'Password Input Field',
                  role: 'input',
                  bgToken: p.surfaceSecondaryToken,
                  borderToken: p.brandPrimaryToken,
                  sizeHint: 'fillMaxWidth × 46 dp',
                })}
                style={{
                  height: 46,
                  borderRadius: 14,
                  backgroundColor: p.bgCanvas,
                  border: `1.5px solid ${p.brandPrimary}`,
                  boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.10)',
                  paddingLeft: 14,
                  paddingRight: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Lock size={16} strokeWidth={1.9} color={p.brandPrimary} />
                  <SpecText
                    id={`${abId}-pw-dots`}
                    name="Masked Password Dots"
                    variant="bodyMessage"
                    color={p.textPrimary}
                    colorToken={p.textPrimaryToken}
                    style={{ letterSpacing: 2 }}
                  >
                    ••••••••••••
                  </SpecText>
                </div>
                <EyeOff size={16} strokeWidth={1.9} color={p.textSecondary} />
              </div>

              {/* Password Strength Meter */}
              <div
                {...inspectAttrs({
                  id: `${abId}-pw-strength`,
                  name: 'Password Strength Meter',
                  role: 'column',
                  sizeHint: 'fillMaxWidth × 24 dp',
                })}
                style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 3 }}
              >
                <div style={{ display: 'flex', gap: 5 }}>
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      {...inspectAttrs({
                        id: `${abId}-pw-bar-${bar}`,
                        name: `Strength Segment ${bar}`,
                        role: 'divider',
                        bgToken: bar <= 3 ? p.statusOnlineToken : p.surfaceSecondaryToken,
                        sizeHint: 'flex 1 × 4 dp',
                      })}
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 999,
                        backgroundColor: bar <= 3 ? p.statusOnline : p.surfaceSecondary,
                      }}
                    />
                  ))}
                </div>
                <SpecText
                  id={`${abId}-pw-strength-label`}
                  name="Strength Feedback Text"
                  variant="caption"
                  color={p.statusOnline}
                  colorToken={p.statusOnlineToken}
                >
                  Strong password · 8+ characters & symbol
                </SpecText>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div
              {...inspectAttrs({
                id: `${abId}-terms-row`,
                name: 'Terms Agreement Row',
                role: 'row',
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 2 }}
            >
              <div
                {...inspectAttrs({
                  id: `${abId}-terms-checkbox`,
                  name: 'Consent Checkbox (Checked)',
                  role: 'button',
                  bgToken: p.brandPrimaryToken,
                  sizeHint: '18 × 18 dp',
                })}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  backgroundColor: p.brandPrimary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                <Check size={12} strokeWidth={2.8} color="#FFFFFF" />
              </div>
              <SpecText
                id={`${abId}-terms-text`}
                name="Terms & Privacy Text"
                variant="caption"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
                style={{ lineHeight: '17px', fontWeight: 400 }}
              >
                I agree to Threadly&apos;s Terms of Service and Privacy Policy.
              </SpecText>
            </div>

            {/* Primary CTA */}
            <div
              {...inspectAttrs({
                id: `${abId}-submit-btn`,
                name: 'Send Verification Code CTA',
                role: 'button',
                bgToken: p.brandPrimaryToken,
                colorToken: p.brandOnPrimaryToken,
                typeToken: TYPE_SCALE.titleMedium.token,
                elevationDp: '4',
                sizeHint: 'fillMaxWidth × 50 dp',
              })}
              style={{
                marginTop: 4,
                height: 50,
                borderRadius: 14,
                backgroundColor: p.brandPrimary,
                color: p.brandOnPrimary,
                fontSize: 15,
                fontWeight: 600,
                lineHeight: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
              }}
            >
              <span>Send Verification Code</span>
              <ArrowRight size={17} strokeWidth={2.2} color="#FFFFFF" />
            </div>
          </div>
        </div>

        {/* Bottom Sign-In Link */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <SpecText
            id={`${abId}-footer-prompt`}
            name="Existing User Prompt"
            variant="bodyPreview"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            Already have an account?
          </SpecText>
          <SpecText
            id={`${abId}-footer-link`}
            name="Sign In Link"
            variant="labelMedium"
            color={p.brandPrimary}
            colorToken={p.brandPrimaryToken}
            style={{ fontSize: 13.5 }}
          >
            Sign in
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

export function RegisterOtpScreen() {
  const abId = 'register-otp'
  const digits = [
    { val: '4', filled: true, focused: false },
    { val: '8', filled: true, focused: false },
    { val: '2', filled: true, focused: false },
    { val: '9', filled: true, focused: false },
    { val: '', filled: false, focused: true },
    { val: '', filled: false, focused: false },
  ]

  return (
    <PhoneScreen artboardId={abId} title="Register / Email OTP Verification" palette={p}>
      <StatusBar artboardId={abId} palette={p} />
      <StepHeader artboardId={abId} step={2} />

      <div
        {...inspectAttrs({
          id: `${abId}-body`,
          name: 'OTP Verification Container',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingLeft: 24,
          paddingRight: 24,
          paddingTop: 28,
          paddingBottom: 24,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Icon Badge */}
          <div
            {...inspectAttrs({
              id: `${abId}-mail-badge`,
              name: 'Email OTP Icon Badge',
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
              marginBottom: 20,
            }}
          >
            <span
              {...inspectAttrs({
                id: `${abId}-mail-icon`,
                name: 'Mail Check Icon',
                role: 'icon',
                colorToken: p.brandPrimaryToken,
              })}
              data-icon-name="MailCheck"
              data-icon-stroke="1.9"
              style={{ display: 'inline-flex', color: p.brandPrimary }}
            >
              <MailCheck size={26} strokeWidth={1.9} />
            </span>
          </div>

          {/* Heading */}
          <span
            {...inspectAttrs({
              id: `${abId}-title`,
              name: 'OTP Screen Title',
              role: 'text',
              colorToken: p.textPrimaryToken,
              typeToken: 'Display / Auth Title',
            })}
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              lineHeight: '30px',
              letterSpacing: -0.45,
              color: p.textPrimary,
              marginBottom: 8,
            }}
          >
            Verify your email
          </span>

          <SpecText
            id={`${abId}-subtitle`}
            name="OTP Instruction Text"
            variant="bodyPreview"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ lineHeight: '20px' }}
          >
            Enter the 6-digit verification code we sent to
          </SpecText>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 4,
              marginBottom: 28,
            }}
          >
            <SpecText
              id={`${abId}-target-email`}
              name="Target Email Address"
              variant="titleMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              maya.lin@studio.io
            </SpecText>
            <SpecText
              id={`${abId}-edit-email`}
              name="Change Email Action"
              variant="labelMedium"
              color={p.brandPrimary}
              colorToken={p.brandPrimaryToken}
            >
              Edit
            </SpecText>
          </div>

          {/* 6-Digit OTP Input Boxes */}
          <div
            {...inspectAttrs({
              id: `${abId}-otp-row`,
              name: '6-Digit OTP Input Grid',
              role: 'row',
              sizeHint: 'fillMaxWidth × 56 dp',
            })}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 20,
            }}
          >
            {digits.map((d, idx) => (
              <div
                key={idx}
                {...inspectAttrs({
                  id: `${abId}-otp-cell-${idx + 1}`,
                  name: d.focused
                    ? `OTP Digit ${idx + 1} (Focused)`
                    : d.filled
                      ? `OTP Digit ${idx + 1} (Filled)`
                      : `OTP Digit ${idx + 1} (Empty)`,
                  role: 'input',
                  bgToken: d.focused || d.filled ? p.bgCanvasToken : p.surfacePrimaryToken,
                  borderToken: d.focused
                    ? p.brandPrimaryToken
                    : d.filled
                      ? 'Border / Input Filled'
                      : p.borderHairlineToken,
                  sizeHint: '50 × 56 dp',
                })}
                style={{
                  flex: 1,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: d.focused || d.filled ? p.bgCanvas : p.surfacePrimary,
                  border: d.focused
                    ? `1.5px solid ${p.brandPrimary}`
                    : d.filled
                      ? '1.5px solid #CBD5E1'
                      : `1px solid ${p.borderHairline}`,
                  boxShadow: d.focused ? '0 0 0 3px rgba(79, 70, 229, 0.12)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {d.filled ? (
                  <span
                    {...inspectAttrs({
                      id: `${abId}-otp-digit-val-${idx + 1}`,
                      name: 'OTP Digit Value',
                      role: 'text',
                      colorToken: p.textPrimaryToken,
                      typeToken: 'Display / OTP Digit',
                    })}
                    style={{
                      fontFamily: "'JetBrains Mono', 'Inter', monospace",
                      fontSize: 22,
                      fontWeight: 700,
                      lineHeight: '26px',
                      color: p.textPrimary,
                    }}
                  >
                    {d.val}
                  </span>
                ) : d.focused ? (
                  <div
                    {...inspectAttrs({
                      id: `${abId}-otp-cursor`,
                      name: 'Active Input Caret',
                      role: 'divider',
                      bgToken: p.brandPrimaryToken,
                      sizeHint: '2 × 24 dp',
                    })}
                    style={{
                      width: 2,
                      height: 24,
                      borderRadius: 999,
                      backgroundColor: p.brandPrimary,
                    }}
                  />
                ) : null}
              </div>
            ))}
          </div>

          {/* Resend Timer Row */}
          <div
            {...inspectAttrs({
              id: `${abId}-resend-row`,
              name: 'Resend Countdown Row',
              role: 'row',
              sizeHint: 'fillMaxWidth × 24 dp',
            })}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <SpecText
              id={`${abId}-resend-prompt`}
              name="Resend Prompt"
              variant="bodyPreview"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              Didn&apos;t receive the code?
            </SpecText>
            <span
              {...inspectAttrs({
                id: `${abId}-resend-timer`,
                name: 'Resend Countdown Timer',
                role: 'text',
                colorToken: p.brandPrimaryToken,
                typeToken: 'Mono / Countdown',
              })}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12.5,
                fontWeight: 600,
                lineHeight: '16px',
                color: p.brandPrimary,
              }}
            >
              Resend in 00:42
            </span>
          </div>

          {/* Verify CTA (Waiting for 2 remaining digits -> 48% opacity) */}
          <div
            {...inspectAttrs({
              id: `${abId}-verify-btn`,
              name: 'Verify & Continue CTA (Incomplete)',
              role: 'button',
              bgToken: p.brandPrimaryToken,
              colorToken: p.brandOnPrimaryToken,
              typeToken: TYPE_SCALE.titleMedium.token,
              sizeHint: 'fillMaxWidth × 50 dp',
            })}
            style={{
              height: 50,
              borderRadius: 14,
              backgroundColor: p.brandPrimary,
              opacity: 0.48,
              color: p.brandOnPrimary,
              fontSize: 15,
              fontWeight: 600,
              lineHeight: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span>Verify &amp; Continue</span>
            <ArrowRight size={17} strokeWidth={2.2} color="#FFFFFF" />
          </div>
        </div>

        {/* Security / Spam Note Card */}
        <div
          {...inspectAttrs({
            id: `${abId}-tip-card`,
            name: 'Verification Tip Card',
            role: 'surface',
            bgToken: p.surfacePrimaryToken,
            borderToken: p.borderHairlineToken,
            sizeHint: 'fillMaxWidth × wrapContent',
          })}
          style={{
            padding: 14,
            borderRadius: 14,
            backgroundColor: p.surfacePrimary,
            border: `1px solid ${p.borderHairline}`,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <ShieldCheck
            size={18}
            strokeWidth={2}
            color={p.brandPrimary}
            style={{ flexShrink: 0, marginTop: 1 }}
          />
          <SpecText
            id={`${abId}-tip-text`}
            name="Verification Tip Copy"
            variant="caption"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
            style={{ lineHeight: '17px', fontWeight: 400 }}
          >
            Code expires in 10 minutes. Check your spam folder if it does not appear in your inbox.
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={abId} palette={p} />
    </PhoneScreen>
  )
}

function UserIdCreationBase({
  artboardId,
  title,
  available,
}: {
  artboardId: string
  title: string
  available: boolean
}) {
  const suggestions = ['@maya.lin24', '@maya_design', '@heymaya']

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <StepHeader artboardId={artboardId} step={3} badgeText="Final step" />

      <div
        {...inspectAttrs({
          id: `${artboardId}-body`,
          name: 'User ID Setup Body',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingLeft: 24,
          paddingRight: 24,
          paddingTop: 12,
          paddingBottom: 16,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Title */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
            <span
              {...inspectAttrs({
                id: `${artboardId}-title`,
                name: 'User ID Screen Title',
                role: 'text',
                colorToken: p.textPrimaryToken,
                typeToken: 'Display / Auth Title',
              })}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 23,
                fontWeight: 700,
                lineHeight: '29px',
                letterSpacing: -0.45,
                color: p.textPrimary,
              }}
            >
              Claim your User ID
            </span>
            <SpecText
              id={`${artboardId}-subtitle`}
              name="User ID Description"
              variant="bodyPreview"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
              style={{ lineHeight: '19px' }}
            >
              Your unique Threadly ID lets anyone find and message you without your phone number.
            </SpecText>
          </div>

          {/* Avatar Picker Row */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-avatar-row`,
              name: 'Profile Photo Picker Row',
              role: 'row',
              bgToken: p.surfacePrimaryToken,
              borderToken: p.borderHairlineToken,
              sizeHint: 'fillMaxWidth × 84 dp',
            })}
            style={{
              padding: 12,
              borderRadius: 16,
              backgroundColor: p.surfacePrimary,
              border: `1px solid ${p.borderHairline}`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 16,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${artboardId}-avatar-circle`,
                name: 'Profile Avatar Preview',
                role: 'avatar',
                bgToken: p.brandPrimaryToken,
                sizeHint: '60 × 60 dp',
              })}
              style={{
                width: 60,
                height: 60,
                borderRadius: 999,
                backgroundColor: p.brandPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                ML
              </span>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-camera-badge`,
                  name: 'Upload Photo Badge',
                  role: 'button',
                  bgToken: p.surfaceElevatedToken,
                  borderToken: p.bgCanvasToken,
                  sizeHint: '24 × 24 dp',
                })}
                style={{
                  position: 'absolute',
                  right: -2,
                  bottom: -2,
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: p.surfaceElevated,
                  border: `2px solid ${p.bgCanvas}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(15, 23, 42, 0.14)',
                }}
              >
                <Camera size={12} strokeWidth={2.2} color={p.textPrimary} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <SpecText
                id={`${artboardId}-photo-title`}
                name="Avatar Action Title"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Add profile photo
              </SpecText>
              <SpecText
                id={`${artboardId}-photo-hint`}
                name="Avatar Optional Hint"
                variant="caption"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
              >
                Optional · Verified via maya.lin@studio.io
              </SpecText>
            </div>
          </div>

          {/* Display Name */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
            <SpecText
              id={`${artboardId}-name-label`}
              name="Display Name Label"
              variant="labelMedium"
              color={p.textPrimary}
              colorToken={p.textPrimaryToken}
            >
              Display name
            </SpecText>
            <div
              {...inspectAttrs({
                id: `${artboardId}-name-input`,
                name: 'Display Name Input',
                role: 'input',
                bgToken: p.surfaceSecondaryToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × 46 dp',
              })}
              style={{
                height: 46,
                borderRadius: 14,
                backgroundColor: p.surfaceSecondary,
                border: `1px solid ${p.borderHairline}`,
                paddingLeft: 14,
                paddingRight: 14,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <SpecText
                id={`${artboardId}-name-value`}
                name="Display Name Value"
                variant="bodyMessage"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Maya Lin
              </SpecText>
            </div>
          </div>

          {/* MAIN Hero Field: Unique User ID */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <SpecText
                id={`${artboardId}-userid-label`}
                name="User ID Field Label"
                variant="labelMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                User ID (Main Handle)
              </SpecText>
              <SpecText
                id={`${artboardId}-userid-req`}
                name="Required Handle Hint"
                variant="caption"
                color={p.brandPrimary}
                colorToken={p.brandPrimaryToken}
                style={{ fontWeight: 600 }}
              >
                Unique across Threadly
              </SpecText>
            </div>

            <div
              {...inspectAttrs({
                id: `${artboardId}-userid-input`,
                name: available ? 'User ID Input (Available)' : 'User ID Input (Taken)',
                role: 'input',
                bgToken: available ? p.bgCanvasToken : '#FEF2F2',
                borderToken: available ? p.statusOnlineToken : p.statusDangerToken,
                sizeHint: 'fillMaxWidth × 52 dp',
              })}
              style={{
                height: 52,
                borderRadius: 14,
                backgroundColor: available ? p.bgCanvas : '#FEF2F2',
                border: `1.5px solid ${available ? p.statusOnline : p.statusDanger}`,
                boxShadow: available
                  ? '0 0 0 3px rgba(16, 185, 129, 0.12)'
                  : '0 0 0 3px rgba(239, 68, 68, 0.12)',
                paddingLeft: 10,
                paddingRight: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <div
                  {...inspectAttrs({
                    id: `${artboardId}-at-prefix`,
                    name: '@ Prefix Chip',
                    role: 'badge',
                    bgToken: p.threadAccentBgToken,
                    sizeHint: '30 × 30 dp',
                  })}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    backgroundColor: p.threadAccentBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <AtSign size={15} strokeWidth={2.4} color={p.threadAccentText} />
                </div>
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-userid-value`,
                    name: 'Entered User ID Handle',
                    role: 'text',
                    colorToken: p.textPrimaryToken,
                    typeToken: 'Mono / User ID Value',
                  })}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 15,
                    fontWeight: 600,
                    lineHeight: '20px',
                    color: p.textPrimary,
                  }}
                >
                  {available ? 'maya.lin' : 'maya'}
                </span>
              </div>

              <div
                {...inspectAttrs({
                  id: `${artboardId}-availability-pill`,
                  name: available ? 'Available Status Pill' : 'Unavailable Status Pill',
                  role: 'badge',
                  bgToken: available ? 'Semantic / Green Soft (12%)' : 'Semantic / Red Soft (12%)',
                  sizeHint: 'wrapContent × 26 dp',
                })}
                style={{
                  height: 26,
                  paddingLeft: 8,
                  paddingRight: 9,
                  borderRadius: 999,
                  backgroundColor: available
                    ? 'rgba(16, 185, 129, 0.12)'
                    : 'rgba(239, 68, 68, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  flexShrink: 0,
                }}
              >
                {available ? (
                  <CheckCircle2 size={13} strokeWidth={2.4} color={p.statusOnline} />
                ) : (
                  <XCircle size={13} strokeWidth={2.4} color={p.statusDanger} />
                )}
                <SpecText
                  id={`${artboardId}-availability-text`}
                  name="Availability Status Text"
                  variant="badge"
                  color={available ? p.statusOnline : p.statusDanger}
                  colorToken={available ? p.statusOnlineToken : p.statusDangerToken}
                  style={{ fontSize: 11.5 }}
                >
                  {available ? 'Available' : 'Taken'}
                </SpecText>
              </div>
            </div>

            {!available && (
              <SpecText
                id={`${artboardId}-taken-msg`}
                name="Taken Error Message"
                variant="caption"
                color={p.statusDanger}
                colorToken={p.statusDangerToken}
                style={{ fontSize: 12, fontWeight: 500, marginTop: 2 }}
              >
                @maya is already claimed. Pick an available suggestion:
              </SpecText>
            )}
          </div>

          {/* Conditional Card: Available Preview & Rules OR Taken Suggestions */}
          {available ? (
            <div
              {...inspectAttrs({
                id: `${artboardId}-rules-card`,
                name: 'User ID Rules & Link Card',
                role: 'surface',
                bgToken: p.surfacePrimaryToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                padding: 12,
                borderRadius: 14,
                backgroundColor: p.surfacePrimary,
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <SpecText
                  id={`${artboardId}-link-label`}
                  name="Profile URL Label"
                  variant="caption"
                  color={p.textTertiary}
                  colorToken={p.textTertiaryToken}
                >
                  Shareable Link
                </SpecText>
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-link-url`,
                    name: 'Generated Threadly URL',
                    role: 'text',
                    colorToken: p.brandPrimaryToken,
                    typeToken: 'Mono / Share URL',
                  })}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    fontWeight: 600,
                    color: p.brandPrimary,
                  }}
                >
                  threadly.me/@maya.lin
                </span>
              </div>

              <div style={{ height: 1, backgroundColor: p.borderHairline }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Check size={13} strokeWidth={2.5} color={p.statusOnline} />
                  <SpecText
                    id={`${artboardId}-rule-1`}
                    name="Rule 1 Copy"
                    variant="caption"
                    color={p.textSecondary}
                    colorToken={p.textSecondaryToken}
                    style={{ fontWeight: 400 }}
                  >
                    3–24 characters (a–z, 0–9, period, underscore)
                  </SpecText>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Check size={13} strokeWidth={2.5} color={p.statusOnline} />
                  <SpecText
                    id={`${artboardId}-rule-2`}
                    name="Rule 2 Copy"
                    variant="caption"
                    color={p.textSecondary}
                    colorToken={p.textSecondaryToken}
                    style={{ fontWeight: 400 }}
                  >
                    Verified email linked · Ready for direct threads
                  </SpecText>
                </div>
              </div>
            </div>
          ) : (
            <div
              {...inspectAttrs({
                id: `${artboardId}-suggestions-card`,
                name: 'Available Handle Suggestions',
                role: 'surface',
                bgToken: p.surfacePrimaryToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                padding: 12,
                borderRadius: 14,
                backgroundColor: p.surfacePrimary,
                border: `1px solid ${p.borderHairline}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
              }}
            >
              <SpecText
                id={`${artboardId}-suggestions-title`}
                name="Suggestions Label"
                variant="caption"
                color={p.textTertiary}
                colorToken={p.textTertiaryToken}
                style={{ fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}
              >
                AVAILABLE HANDLES
              </SpecText>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {suggestions.map((handle, i) => (
                  <div
                    key={handle}
                    {...inspectAttrs({
                      id: `${artboardId}-suggestion-${i + 1}`,
                      name: `Suggested Handle / ${handle}`,
                      role: 'chip',
                      bgToken: p.threadAccentBgToken,
                      colorToken: p.threadAccentTextToken,
                      typeToken: 'Mono / Handle Chip',
                      sizeHint: 'wrapContent × 30 dp',
                    })}
                    style={{
                      height: 30,
                      paddingLeft: 11,
                      paddingRight: 11,
                      borderRadius: 999,
                      backgroundColor: p.threadAccentBg,
                      color: p.threadAccentText,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      fontWeight: 600,
                      lineHeight: '30px',
                    }}
                  >
                    {handle}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Complete Registration CTA */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-finish-btn`,
            name: available
              ? 'Complete Setup CTA (Active)'
              : 'Complete Setup CTA (Disabled)',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            colorToken: p.brandOnPrimaryToken,
            typeToken: TYPE_SCALE.titleMedium.token,
            elevationDp: available ? '4' : '0',
            sizeHint: 'fillMaxWidth × 52 dp',
          })}
          style={{
            height: 52,
            borderRadius: 14,
            backgroundColor: p.brandPrimary,
            opacity: available ? 1 : 0.45,
            color: p.brandOnPrimary,
            fontSize: 15,
            fontWeight: 600,
            lineHeight: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: available ? '0 8px 20px rgba(79, 70, 229, 0.25)' : 'none',
          }}
        >
          <span>Complete Setup &amp; Start Chatting</span>
          <ArrowRight size={17} strokeWidth={2.2} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function RegisterUserIdMainScreen() {
  return (
    <UserIdCreationBase
      artboardId="register-userid-main"
      title="Register / User ID Creation (Main)"
      available={true}
    />
  )
}

export function RegisterUserIdTakenScreen() {
  return (
    <UserIdCreationBase
      artboardId="register-userid-taken"
      title="Register / User ID Taken"
      available={false}
    />
  )
}
