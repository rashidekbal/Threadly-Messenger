import React from 'react'
import { CircleDot, MessageCircle, Phone, Users, Wifi } from 'lucide-react'
import type { NodeRole } from '../../inspector/types'
import { TYPE_SCALE, type ThreadlyPalette } from '../tokens'
import { BatteryIcon, SignalBarsIcon } from './ThreadlyIcons'

export interface InspectProps {
  id: string
  name: string
  role?: NodeRole
  bgToken?: string
  colorToken?: string
  typeToken?: string
  borderToken?: string
  sizeHint?: string
  elevationDp?: string
  notes?: string
}

export function inspectAttrs(p: InspectProps) {
  return {
    'data-inspect-id': p.id,
    'data-inspect-name': p.name,
    'data-inspect-role': p.role ?? 'container',
    ...(p.bgToken ? { 'data-bg-token': p.bgToken } : {}),
    ...(p.colorToken ? { 'data-color-token': p.colorToken } : {}),
    ...(p.typeToken ? { 'data-type-token': p.typeToken } : {}),
    ...(p.borderToken ? { 'data-border-token': p.borderToken } : {}),
    ...(p.sizeHint ? { 'data-size-hint': p.sizeHint } : {}),
    ...(p.elevationDp ? { 'data-elevation-dp': p.elevationDp } : {}),
    ...(p.notes ? { 'data-inspect-notes': p.notes } : {}),
  }
}

export function PhoneScreen({
  artboardId,
  title,
  palette,
  children,
}: {
  artboardId: string
  title: string
  palette: ThreadlyPalette
  children: React.ReactNode
}) {
  return (
    <div
      data-artboard-id={artboardId}
      data-artboard-title={title}
      {...inspectAttrs({
        id: `${artboardId}-root`,
        name: `${title} / Screen Background`,
        role: 'screen',
        bgToken: palette.bgCanvasToken,
        sizeHint: '390 × min 844 dp',
      })}
      style={{
        width: 390,
        minHeight: 844,
        height: 'auto',
        backgroundColor: palette.bgCanvas,
        color: palette.textPrimary,
        fontFamily: "'Inter', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 36,
        userSelect: 'none',
      }}
    >
      {children}
    </div>
  )
}

export function StatusBar({
  artboardId,
  palette,
  time = '9:41',
  translucent = false,
}: {
  artboardId: string
  palette: ThreadlyPalette
  time?: string
  translucent?: boolean
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-status-bar`,
        name: 'System Status Bar',
        role: 'status-bar',
        bgToken: translucent ? 'Transparent' : palette.bgCanvasToken,
        sizeHint: 'fillMaxWidth × 44 dp',
      })}
      style={{
        height: 44,
        paddingLeft: 24,
        paddingRight: 20,
        paddingTop: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: translucent ? 'transparent' : palette.bgCanvas,
        flexShrink: 0,
      }}
    >
      <span
        {...inspectAttrs({
          id: `${artboardId}-status-time`,
          name: 'Status Bar Time',
          role: 'text',
          colorToken: palette.textPrimaryToken,
          typeToken: 'System / Status Time',
        })}
        style={{
          fontSize: 14,
          fontWeight: 600,
          lineHeight: '16px',
          letterSpacing: -0.2,
          color: palette.textPrimary,
        }}
      >
        {time}
      </span>

      <div
        {...inspectAttrs({
          id: `${artboardId}-status-icons`,
          name: 'Status Indicators',
          role: 'row',
          sizeHint: 'wrapContent × 16 dp',
        })}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: palette.textPrimary,
        }}
      >
        <SignalBarsIcon color={palette.textPrimary} />
        <span
          {...inspectAttrs({
            id: `${artboardId}-wifi-icon`,
            name: 'Wi-Fi Icon',
            role: 'icon',
            colorToken: palette.textPrimaryToken,
          })}
          data-icon-name="Wifi"
          data-icon-stroke="2"
          style={{ display: 'inline-flex', color: palette.textPrimary }}
        >
          <Wifi size={14} strokeWidth={2.2} />
        </span>
        <BatteryIcon color={palette.textPrimary} />
      </div>
    </div>
  )
}

export function GestureNavBar({
  artboardId,
  palette,
  bgColor,
  bgToken,
}: {
  artboardId: string
  palette: ThreadlyPalette
  bgColor?: string
  bgToken?: string
}) {
  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-gesture-bar-wrap`,
        name: 'System Gesture Area',
        role: 'container',
        bgToken: bgToken ?? palette.bgCanvasToken,
        sizeHint: 'fillMaxWidth × 22 dp',
      })}
      style={{
        height: 22,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgColor ?? palette.bgCanvas,
        flexShrink: 0,
      }}
    >
      <div
        {...inspectAttrs({
          id: `${artboardId}-gesture-pill`,
          name: 'Home Gesture Pill',
          role: 'divider',
          bgToken: palette.textPrimaryToken,
          sizeHint: '132 × 4 dp',
        })}
        style={{
          width: 132,
          height: 4,
          borderRadius: 999,
          backgroundColor: palette.textPrimary,
          opacity: 0.22,
        }}
      />
    </div>
  )
}

export function SpecText({
  id,
  name,
  variant = 'bodyPreview',
  color,
  colorToken,
  children,
  style,
  maxLines,
}: {
  id: string
  name: string
  variant?: keyof typeof TYPE_SCALE
  color: string
  colorToken?: string
  children: React.ReactNode
  style?: React.CSSProperties
  maxLines?: string
}) {
  const t = TYPE_SCALE[variant]
  return (
    <span
      {...inspectAttrs({
        id,
        name,
        role: 'text',
        colorToken,
        typeToken: t.token,
      })}
      data-max-lines={maxLines}
      style={{
        fontFamily: t.fontFamily,
        fontSize: t.fontSize,
        fontWeight: t.fontWeight,
        lineHeight: `${t.lineHeight}px`,
        letterSpacing: `${t.letterSpacing}px`,
        color,
        display: 'block',
        ...style,
      }}
    >
      {children}
    </span>
  )
}

export function AvatarCircle({
  id,
  name,
  initials,
  bgColor,
  bgToken,
  size = 46,
  online,
  palette,
}: {
  id: string
  name: string
  initials: string
  bgColor: string
  bgToken?: string
  size?: number
  online?: boolean
  palette: ThreadlyPalette
}) {
  return (
    <div
      {...inspectAttrs({
        id,
        name,
        role: 'avatar',
        bgToken: bgToken ?? 'Avatar / Tint',
        sizeHint: `${size} × ${size} dp`,
      })}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        backgroundColor: bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <span
        {...inspectAttrs({
          id: `${id}-initials`,
          name: `${name} Initials`,
          role: 'text',
          colorToken: 'Text / On Avatar',
          typeToken: 'Label / Avatar Initials',
        })}
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: Math.round(size * 0.34),
          fontWeight: 700,
          lineHeight: `${Math.round(size * 0.4)}px`,
          color: '#FFFFFF',
          letterSpacing: -0.2,
        }}
      >
        {initials}
      </span>
      {online && (
        <div
          {...inspectAttrs({
            id: `${id}-online-dot`,
            name: 'Online Presence Dot',
            role: 'badge',
            bgToken: palette.statusOnlineToken,
            borderToken: palette.bgCanvasToken,
            sizeHint: '12 × 12 dp',
          })}
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: palette.statusOnline,
            border: `2px solid ${palette.bgCanvas}`,
          }}
        />
      )}
    </div>
  )
}

export function BottomNavBar({
  artboardId,
  palette,
  activeTab = 'chats',
  unreadBadge = 4,
  missedCallsBadge = 2,
  hasNewStories = true,
}: {
  artboardId: string
  palette: ThreadlyPalette
  activeTab?: 'chats' | 'stories' | 'contacts' | 'calls'
  unreadBadge?: number
  missedCallsBadge?: number
  hasNewStories?: boolean
}) {
  const items: Array<{
    key: 'chats' | 'stories' | 'contacts' | 'calls'
    label: string
    icon: React.ComponentType<{ size?: number; strokeWidth?: number }>
  }> = [
    { key: 'chats', label: 'Chats', icon: MessageCircle },
    { key: 'stories', label: 'Stories', icon: CircleDot },
    { key: 'contacts', label: 'People', icon: Users },
    { key: 'calls', label: 'Calls', icon: Phone },
  ]

  return (
    <div
      {...inspectAttrs({
        id: `${artboardId}-bottom-nav`,
        name: 'Bottom Navigation Bar',
        role: 'nav',
        bgToken: palette.navBarBgToken,
        borderToken: palette.borderHairlineToken,
        sizeHint: 'fillMaxWidth × 64 dp',
      })}
      style={{
        height: 64,
        backgroundColor: palette.navBarBg,
        borderTop: `1px solid ${palette.borderHairline}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingLeft: 12,
        paddingRight: 12,
        flexShrink: 0,
      }}
    >
      {items.map((item) => {
        const active = item.key === activeTab
        const IconComp = item.icon
        const tint = active ? palette.brandPrimary : palette.textTertiary
        const tintToken = active ? palette.brandPrimaryToken : palette.textTertiaryToken

        return (
          <div
            key={item.key}
            {...inspectAttrs({
              id: `${artboardId}-nav-${item.key}`,
              name: `Nav Item / ${item.label}`,
              role: 'button',
              bgToken: active ? palette.brandSoftToken : 'Transparent',
              sizeHint: '72 × 48 dp',
            })}
            style={{
              width: 72,
              height: 48,
              borderRadius: 14,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              position: 'relative',
              backgroundColor: active ? palette.brandSoft : 'transparent',
            }}
          >
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <span
                {...inspectAttrs({
                  id: `${artboardId}-nav-${item.key}-icon`,
                  name: `${item.label} Icon`,
                  role: 'icon',
                  colorToken: tintToken,
                })}
                data-icon-name={item.icon.displayName ?? item.label}
                data-icon-stroke={active ? '2.2' : '1.8'}
                style={{ display: 'inline-flex', color: tint }}
              >
                <IconComp size={20} strokeWidth={active ? 2.2 : 1.8} />
              </span>
              {item.key === 'chats' && unreadBadge > 0 && (
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-nav-chats-badge`,
                    name: 'Unread Tab Badge',
                    role: 'badge',
                    bgToken: palette.brandPrimaryToken,
                    colorToken: palette.brandOnPrimaryToken,
                    typeToken: TYPE_SCALE.badge.token,
                    sizeHint: '16 × 16 dp',
                  })}
                  style={{
                    position: 'absolute',
                    top: -5,
                    right: -9,
                    minWidth: 16,
                    height: 16,
                    paddingLeft: 4,
                    paddingRight: 4,
                    borderRadius: 999,
                    backgroundColor: palette.brandPrimary,
                    color: palette.brandOnPrimary,
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: '16px',
                    textAlign: 'center',
                    border: `1.5px solid ${palette.bgCanvas}`,
                  }}
                >
                  {unreadBadge}
                </span>
              )}
              {item.key === 'stories' && hasNewStories && (
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-nav-stories-dot`,
                    name: 'New Stories Indicator Dot',
                    role: 'badge',
                    bgToken: palette.brandPrimaryToken,
                    sizeHint: '7 × 7 dp',
                  })}
                  style={{
                    position: 'absolute',
                    top: -2,
                    right: -4,
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    backgroundColor: palette.brandPrimary,
                    border: `1.5px solid ${palette.bgCanvas}`,
                  }}
                />
              )}
              {item.key === 'calls' && missedCallsBadge > 0 && (
                <span
                  {...inspectAttrs({
                    id: `${artboardId}-nav-calls-badge`,
                    name: 'Missed Calls Badge',
                    role: 'badge',
                    bgToken: palette.statusDangerToken,
                    colorToken: palette.brandOnPrimaryToken,
                    typeToken: TYPE_SCALE.badge.token,
                    sizeHint: '16 × 16 dp',
                  })}
                  style={{
                    position: 'absolute',
                    top: -5,
                    right: -9,
                    minWidth: 16,
                    height: 16,
                    paddingLeft: 4,
                    paddingRight: 4,
                    borderRadius: 999,
                    backgroundColor: palette.statusDanger,
                    color: '#FFFFFF',
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: '16px',
                    textAlign: 'center',
                    border: `1.5px solid ${palette.bgCanvas}`,
                  }}
                >
                  {missedCallsBadge}
                </span>
              )}
            </div>
            <span
              {...inspectAttrs({
                id: `${artboardId}-nav-${item.key}-label`,
                name: `${item.label} Label`,
                role: 'text',
                colorToken: tintToken,
                typeToken: 'Caption / Nav Label',
              })}
              style={{
                fontSize: 11,
                fontWeight: active ? 600 : 500,
                lineHeight: '13px',
                color: tint,
              }}
            >
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
