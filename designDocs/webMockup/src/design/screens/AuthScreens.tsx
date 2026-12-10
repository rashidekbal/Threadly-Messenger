import { AlertCircle, Eye, EyeOff, Lock, Mail } from 'lucide-react'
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
                Sign in to continue your conversations and threads.
              </SpecText>
            </div>
          </div>

          {/* Social Login Buttons */}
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
              marginTop: 8,
              marginBottom: 8,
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
              or sign in with email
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

          {/* Email & Password Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Email Field */}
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
                  name: 'Email Input Field',
                  role: 'input',
                  bgToken: p.surfaceSecondaryToken,
                  borderToken: hasError ? p.borderHairlineToken : undefined,
                  sizeHint: 'fillMaxWidth × 48 dp',
                })}
                style={{
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: p.surfaceSecondary,
                  border: `1px solid ${p.borderHairline}`,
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
                    colorToken: p.textTertiaryToken,
                  })}
                  data-icon-name="Mail"
                  data-icon-stroke="1.9"
                  style={{ display: 'inline-flex', color: p.textTertiary }}
                >
                  <Mail size={17} strokeWidth={1.9} />
                </span>
                <SpecText
                  id={`${artboardId}-email-value`}
                  name={hasError ? 'Entered Email Text' : 'Email Placeholder'}
                  variant="bodyMessage"
                  color={hasError ? p.textPrimary : p.textTertiary}
                  colorToken={hasError ? p.textPrimaryToken : p.textTertiaryToken}
                >
                  {hasError ? 'maya.lin@threadly.app' : 'you@domain.com'}
                </SpecText>
              </div>
            </div>

            {/* Password Field */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <SpecText
                  id={`${artboardId}-password-label`}
                  name="Password Input Label"
                  variant="labelMedium"
                  color={p.textPrimary}
                  colorToken={p.textPrimaryToken}
                >
                  Password
                </SpecText>
                <SpecText
                  id={`${artboardId}-forgot-link`}
                  name="Forgot Password Link"
                  variant="labelMedium"
                  color={p.brandPrimary}
                  colorToken={p.brandPrimaryToken}
                  style={{ fontSize: 12.5 }}
                >
                  Forgot password?
                </SpecText>
              </div>

              <div
                {...inspectAttrs({
                  id: `${artboardId}-password-input`,
                  name: hasError ? 'Password Input (Error)' : 'Password Input Field',
                  role: 'input',
                  bgToken: hasError ? (isDark ? 'rgba(239, 68, 68, 0.08)' : '#FEF2F2') : p.surfaceSecondaryToken,
                  borderToken: hasError ? p.statusDangerToken : p.borderHairlineToken,
                  sizeHint: 'fillMaxWidth × 48 dp',
                })}
                style={{
                  height: 48,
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
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span
                    {...inspectAttrs({
                      id: `${artboardId}-lock-icon`,
                      name: 'Password Lock Icon',
                      role: 'icon',
                      colorToken: hasError ? p.statusDangerToken : p.textTertiaryToken,
                    })}
                    data-icon-name="Lock"
                    data-icon-stroke="1.9"
                    style={{
                      display: 'inline-flex',
                      color: hasError ? p.statusDanger : p.textTertiary,
                    }}
                  >
                    <Lock size={17} strokeWidth={1.9} />
                  </span>
                  <SpecText
                    id={`${artboardId}-password-value`}
                    name={hasError ? 'Visible Password Value' : 'Password Placeholder'}
                    variant="bodyMessage"
                    color={hasError ? p.textPrimary : p.textTertiary}
                    colorToken={hasError ? p.textPrimaryToken : p.textTertiaryToken}
                  >
                    {hasError ? 'threadly24' : 'Enter your password'}
                  </SpecText>
                </div>

                <span
                  {...inspectAttrs({
                    id: `${artboardId}-eye-icon`,
                    name: 'Toggle Password Visibility Icon',
                    role: 'icon',
                    colorToken: p.textSecondaryToken,
                  })}
                  data-icon-name={hasError ? 'Eye' : 'EyeOff'}
                  data-icon-stroke="1.9"
                  style={{ display: 'inline-flex', color: p.textSecondary }}
                >
                  {hasError ? (
                    <Eye size={17} strokeWidth={1.9} />
                  ) : (
                    <EyeOff size={17} strokeWidth={1.9} />
                  )}
                </span>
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
                    Incorrect password. 2 attempts remaining.
                  </SpecText>
                </div>
              )}
            </div>

            {/* Sign In CTA */}
            <div
              {...inspectAttrs({
                id: `${artboardId}-submit-btn`,
                name: 'Sign In Primary CTA',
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
                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
              }}
            >
              Sign In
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

export function LoginDefaultScreen() {
  return (
    <LoginBase
      artboardId="login-default"
      title="Login / Default"
      palette={LIGHT_PALETTE}
      hasError={false}
    />
  )
}

export function LoginErrorScreen() {
  return (
    <LoginBase
      artboardId="login-error"
      title="Login / Validation Error"
      palette={LIGHT_PALETTE}
      hasError={true}
    />
  )
}

export function LoginDarkScreen() {
  return (
    <LoginBase
      artboardId="login-dark"
      title="Login / Dark Mode"
      palette={DARK_PALETTE}
      hasError={false}
    />
  )
}
