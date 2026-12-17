import { Code2 } from 'lucide-react'
import {
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { ThreadlyLogoMark } from '../components/ThreadlyIcons'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

function SplashBase({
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
      title={`Splash Screen (${isDark ? 'Dark' : 'Light'})`}
      palette={p}
    >
      <StatusBar artboardId={artboardId} palette={p} />

      <div
        {...inspectAttrs({
          id: `${artboardId}-stage`,
          name: 'Splash Canvas',
          role: 'container',
          bgToken: p.bgCanvasToken,
          sizeHint: 'fillMaxWidth × flex 1',
        })}
        style={{
          flex: 1,
          backgroundColor: p.bgCanvas,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 40,
          paddingBottom: 28,
          paddingLeft: 24,
          paddingRight: 24,
          position: 'relative',
        }}
      >
        <div style={{ height: 24 }} />

        {/* Centered App Logo & Wordmark */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-center-lockup`,
            name: 'Centered Splash Logo Lockup',
            role: 'column',
            sizeHint: 'wrapContent × wrapContent',
          })}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            {...inspectAttrs({
              id: `${artboardId}-logo-halo`,
              name: 'App Logo Container',
              role: 'surface',
              bgToken: p.brandSoftToken,
              sizeHint: '108 × 108 dp',
            })}
            style={{
              width: 108,
              height: 108,
              borderRadius: 32,
              backgroundColor: p.brandSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isDark
                ? '0 18px 42px rgba(79, 70, 229, 0.24)'
                : '0 16px 36px rgba(79, 70, 229, 0.16)',
            }}
          >
            <div
              {...inspectAttrs({
                id: `${artboardId}-logo-mark`,
                name: 'Threadly App Logo',
                role: 'icon',
                bgToken: p.brandPrimaryToken,
                sizeHint: '84 × 84 dp',
              })}
              data-icon-name="ThreadlyLogoMark"
              data-icon-stroke="1.9"
              style={{ display: 'inline-flex' }}
            >
              <ThreadlyLogoMark size={84} color={p.brandPrimary} />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-brand-name`,
                name: 'Splash App Title',
                role: 'text',
                colorToken: p.textPrimaryToken,
                typeToken: 'Display / Splash Wordmark',
              })}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 28,
                fontWeight: 800,
                lineHeight: '34px',
                letterSpacing: -0.6,
                color: p.textPrimary,
              }}
            >
              Threadly
            </span>
            <SpecText
              id={`${artboardId}-tagline`}
              name="Splash Tagline"
              variant="caption"
              color={p.textSecondary}
              colorToken={p.textSecondaryToken}
            >
              Encrypted Messaging
            </SpecText>
          </div>
        </div>

        {/* Bottom Studio Attribution */}
        <div
          {...inspectAttrs({
            id: `${artboardId}-powered-by-block`,
            name: 'Powered By Studio Attribution',
            role: 'column',
            sizeHint: 'wrapContent × wrapContent',
          })}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <span
            {...inspectAttrs({
              id: `${artboardId}-powered-lbl`,
              name: 'Powered By Label',
              role: 'text',
              colorToken: p.textTertiaryToken,
              typeToken: 'Caption / Overline',
            })}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10.5,
              fontWeight: 600,
              lineHeight: '14px',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: p.textTertiary,
            }}
          >
            Powered by
          </span>

          <div
            {...inspectAttrs({
              id: `${artboardId}-studio-row`,
              name: 'Red Coders Studio Badge',
              role: 'row',
              sizeHint: 'wrapContent × 22 dp',
            })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              {...inspectAttrs({
                id: `${artboardId}-studio-icon`,
                name: 'Red Coders Studio Vector Mark',
                role: 'icon',
                colorToken: 'Brand / Red Coders Crimson',
                sizeHint: '15 × 15 dp',
              })}
              data-icon-name="Code2"
              data-icon-stroke="2.3"
              style={{ display: 'inline-flex', color: '#EF4444' }}
            >
              <Code2 size={15} strokeWidth={2.3} />
            </span>
            <span
              {...inspectAttrs({
                id: `${artboardId}-studio-name`,
                name: 'Red Coders Studio Wordmark',
                role: 'text',
                colorToken: p.textPrimaryToken,
                typeToken: 'Title / Studio Branding',
              })}
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 14.5,
                fontWeight: 700,
                lineHeight: '20px',
                letterSpacing: -0.2,
                color: p.textPrimary,
              }}
            >
              Red Coders Studio
            </span>
          </div>
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function SplashLightScreen() {
  return <SplashBase artboardId="splash-light" palette={LIGHT_PALETTE} />
}

export function SplashDarkScreen() {
  return <SplashBase artboardId="splash-dark" palette={DARK_PALETTE} />
}
