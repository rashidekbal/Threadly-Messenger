import React, { useState } from 'react'
import {
  ArrowLeft,
  Copy,
  Check,
  MousePointerClick,
  Layers,
  Type,
  Palette,
  Maximize2,
  Sparkles,
  Code2,
} from 'lucide-react'
import { useInspector } from './InspectorContext'
import type { ExtractedSpec, ParsedColor } from './types'

function CopyChip({
  label,
  value,
  mono = true,
}: {
  label?: string
  value: string
  mono?: boolean
}) {
  const { copyValue } = useInspector()
  return (
    <button
      type="button"
      onClick={() => copyValue(value, label)}
      title={`Copy ${value}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'var(--studio-panel-elevated)',
        border: '1px solid var(--studio-border)',
        color: '#F4F4F5',
        borderRadius: 5,
        padding: '3px 7px',
        fontSize: 11.5,
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-ui)',
        cursor: 'pointer',
      }}
    >
      <span>{value}</span>
      <Copy size={10} color="#71717A" />
    </button>
  )
}

function SectionCard({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div
      style={{
        borderBottom: '1px solid var(--studio-border)',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ display: 'inline-flex', color: '#A1A1AA' }}>{icon}</span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 0.6,
            textTransform: 'uppercase',
            color: 'var(--studio-text-muted)',
          }}
        >
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}

function StatCell({
  label,
  value,
  copyable = true,
}: {
  label: string
  value: string
  copyable?: boolean
}) {
  const { copyValue } = useInspector()
  return (
    <div
      onClick={() => copyable && copyValue(value, label)}
      title={copyable ? `Click to copy ${value}` : undefined}
      style={{
        backgroundColor: 'var(--studio-panel-elevated)',
        border: '1px solid var(--studio-border)',
        borderRadius: 6,
        padding: '6px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        cursor: copyable ? 'pointer' : 'default',
      }}
    >
      <span style={{ fontSize: 10, color: 'var(--studio-text-dim)', fontWeight: 500 }}>
        {label}
      </span>
      <span
        style={{
          fontSize: 12,
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          color: '#F4F4F5',
        }}
      >
        {value}
      </span>
    </div>
  )
}

function ColorBlock({
  title,
  color,
  layerOpacityPercent,
}: {
  title: string
  color: ParsedColor
  layerOpacityPercent?: number
}) {
  const { copyValue } = useInspector()
  return (
    <div
      style={{
        backgroundColor: 'var(--studio-panel-elevated)',
        border: '1px solid var(--studio-border)',
        borderRadius: 8,
        padding: 9,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <div
            onClick={() => copyValue(color.hex, title)}
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              backgroundColor: color.isTransparent ? 'transparent' : color.rgba,
              backgroundImage: color.isTransparent
                ? 'linear-gradient(45deg, #3f3f46 25%, transparent 25%), linear-gradient(-45deg, #3f3f46 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #3f3f46 75%), linear-gradient(-45deg, transparent 75%, #3f3f46 75%)'
                : undefined,
              backgroundSize: '8px 8px',
              backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
              border: '1px solid rgba(255,255,255,0.2)',
              flexShrink: 0,
              cursor: 'pointer',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#F4F4F5' }}>{title}</span>
            {color.tokenName && (
              <span
                style={{
                  fontSize: 10.5,
                  color: '#A5B4FC',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {color.tokenName}
              </span>
            )}
          </div>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: '#D4D4D8',
            backgroundColor: 'rgba(255,255,255,0.06)',
            padding: '2px 6px',
            borderRadius: 4,
          }}
        >
          {color.alphaPercent}% alpha
        </span>
      </div>

      {!color.isTransparent && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <CopyChip label="HEX" value={color.hex} />
          <CopyChip label="ARGB" value={color.argb} />
          {layerOpacityPercent !== undefined && layerOpacityPercent < 100 && (
            <CopyChip label="Layer Opacity" value={`${layerOpacityPercent}% opacity`} />
          )}
        </div>
      )}
      {color.isTransparent && (
        <span style={{ fontSize: 11, color: 'var(--studio-text-dim)' }}>
          Transparent (0% alpha) — inherits surface below
        </span>
      )}
    </div>
  )
}

function buildReplicationSnippet(spec: ExtractedSpec): string {
  const lines: string[] = [
    `// ${spec.artboardTitle} -> ${spec.name}`,
    `// Size: ${spec.widthDp}dp × ${spec.heightDp}dp @ (${spec.xDp}dp, ${spec.yDp}dp)`,
  ]
  if (
    spec.padding.top ||
    spec.padding.right ||
    spec.padding.bottom ||
    spec.padding.left
  ) {
    lines.push(
      `padding = PaddingValues(start = ${spec.padding.left}.dp, top = ${spec.padding.top}.dp, end = ${spec.padding.right}.dp, bottom = ${spec.padding.bottom}.dp)`,
    )
  }
  if (!spec.background.isTransparent) {
    lines.push(
      `background = Color(${spec.background.argb}) // ${spec.background.hex}, ${spec.background.alphaPercent}%`,
    )
  }
  if (spec.radius.tl || spec.radius.tr || spec.radius.br || spec.radius.bl) {
    lines.push(
      spec.radius.uniform
        ? `shape = RoundedCornerShape(${spec.radius.tl}.dp)`
        : `shape = RoundedCornerShape(topStart = ${spec.radius.tl}.dp, topEnd = ${spec.radius.tr}.dp, bottomEnd = ${spec.radius.br}.dp, bottomStart = ${spec.radius.bl}.dp)`,
    )
  }
  if (spec.border.widthDp > 0 && spec.border.color) {
    lines.push(
      `border = BorderStroke(${spec.border.widthDp}.dp, Color(${spec.border.color.argb}))`,
    )
  }
  if (spec.elementOpacityPercent < 100) {
    lines.push(`alpha = ${spec.elementOpacity}f // ${spec.elementOpacityPercent}%`)
  }
  if (spec.typography) {
    const t = spec.typography
    lines.push(
      `fontFamily = "${t.fontFamily}", fontSize = ${t.fontSizeSp}.sp, fontWeight = FontWeight(${t.fontWeight}), fontStyle = FontStyle.${t.fontStyle === 'italic' ? 'Italic' : 'Normal'}`,
    )
    lines.push(
      `lineHeight = ${t.lineHeightSp}.sp, letterSpacing = ${t.letterSpacingSp}.sp`,
    )
    if (spec.textColor) {
      lines.push(
        `color = Color(${spec.textColor.argb}) // ${spec.textColor.hex}, ${spec.textColor.alphaPercent}%`,
      )
    }
  }
  if (spec.iconSpec && spec.textColor) {
    lines.push(
      `icon = "${spec.iconSpec.iconName}", size = ${spec.iconSpec.sizeDp}.dp, stroke = ${spec.iconSpec.strokeWidthDp}.dp, tint = Color(${spec.textColor.argb})`,
    )
  }
  return lines.join('\n')
}

function toXmlColor(c: ParsedColor): string {
  // Convert 0xAARRGGBB -> #AARRGGBB (or #RRGGBB if 100% opaque)
  const raw = c.argb.replace(/^0x/i, '')
  return raw.startsWith('FF') ? `#${raw.slice(2)}` : `#${raw}`
}

function buildXmlSnippet(spec: ExtractedSpec): string {
  const tag = spec.typography
    ? 'TextView'
    : spec.iconSpec
      ? 'ImageView'
      : spec.radius.tl >= 12 && !spec.background.isTransparent
        ? 'com.google.android.material.card.MaterialCardView'
        : 'LinearLayout'

  const attrs: string[] = [
    `<!-- ${spec.name} (${spec.widthDp} × ${spec.heightDp} dp) -->`,
    `<${tag}`,
    `    android:layout_width="${spec.sizeHint?.includes('fillMaxWidth') ? 'match_parent' : `${spec.widthDp}dp`}"`,
    `    android:layout_height="${spec.sizeHint?.includes('wrapContent') ? 'wrap_content' : `${spec.heightDp}dp`}"`,
  ]

  if (
    spec.padding.top ||
    spec.padding.right ||
    spec.padding.bottom ||
    spec.padding.left
  ) {
    attrs.push(
      `    android:paddingStart="${spec.padding.left}dp"`,
      `    android:paddingTop="${spec.padding.top}dp"`,
      `    android:paddingEnd="${spec.padding.right}dp"`,
      `    android:paddingBottom="${spec.padding.bottom}dp"`,
    )
  }

  if (!spec.background.isTransparent) {
    if (tag.includes('MaterialCardView')) {
      attrs.push(`    app:cardBackgroundColor="${toXmlColor(spec.background)}"`)
    } else {
      attrs.push(`    android:background="${toXmlColor(spec.background)}"`)
    }
  }

  if (spec.radius.tl || spec.radius.tr || spec.radius.br || spec.radius.bl) {
    if (tag.includes('MaterialCardView')) {
      attrs.push(`    app:cardCornerRadius="${spec.radius.tl}dp"`)
    } else {
      attrs.push(`    <!-- shape corners: ${spec.radius.summary} -->`)
    }
  }

  if (spec.border.widthDp > 0 && spec.border.color) {
    attrs.push(
      `    app:strokeWidth="${spec.border.widthDp}dp"`,
      `    app:strokeColor="${toXmlColor(spec.border.color)}"`,
    )
  }

  if (spec.elementOpacityPercent < 100) {
    attrs.push(`    android:alpha="${spec.elementOpacity}"`)
  }

  if (spec.typography) {
    const t = spec.typography
    const style =
      t.fontStyle === 'italic'
        ? parseInt(t.fontWeight, 10) >= 600
          ? 'bold|italic'
          : 'italic'
        : parseInt(t.fontWeight, 10) >= 600
          ? 'bold'
          : 'normal'
    attrs.push(
      `    android:textSize="${t.fontSizeSp}sp"`,
      `    android:textStyle="${style}"`,
      `    android:fontFamily="${t.fontFamily}"`,
      `    app:lineHeight="${t.lineHeightSp}sp"`,
    )
    if (spec.textColor) {
      attrs.push(`    android:textColor="${toXmlColor(spec.textColor)}"`)
    }
  }

  if (spec.iconSpec && spec.textColor) {
    attrs.push(
      `    app:tint="${toXmlColor(spec.textColor)}"`,
      `    tools:src="@drawable/ic_${spec.iconSpec.iconName.toLowerCase()}"`,
    )
  }

  attrs.push('/>')
  return attrs.join('\n')
}

export function InspectorPanel() {
  const {
    selectedSpec,
    selectById,
    copyValue,
    copiedToast,
    focusedArtboardId,
    closeDedicatedScreen,
  } = useInspector()
  const [snippetMode, setSnippetMode] = useState<'xml' | 'compose'>('xml')

  const dedicatedBar = focusedArtboardId ? (
    <div
      style={{
        padding: '10px 14px',
        borderBottom: '1px solid var(--studio-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        flexShrink: 0,
      }}
    >
      <button
        type="button"
        onClick={closeDedicatedScreen}
        title="Return to All Canvas (Esc)"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          height: 26,
          padding: '0 9px',
          borderRadius: 6,
          border: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-panel-elevated)',
          color: '#E4E4E7',
          fontSize: 11.5,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <ArrowLeft size={12} />
        All Canvas
      </button>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--studio-text-dim)',
        }}
      >
        Esc to exit
      </span>
    </div>
  ) : null

  if (!selectedSpec) {
    return (
      <aside
        style={{
          width: 320,
          height: '100%',
          backgroundColor: 'var(--studio-panel)',
          borderLeft: '1px solid var(--studio-border)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
        }}
      >
        {dedicatedBar}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 28,
            textAlign: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: 'var(--studio-accent-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0D99FF',
            }}
          >
            <MousePointerClick size={20} />
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#F4F4F5' }}>
            Tap any element to inspect
          </div>
          <div style={{ fontSize: 12, lineHeight: '18px', color: 'var(--studio-text-muted)' }}>
            Click any text, bubble, background surface, button, or icon on a phone screen to view
            exact <strong>dp</strong>, <strong>sp</strong>, color hex/ARGB, opacity, and font styles
            for 1:1 mobile replication.
          </div>
        </div>
      </aside>
    )
  }

  const s = selectedSpec
  const snippet = snippetMode === 'xml' ? buildXmlSnippet(s) : buildReplicationSnippet(s)

  return (
    <aside
      style={{
        width: 320,
        height: '100%',
        backgroundColor: 'var(--studio-panel)',
        borderLeft: '1px solid var(--studio-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        position: 'relative',
      }}
    >
      {dedicatedBar}
      {/* Copy Toast */}
      {copiedToast && (
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50,
            backgroundColor: '#10B981',
            color: '#06281E',
            fontWeight: 700,
            fontSize: 11.5,
            padding: '5px 11px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            whiteSpace: 'nowrap',
          }}
        >
          <Check size={12} strokeWidth={3} />
          {copiedToast}
        </div>
      )}

      {/* Element Header & Breadcrumbs */}
      <div
        style={{
          padding: '12px 14px',
          borderBottom: '1px solid var(--studio-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: '#FFFFFF',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {s.name}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              padding: '2px 7px',
              borderRadius: 5,
              backgroundColor: 'var(--studio-accent-soft)',
              color: '#60A5FA',
              flexShrink: 0,
            }}
          >
            {s.role}
          </span>
        </div>

        <div style={{ fontSize: 11, color: 'var(--studio-text-dim)' }}>{s.artboardTitle}</div>

        {/* Clickable Ancestor Stack to jump to parent background/surface */}
        {s.breadcrumbs.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
            <Layers size={11} color="#71717A" style={{ marginRight: 2 }} />
            {s.breadcrumbs.map((b, i) => {
              const isLast = i === s.breadcrumbs.length - 1
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectById(s.artboardId, b.id)}
                  style={{
                    border: 'none',
                    padding: '2px 6px',
                    borderRadius: 4,
                    fontSize: 10.5,
                    cursor: 'pointer',
                    backgroundColor: isLast ? 'rgba(13, 153, 255, 0.2)' : 'rgba(255,255,255,0.06)',
                    color: isLast ? '#93C5FD' : '#A1A1AA',
                    fontWeight: isLast ? 600 : 400,
                  }}
                >
                  {b.name.replace(/^.*\//, '').trim()}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Scrollable Inspector Details */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 1. Geometry & Spacing in dp */}
        <SectionCard title="Layout & Spacing (dp)" icon={<Maximize2 size={13} />}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
            <StatCell label="Width" value={`${s.widthDp} dp`} />
            <StatCell label="Height" value={`${s.heightDp} dp`} />
            <StatCell label="X (from left)" value={`${s.xDp} dp`} />
            <StatCell label="Y (from top)" value={`${s.yDp} dp`} />
          </div>

          {s.sizeHint && (
            <div style={{ fontSize: 11, color: '#A1A1AA', display: 'flex', justifyContent: 'space-between' }}>
              <span>Constraint Hint</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#E4E4F7' }}>{s.sizeHint}</span>
            </div>
          )}

          {/* Padding & Radius */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
            <StatCell
              label="Padding (T/R/B/L)"
              value={`${s.padding.top} / ${s.padding.right} / ${s.padding.bottom} / ${s.padding.left} dp`}
            />
            <StatCell label="Corner Radius" value={s.radius.summary} />
          </div>

          {(s.gapDp > 0 || s.border.widthDp > 0) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              {s.gapDp > 0 && <StatCell label="Flex Gap" value={`${s.gapDp} dp`} />}
              {s.border.widthDp > 0 && (
                <StatCell
                  label="Border Width"
                  value={`${s.border.widthDp} dp ${s.border.color?.hex ?? ''}`}
                />
              )}
            </div>
          )}
        </SectionCard>

        {/* 2. Colors, Background & Opacity */}
        <SectionCard title="Colors, Background & Opacity" icon={<Palette size={13} />}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
            <StatCell label="Layer Opacity" value={`${s.elementOpacityPercent}%`} />
            <StatCell
              label="Effective Alpha"
              value={`${s.effectiveOpacityPercent}%`}
            />
          </div>

          <ColorBlock
            title="Element Background"
            color={s.background}
            layerOpacityPercent={s.elementOpacityPercent}
          />

          {s.border.widthDp > 0 && s.border.color && (
            <ColorBlock title={`Border (${s.border.widthDp} dp)`} color={s.border.color} />
          )}

          {s.background.isTransparent && s.parentBackground && (
            <ColorBlock title="Surface Behind Element" color={s.parentBackground} />
          )}

          {s.shadow && (
            <div
              style={{
                backgroundColor: 'var(--studio-panel-elevated)',
                border: '1px solid var(--studio-border)',
                borderRadius: 6,
                padding: '7px 8px',
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
              }}
            >
              <span style={{ fontSize: 10, color: 'var(--studio-text-dim)' }}>
                Shadow / Elevation {s.shadow.elevationHintDp ? `(${s.shadow.elevationHintDp} dp)` : ''}
              </span>
              <span style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: '#D4D4D8' }}>
                {s.shadow.raw}
              </span>
            </div>
          )}
        </SectionCard>

        {/* 3. Typography (sp) & Text Color */}
        {s.typography && (
          <SectionCard title="Typography (sp) & Text Color" icon={<Type size={13} />}>
            {s.textColor && (
              <ColorBlock
                title="Text Color"
                color={s.textColor}
                layerOpacityPercent={s.elementOpacityPercent}
              />
            )}

            {s.contrastRatio !== undefined && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--studio-panel-elevated)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: 6,
                  padding: '6px 9px',
                  fontSize: 11.5,
                }}
              >
                <span style={{ color: 'var(--studio-text-muted)' }}>Contrast vs Surface</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: s.contrastRatio >= 4.5 ? '#34D399' : '#FBBF24',
                  }}
                >
                  {s.contrastRatio}:1 {s.contrastRatio >= 7 ? 'AAA' : s.contrastRatio >= 4.5 ? 'AA' : 'Large'}
                </span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              <StatCell label="Font Family" value={s.typography.fontFamily} />
              <StatCell label="Font Size" value={`${s.typography.fontSizeSp} sp`} />
              <StatCell label="Font Weight" value={s.typography.fontWeightLabel} />
              <StatCell label="Font Style" value={s.typography.fontStyle} />
              <StatCell
                label="Line Height"
                value={`${s.typography.lineHeightSp} sp (${s.typography.lineHeightRatio}x)`}
              />
              <StatCell label="Letter Spacing" value={`${s.typography.letterSpacingSp} sp`} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              <StatCell label="Text Align" value={s.typography.textAlign} />
              <StatCell
                label="Type Token"
                value={s.typography.tokenName ?? 'Custom'}
              />
            </div>
          </SectionCard>
        )}

        {/* 4. Vector Icon Spec */}
        {s.iconSpec && (
          <SectionCard title="Vector Icon Spec" icon={<Sparkles size={13} />}>
            {s.textColor && (
              <ColorBlock
                title="Icon Tint Color"
                color={s.textColor}
                layerOpacityPercent={s.elementOpacityPercent}
              />
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              <StatCell label="Vector Name" value={s.iconSpec.iconName} />
              <StatCell label="Icon Size" value={`${s.iconSpec.sizeDp} dp`} />
              <StatCell label="Stroke Width" value={`${s.iconSpec.strokeWidthDp} dp`} />
              <StatCell label="Layer Opacity" value={`${s.elementOpacityPercent}%`} />
            </div>
          </SectionCard>
        )}

        {/* 5. 1:1 Mobile Replication Snippet */}
        <SectionCard title="1:1 Mobile Spec Snippet" icon={<Code2 size={13} />}>
          <div style={{ display: 'flex', gap: 6 }}>
            {(
              [
                { key: 'xml', label: 'Android XML' },
                { key: 'compose', label: 'Compose' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSnippetMode(opt.key)}
                style={{
                  flex: 1,
                  height: 26,
                  borderRadius: 6,
                  border: '1px solid var(--studio-border)',
                  backgroundColor:
                    snippetMode === opt.key
                      ? 'var(--studio-accent-soft)'
                      : 'var(--studio-panel-elevated)',
                  color: snippetMode === opt.key ? '#60A5FA' : 'var(--studio-text-muted)',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <pre
              style={{
                margin: 0,
                padding: '10px 10px 34px',
                backgroundColor: '#111114',
                border: '1px solid var(--studio-border)',
                borderRadius: 8,
                fontFamily: 'var(--font-mono)',
                fontSize: 10.5,
                lineHeight: '16px',
                color: '#D4D4D8',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {snippet}
            </pre>
            <button
              type="button"
              onClick={() => copyValue(snippet, snippetMode === 'xml' ? 'XML' : 'Compose')}
              style={{
                position: 'absolute',
                right: 8,
                bottom: 8,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                backgroundColor: 'var(--studio-accent)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 5,
                padding: '4px 9px',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Copy size={11} />
              Copy {snippetMode === 'xml' ? 'XML' : 'Compose'}
            </button>
          </div>
        </SectionCard>
      </div>
    </aside>
  )
}
