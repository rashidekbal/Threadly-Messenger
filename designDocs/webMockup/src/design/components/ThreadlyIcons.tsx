export function ThreadlyLogoMark({
  size = 24,
  color = '#4F46E5',
  accent = '#FFFFFF',
}: {
  size?: number
  color?: string
  accent?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill={color} />
      <path
        d="M8.5 10.5C8.5 9.39543 9.39543 8.5 10.5 8.5H17.5C18.6046 8.5 19.5 9.39543 19.5 10.5V14.5C19.5 15.6046 18.6046 16.5 17.5 16.5H12.5L9.2 19.3C8.87 19.58 8.5 19.35 8.5 18.92V10.5Z"
        stroke={accent}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M12 12.5H16" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function DoubleCheckIcon({
  size = 14,
  color = 'currentColor',
}: {
  size?: number
  color?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 8.5L5.2 11.7L11 5.3"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 11.7L14 4.3"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SignalBarsIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true">
      <rect x="0.5" y="7" width="2.4" height="3.5" rx="0.7" fill={color} />
      <rect x="4.2" y="5" width="2.4" height="5.5" rx="0.7" fill={color} />
      <rect x="7.9" y="2.8" width="2.4" height="7.7" rx="0.7" fill={color} />
      <rect x="11.6" y="0.5" width="2.4" height="10" rx="0.7" fill={color} opacity="0.35" />
    </svg>
  )
}

export function BatteryIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="22" height="11" viewBox="0 0 22 11" fill="none" aria-hidden="true">
      <rect x="0.7" y="0.7" width="18.2" height="9.6" rx="2.4" stroke={color} strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="2.3" y="2.2" width="13.5" height="6.6" rx="1.2" fill={color} />
      <path d="M20 3.7V7.3C20.7 7 21.1 6.3 21.1 5.5C21.1 4.7 20.7 4 20 3.7Z" fill={color} fillOpacity="0.5" />
    </svg>
  )
}

export function EmptyInboxIllustration({
  primary = '#4F46E5',
  soft = 'rgba(79,70,229,0.12)',
  stroke = '#64748B',
}: {
  primary?: string
  soft?: string
  stroke?: string
}) {
  return (
    <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
      <circle cx="56" cy="56" r="48" fill={soft} />
      <rect x="24" y="32" width="46" height="32" rx="10" fill="#FFFFFF" stroke={primary} strokeWidth="2.2" />
      <path d="M34 45H60" stroke={primary} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M34 53H51" stroke={stroke} strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="44" y="52" width="44" height="30" rx="10" fill={primary} />
      <path d="M54 64H78" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M54 71H70" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function GoogleLogoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.805 12.227c0-.71-.064-1.392-.182-2.045H12v3.868h5.495a4.697 4.697 0 0 1-2.037 3.082v2.56h3.3c1.93-1.778 3.047-4.396 3.047-7.465Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.755 0 5.064-.914 6.752-2.473l-3.3-2.56c-.914.612-2.082.974-3.452.974-2.655 0-4.905-1.793-5.709-4.202H2.882v2.643A10.2 10.2 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.291 13.739A6.135 6.135 0 0 1 5.971 12c0-.603.114-1.188.32-1.739V7.618H2.882A10.2 10.2 0 0 0 1.8 12c0 1.646.394 3.204 1.082 4.382l3.409-2.643Z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.059c1.498 0 2.842.515 3.9 1.526l2.927-2.927C17.059 3.009 14.75 2 12 2 8.011 2 4.563 4.287 2.882 7.618l3.409 2.643C7.095 7.852 9.345 6.059 12 6.059Z"
        fill="#EA4335"
      />
    </svg>
  )
}

export function FacebookLogoIcon({
  size = 18,
  color = '#FFFFFF',
}: {
  size?: number
  color?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z"
        fill={color}
      />
    </svg>
  )
}

