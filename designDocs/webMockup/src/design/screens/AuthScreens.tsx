import { AlertCircle, ArrowLeft, ArrowRight, Mail, MailCheck, ShieldCheck } from 'lucide-react'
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
  ThreadlyLogoMark,
} from '../components/ThreadlyIcons'
import { DARK_PALETTE, LIGHT_PALETTE, TYPE_SCALE, type ThreadlyPalette } from '../tokens'

const FACEBOOK_BLUE = '#1877F2'

function LoginBase({
  artboardId,
  title,
  palette,
  hasError = false,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
  hasError?: boolean
}) {
  const p = palette
  const isDark = p.mode === 'dark'

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div
        {...inspectAttrs({
          id: `${artboardId}-body`,
          name: 'Auth Content Container',
          role: 'column',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          paddingLeft: 24,
          paddingRight: 24,
          paddingTop: 22,
          paddingBottom: 16,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Main Stack */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Brand + Heading */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-hero`,
              name: 'Brand & Welcome Header',
              role: 'column',
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-logo`,
                  name: 'Threadly Brand Mark',
                  role: 'icon',
                  bgToken: p.brandPrimaryToken,
                  sizeHint: '40 × 40 dp',
                })}
                data-icon-name="ThreadlyLogoMark"
                data-icon-stroke="1.9"
                style={{ display: 'inline-flex' }}
              >
                <ThreadlyLogoMark size={40} color={p.brandPrimary} />
              </div>
              <SpecText
                id={`${artboardId}-app-name`}
                name="App Wordmark"
                variant="screenTitle"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Threadly
              </SpecText>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                {...inspectAttrs({
                  id: `${artboardId}-heading`,
                  name: 'Login Screen Title',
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
                }}
              >
                Welcome back
              </span>
              <SpecText
                id={`${artboardId}-subtitle`}
                name="Login Subtitle"
                variant="bodyPreview"
                color={p.textSecondary}
                colorToken={p.textSecondaryToken}
              >
                Sign in with a one-time email code, or use Google or Facebook below.
              </SpecText>
            </div>
          </div>

          {/* Passwordless Email-Only Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <SpecText
                id={`${artboardId}-email-label`}
                name="Email Input Label"
                variant="labelMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
              >
                Email address
              </SpecText>
              <div
                {...inspectAttrs({
                  id: `${artboardId}-email-input`,
                  name: hasError ? 'Email Input (Validation Error)' : 'Email Input Field',
                  role: 'input',
                  bgToken: hasError ? (isDark ? 'rgba(248, 113, 113, 0.10)' : '#FEF2F2') : p.surfaceSecondaryToken,
                  borderToken: hasError ? p.statusDangerToken : p.brandPrimaryToken,
                  sizeHint: 'fillMaxWidth × 50 dp',
                })}
                style={{
                  height: 50,
                  borderRadius: 14,
                  backgroundColor: hasError
                    ? isDark
                      ? 'rgba(248, 113, 113, 0.10)'
                      : '#FEF2F2'
                    : p.surfaceSecondary,
                  border: hasError
                    ? `1.5px solid ${p.statusDanger}`
                    : `1px solid ${p.borderHairline}`,
                  boxShadow: hasError ? '0 0 0 3px rgba(239, 68, 68, 0.12)' : 'none',
                  paddingLeft: 14,
                  paddingRight: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-email-icon`,
                    name: 'Email Field Icon',
                    role: 'icon',
                    colorToken: hasError ? p.statusDangerToken : p.textTertiaryToken,
                  })}
                  data-icon-name="Mail"
                  data-icon-stroke="1.9"
                  style={{ display: 'inline-flex', color: hasError ? p.statusDanger : p.textTertiary }}
                >
                  <Mail size={17} strokeWidth={1.9} />
                </span>
                <SpecText
                  id={`${artboardId}-email-value`}
                  name={hasError ? 'Invalid Email Input' : 'Entered Email Address'}
                  variant="bodyMessage"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  {hasError ? 'maya.lin@invalid' : 'maya.lin@threadly.app'}
                </SpecText>
              </div>

              {hasError && (
                <div
                  {...inspectAttrs({
                    id: `${artboardId}-error-row`,
                    name: 'Inline Validation Error',
                    role: 'row',
                    sizeHint: 'fillMaxWidth × 18 dp',
                  })}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}
                >
                  <AlertCircle size={13} strokeWidth={2.2} color={p.statusDanger} />
                  <SpecText
                    id={`${artboardId}-error-text`}
                    name="Error Helper Message"
                    variant="caption"
                    color={p.statusDanger}
                    colorToken={p.statusDangerToken}
                    style={{ fontSize: 12, fontWeight: 500 }}
                  >
                    Enter a valid email address to receive an OTP code.
                  </SpecText>
                </div>
              )}
            </div>

            {/* Passwordless Info Pill */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-otp-note`,
                name: 'Passwordless OTP Info Card',
                role: 'surface',
                bgToken: p.threadAccentBgToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: p.threadAccentBg,
                display: 'flex',
                alignItems: 'center',
                gap: 9,
              }}
            >
              <ShieldCheck size={16} strokeWidth={2} color={p.brandPrimary} />
              <SpecText
                id={`${artboardId}-otp-note-txt`}
                name="Passwordless Hint Text"
                variant="caption"
                color={p.threadAccentText}
                colorToken={p.threadAccentTextToken}
                style={{ fontWeight: 500, lineHeight: '16px' }}
              >
                No password required. Tapping Sign In sends a 6-digit OTP to your email.
              </SpecText>
            </div>

            {/* Sign In -> Send OTP CTA */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-submit-btn`,
                name: 'Sign In (Send OTP) CTA',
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
              <span>Sign In with Email OTP</span>
              <ArrowRight size={17} strokeWidth={2.2} color="#FFFFFF" />
            </div>
          </div>

          {/* OR Divider */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-divider-row`,
              name: 'Auth Method Divider',
              role: 'row',
              sizeHint: 'fillMaxWidth × 36 dp',
            })}
            style={{
              height: 36,
              marginTop: 12,
              marginBottom: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              {...inspectAttrs({
                id: `${artboardId}-divider-left`,
                name: 'Divider Line Left',
                role: 'divider',
                bgToken: p.borderHairlineToken,
                sizeHint: 'flex 1 × 1 dp',
              })}
              style={{ flex: 1, height: 1, backgroundColor: p.borderHairline }}
            />
            <SpecText
              id={`${artboardId}-divider-text`}
              name="Divider Label"
              variant="caption"
              color={p.textTertiary}
              colorToken={p.textTertiaryToken}
            >
              or continue with
            </SpecText>
            <div
              {...inspectAttrs({
                id: `${artboardId}-divider-right`,
                name: 'Divider Line Right',
                role: 'divider',
                bgToken: p.borderHairlineToken,
                sizeHint: 'flex 1 × 1 dp',
              })}
              style={{ flex: 1, height: 1, backgroundColor: p.borderHairline }}
            />
          </div>

          {/* Third-Party Social Login Buttons */}
          <div
            {...inspectAttrs({
              id: `${artboardId}-social-group`,
              name: 'Social Sign-In Buttons',
              role: 'column',
              sizeHint: 'fillMaxWidth × wrapContent',
            })}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {/* Google Button */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-google-btn`,
                name: 'Continue with Google Button',
                role: 'button',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                elevationDp: isDark ? '0' : '1',
                sizeHint: 'fillMaxWidth × 48 dp',
              })}
              style={{
                height: 48,
                borderRadius: 14,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${isDark ? 'rgba(248, 250, 252, 0.14)' : 'rgba(15, 23, 42, 0.12)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: isDark ? 'none' : '0 1px 3px rgba(15, 23, 42, 0.05)',
              }}
            >
              <span
                {...inspectAttrs({
                  id: `${artboardId}-google-icon`,
                  name: 'Google Vector Logo',
                  role: 'icon',
                })}
                data-icon-name="GoogleLogoIcon"
                style={{ display: 'inline-flex' }}
              >
                <GoogleLogoIcon size={18} />
              </span>
              <SpecText
                id={`${artboardId}-google-label`}
                name="Google Button Label"
                variant="titleMedium"
                color={p.textPrimary}
                colorToken={p.textPrimaryToken}
                style={{ fontSize: 14.5 }}
              >
                Continue with Google
              </SpecText>
            </div>

            {/* Facebook Button */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-facebook-btn`,
                name: 'Continue with Facebook Button',
                role: 'button',
                bgToken: 'Brand / Facebook Blue',
                colorToken: 'Text / On Brand',
                sizeHint: 'fillMaxWidth × 48 dp',
              })}
              style={{
                height: 48,
                borderRadius: 14,
                backgroundColor: FACEBOOK_BLUE,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <span
                {...inspectAttrs({
                  id: `${artboardId}-facebook-icon`,
                  name: 'Facebook Vector Logo',
                  role: 'icon',
                  colorToken: 'Text / On Brand',
                })}
                data-icon-name="FacebookLogoIcon"
                style={{ display: 'inline-flex', color: '#FFFFFF' }}
              >
                <FacebookLogoIcon size={18} color="#FFFFFF" />
              </span>
              <SpecText
                id={`${artboardId}-facebook-label`}
                name="Facebook Button Label"
                variant="titleMedium"
                color="#FFFFFF"
                colorToken="Text / On Brand"
                style={{ fontSize: 14.5 }}
              >
                Continue with Facebook
              </SpecText>
            </div>
          </div>
        </div>

        {/* Bottom Switch to Registration */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-footer`,
            name: 'Register Switch Footer',
            role: 'row',
            sizeHint: 'fillMaxWidth × 24 dp',
          })}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            paddingTop: 8,
          }}
        >
          <SpecText
            id={`${artboardId}-footer-prompt`}
            name="New User Prompt"
            variant="bodyPreview"
            color={p.textSecondary}
            colorToken={p.textSecondaryToken}
          >
            New to Threadly?
          </SpecText>
          <SpecText
            id={`${artboardId}-footer-link`}
            name="Create Account Link"
            variant="labelMedium"
            color={p.brandPrimary}
            colorToken={p.brandPrimaryToken}
            style={{ fontSize: 13.5 }}
          >
            Create account
          </SpecText>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

function LoginOtpBase({
  artboardId,
  title,
  palette: p,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
}) {
  const digits = ['4', '9', '1', '7', '', '']

  return (
    <PhoneScreen artboardId={artboardId} title={title} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />

      <div style={{ height: 50, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={18} color={p.textPrimary} />
        </div>
        <SpecText id={`${artboardId}-hdr`} name="OTP Header" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Email Sign-In OTP
        </SpecText>
      </div>

      <div style={{ flex: 1, padding: '18px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
            <MailCheck size={30} color={p.brandPrimary} />
          </div>

          <SpecText id={`${artboardId}-t`} name="OTP Headline" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ textAlign: 'center' }}>
            Enter sign-in code
          </SpecText>
          <SpecText id={`${artboardId}-s`} name="OTP Subtitle" variant="bodyPreview" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ textAlign: 'center', marginTop: 6 }}>
            We sent a 6-digit login code to
          </SpecText>
          <SpecText id={`${artboardId}-mail`} name="Target Email" variant="titleMedium" color={p.brandPrimary} colorToken={p.brandPrimaryToken} style={{ marginTop: 4 }}>
            maya.lin@threadly.app
          </SpecText>

          {/* 6-Digit OTP Boxes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, width: '100%', marginTop: 26, marginBottom: 18 }}>
            {digits.map((val, idx) => {
              const filled = val !== ''
              const focused = idx === 4
              return (
                <div
                  key={idx}
                  {...inspectAttrs({
                    id: `${artboardId}-box-${idx}`,
                    name: `OTP Digit ${idx + 1}`,
                    role: 'input',
                    bgToken: filled ? p.surfaceElevatedToken : p.surfaceSecondaryToken,
                    borderToken: focused || filled ? p.brandPrimaryToken : p.borderHairlineToken,
                    sizeHint: '48 × 54 dp',
                  })}
                  style={{
                    height: 54,
                    borderRadius: 13,
                    backgroundColor: filled ? p.surfaceElevated : p.surfaceSecondary,
                    border: focused ? `2px solid ${p.brandPrimary}` : filled ? `1.5px solid ${p.brandPrimary}` : `1px solid ${p.borderHairline}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 21,
                    fontWeight: 700,
                    color: p.textPrimary,
                  }}
                >
                  {val}
                </div>
              )
            })}
          </div>

          <SpecText id={`${artboardId}-resend`} name="Resend Code Timer" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Resend code in 00:34 · Change email
          </SpecText>
        </div>

        <div
          {...inspectAttrs({
            id: `${artboardId}-verify-btn`,
            name: 'Verify & Sign In Button',
            role: 'button',
            bgToken: p.brandPrimaryToken,
            sizeHint: 'fillMaxWidth × 50 dp',
          })}
          style={{
            height: 50,
            borderRadius: 14,
            backgroundColor: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
          }}
        >
          <SpecText id={`${artboardId}-verify-txt`} name="Verify & Sign In Text" variant="titleMedium" color="#FFFFFF">
            Verify & Sign In
          </SpecText>
          <ArrowRight size={17} color="#FFFFFF" />
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function LoginDefaultScreen() {
  return (
    <LoginBase
      artboardId="login-default"
      title="Login / Email OTP (Light)"
      palette={LIGHT_PALETTE}
      hasError={false}
    />
  )
}

export function LoginErrorScreen() {
  return (
    <LoginBase
      artboardId="login-error"
      title="Login / Email Validation Error"
      palette={LIGHT_PALETTE}
      hasError={true}
    />
  )
}

export function LoginDarkScreen() {
  return (
    <LoginBase
      artboardId="login-dark"
      title="Login / Email OTP (Dark)"
      palette={DARK_PALETTE}
      hasError={false}
    />
  )
}

export function LoginOtpScreen() {
  return (
    <LoginOtpBase
      artboardId="login-otp-light"
      title="Login / Verify Email OTP (Light)"
      palette={LIGHT_PALETTE}
    />
  )
}

export function LoginOtpDarkScreen() {
  return (
    <LoginOtpBase
      artboardId="login-otp-dark"
      title="Login / Verify Email OTP (Dark)"
      palette={DARK_PALETTE}
    />
  )
}
