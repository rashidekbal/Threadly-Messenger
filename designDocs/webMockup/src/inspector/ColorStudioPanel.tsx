import { useMemo, useState } from 'react'
import { Check, Copy, Palette, RotateCcw, Search, SwatchBook, X } from 'lucide-react'
import {
  PREDEFINED_PALETTES,
  type ColorGroup,
} from '../design/colorStudio'
import { useInspector } from './InspectorContext'

const GROUP_FILTERS: Array<'All' | ColorGroup> = ['All', 'Brand', 'Surface', 'Text', 'Status', 'Accent']

export function ColorStudioPanel({ onClose }: { onClose?: () => void } = {}) {
  const {
    extractedColors,
    colorOverrides,
    activePaletteId,
    applyPredefinedPalette,
    updateColorOverride,
    resetColors,
    setShowColorStudio,
    copyValue,
  } = useInspector()

  const [groupFilter, setGroupFilter] = useState<'All' | ColorGroup>('All')
  const [query, setQuery] = useState('')

  const filteredColors = useMemo(() => {
    const q = query.trim().toLowerCase()
    return extractedColors.filter((c) => {
      if (groupFilter !== 'All' && c.group !== groupFilter) return false
      if (!q) return true
      const current = (colorOverrides[c.hex] ?? c.hex).toLowerCase()
      return (
        c.hex.toLowerCase().includes(q) ||
        current.includes(q) ||
        c.tokenLabel.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
      )
    })
  }, [colorOverrides, extractedColors, groupFilter, query])

  const overrideCount = Object.keys(colorOverrides).length

  return (
    <aside
      style={{
        width: 312,
        height: '100%',
        backgroundColor: 'var(--studio-panel)',
        borderLeft: '1px solid var(--studio-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 44,
          padding: '0 12px',
          borderBottom: '1px solid var(--studio-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Palette size={15} color="#A78BFA" />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 12.5,
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            Color Palettes & Screen Colors
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {overrideCount > 0 && (
            <button
              type="button"
              onClick={resetColors}
              title="Reset all color changes back to Threadly Classic Indigo"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                height: 24,
                padding: '0 8px',
                borderRadius: 6,
                border: '1px solid rgba(248, 113, 113, 0.35)',
                backgroundColor: 'rgba(239, 68, 68, 0.14)',
                color: '#FCA5A5',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={11} />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => (onClose ? onClose() : setShowColorStudio(false))}
            title="Close Color Studio"
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              border: 'none',
              backgroundColor: 'transparent',
              color: '#A1A1AA',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Predefined Palettes Section (14 Palettes) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <SwatchBook size={13} color="#A1A1AA" />
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--studio-text-muted)' }}>
                Predefined Palettes ({PREDEFINED_PALETTES.length})
              </span>
            </div>
            <span style={{ fontSize: 10.5, color: 'var(--studio-text-dim)' }}>Live Preview</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
            {PREDEFINED_PALETTES.map((pal) => {
              const active = activePaletteId === pal.id
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => applyPredefinedPalette(pal.id)}
                  title={pal.subtitle}
                  style={{
                    textAlign: 'left',
                    padding: '8px 9px',
                    borderRadius: 9,
                    border: active
                      ? '1.5px solid #6366F1'
                      : '1px solid var(--studio-border)',
                    backgroundColor: active
                      ? 'rgba(99, 102, 241, 0.16)'
                      : 'var(--studio-panel-elevated)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {pal.swatches.map((sw, idx) => (
                        <span
                          key={idx}
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: 999,
                            backgroundColor: sw,
                            border: '1.5px solid #202024',
                            marginLeft: idx > 0 ? -4 : 0,
                          }}
                        />
                      ))}
                    </div>
                    {active && <Check size={12} color="#A5B4FC" />}
                  </div>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: active ? 700 : 600,
                      color: active ? '#FFFFFF' : '#E4E4E7',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {pal.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Extracted Screen Colors Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--studio-text-muted)' }}>
              Extracted Screen Colors ({filteredColors.length})
            </span>
            {overrideCount > 0 && (
              <span style={{ fontSize: 10.5, fontWeight: 600, color: '#34D399' }}>
                {overrideCount} modified
              </span>
            )}
          </div>

          {/* Search Input */}
          <div
            style={{
              height: 30,
              borderRadius: 7,
              backgroundColor: 'var(--studio-bg)',
              border: '1px solid var(--studio-border)',
              padding: '0 9px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Search size={12} color="#71717A" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search #hex or token..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#F4F4F5',
                fontSize: 11.5,
                fontFamily: 'var(--font-mono)',
              }}
            />
          </div>

          {/* Category Filter Chips */}
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {GROUP_FILTERS.map((g) => {
              const sel = groupFilter === g
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroupFilter(g)}
                  style={{
                    height: 22,
                    padding: '0 8px',
                    borderRadius: 999,
                    border: sel ? 'none' : '1px solid var(--studio-border)',
                    backgroundColor: sel ? '#4F46E5' : 'var(--studio-panel-elevated)',
                    color: sel ? '#FFFFFF' : '#A1A1AA',
                    fontSize: 10.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {g}
                </button>
              )
            })}
          </div>

          {/* Extracted Swatches List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filteredColors.map((entry) => {
              const overrideHex = colorOverrides[entry.hex]
              const activeHex = overrideHex ?? entry.hex
              const isModified = Boolean(overrideHex && overrideHex !== entry.hex)

              return (
                <div
                  key={entry.hex}
                  style={{
                    padding: '7px 9px',
                    borderRadius: 8,
                    backgroundColor: 'var(--studio-panel-elevated)',
                    border: isModified
                      ? '1px solid rgba(99, 102, 241, 0.55)'
                      : '1px solid var(--studio-border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                  }}
                >
                  {/* Native Color Picker Swatch */}
                  <label
                    title={`Pick replacement color for ${entry.hex}`}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 7,
                      backgroundColor: activeHex,
                      border: '1.5px solid rgba(255,255,255,0.22)',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    <input
                      type="color"
                      value={/^#[0-9A-F]{6}$/i.test(activeHex) ? activeHex : '#4F46E5'}
                      onChange={(e) => updateColorOverride(entry.hex, e.target.value)}
                      style={{
                        position: 'absolute',
                        inset: -6,
                        width: 40,
                        height: 40,
                        opacity: 0,
                        cursor: 'pointer',
                      }}
                    />
                  </label>

                  {/* Token Name & Usage Count */}
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: '#E4E4E7',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {entry.tokenLabel}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9.5,
                          color: '#71717A',
                          flexShrink: 0,
                        }}
                      >
                        {entry.count}×
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <span
                        onClick={() => copyValue(activeHex, entry.tokenLabel)}
                        title="Click to copy hex"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          fontWeight: 600,
                          color: isModified ? '#A5B4FC' : '#A1A1AA',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        {activeHex}
                        <Copy size={9} color="#71717A" />
                      </span>
                      {isModified && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 9.5,
                            color: '#71717A',
                            textDecoration: 'line-through',
                          }}
                        >
                          {entry.hex}
                        </span>
                      )}
                    </div>
                  </div>

                  {isModified && (
                    <button
                      type="button"
                      onClick={() => updateColorOverride(entry.hex, entry.hex)}
                      title={`Revert back to ${entry.hex}`}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        border: 'none',
                        backgroundColor: 'rgba(255,255,255,0.06)',
                        color: '#CBD5E1',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <RotateCcw size={11} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </aside>
  )
}
