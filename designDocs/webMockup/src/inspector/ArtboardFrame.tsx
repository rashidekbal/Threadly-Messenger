import React, { useCallback, useRef } from 'react'
import { Component, Maximize2, Moon, Sun } from 'lucide-react'
import { useInspector } from './InspectorContext'
import type { ArtboardDefinition } from './types'

export function ArtboardFrame({
  artboard,
  dedicatedMode = false,
}: {
  artboard: ArtboardDefinition
  dedicatedMode?: boolean
}) {
  const {
    zoom,
    dedicatedZoom,
    selectedId,
    selectedArtboardId,
    selectedBox,
    hoveredId,
    hoveredArtboardId,
    hoveredBox,
    hoveredGuides,
    showPaddingGuides,
    registerArtboardRef,
    selectNodeEl,
    hoverNodeEl,
    focusArtboard,
    openDedicatedScreen,
  } = useInspector()

  const activeZoom = dedicatedMode ? dedicatedZoom : zoom
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const artboardElRef = useRef<HTMLElement | null>(null)

  const setWrapperRef = useCallback(
    (node: HTMLDivElement | null) => {
      wrapperRef.current = node
      if (node) {
        const abEl = node.querySelector('[data-artboard-id]') as HTMLElement | null
        artboardElRef.current = abEl
        registerArtboardRef(artboard.id, abEl)
      } else {
        artboardElRef.current = null
        registerArtboardRef(artboard.id, null)
      }
    },
    [artboard.id, registerArtboardRef],
  )

  const findInspectTarget = (target: EventTarget | null): HTMLElement | null => {
    if (!(target instanceof Element)) return null
    const ab = artboardElRef.current
    if (!ab) return null

    // Find closest annotated inspect element first
    const found = target.closest('[data-inspect-id]') as HTMLElement | null
    if (found && found !== ab && ab.contains(found)) {
      return found
    }

    // Fallback for elements/cards/icons without explicit data-inspect-id so spacing works everywhere
    let cur: Element | null = target
    while (cur && cur !== ab) {
      if (cur instanceof HTMLElement) {
        const r = cur.getBoundingClientRect()
        if (r.width >= 6 && r.height >= 6) return cur
      }
      cur = cur.parentElement
    }

    return ab
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const ab = artboardElRef.current
    const target = findInspectTarget(e.target)
    if (ab && target) {
      selectNodeEl(target, ab, activeZoom)
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    const ab = artboardElRef.current
    const target = findInspectTarget(e.target)
    if (ab && target) {
      hoverNodeEl(target, ab)
    }
  }

  const handleMouseLeave = () => {
    hoverNodeEl(null, null)
  }

  const isSheet = artboard.kind === 'component-sheet'
  const isThisArtboardSelected = selectedArtboardId === artboard.id && selectedBox !== null
  const isThisArtboardHovered =
    hoveredArtboardId === artboard.id &&
    hoveredBox !== null &&
    !(isThisArtboardSelected && hoveredId === selectedId)
  const showSpacingForArtboard =
    hoveredArtboardId === artboard.id && hoveredGuides.length > 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
      {/* Figma-style Artboard Frame Header (hidden in dedicated mode) */}
      {!dedicatedMode && (
        <div
          onDoubleClick={() => openDedicatedScreen(artboard.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 4,
            paddingRight: 4,
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
            {isSheet && (
              <Component
                size={13}
                color={isThisArtboardSelected ? '#0D99FF' : '#A78BFA'}
                style={{ flexShrink: 0 }}
              />
            )}
            <span
              onClick={(e) => {
                e.stopPropagation()
                focusArtboard(artboard.id)
              }}
              title="Click to center frame · Double-click for dedicated page"
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: isThisArtboardSelected
                  ? '#0D99FF'
                  : isSheet
                    ? '#C4B5FD'
                    : 'var(--canvas-label, #A1A1AA)',
                letterSpacing: -0.1,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {artboard.screenName} / {artboard.stateName}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 10.5,
                fontWeight: 600,
                padding: '2px 7px',
                borderRadius: 999,
                backgroundColor:
                  artboard.theme === 'dark' ? 'rgba(99, 102, 241, 0.18)' : 'rgba(161, 161, 170, 0.15)',
                color: artboard.theme === 'dark' ? '#A5B4FC' : 'var(--canvas-sublabel, #A1A1AA)',
                flexShrink: 0,
              }}
            >
              {artboard.theme === 'dark' ? <Moon size={10} /> : <Sun size={10} />}
              {artboard.theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--canvas-sublabel, #71717A)',
              }}
            >
              {isSheet ? `${artboard.widthDp} dp wide` : `${artboard.widthDp} × ${artboard.heightDp} dp`}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                openDedicatedScreen(artboard.id)
              }}
              title="Open dedicated single-screen page with right Inspector"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                height: 22,
                padding: '0 7px',
                borderRadius: 5,
                border: '1px solid rgba(13, 153, 255, 0.35)',
                backgroundColor: 'rgba(13, 153, 255, 0.14)',
                color: '#60A5FA',
                fontSize: 10.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Maximize2 size={10} />
              Open
            </button>
          </div>
        </div>
      )}

      {/* Phone Outer Shell / Component Sheet Frame */}
      <div
        ref={setWrapperRef}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: artboard.widthDp,
          minHeight: isSheet ? 'auto' : artboard.heightDp,
          height: 'auto',
          borderRadius: isSheet ? 18 : 36,
          boxShadow:
            artboard.theme === 'dark'
              ? '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255,255,255,0.12)'
              : '0 24px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.08)',
          cursor: 'crosshair',
        }}
      >
        {artboard.render()}

        {/* Hover Outline */}
        {isThisArtboardHovered && hoveredBox && (
          <div
            style={{
              position: 'absolute',
              left: hoveredBox.x,
              top: hoveredBox.y,
              width: hoveredBox.width,
              height: hoveredBox.height,
              border: '1px solid rgba(13, 153, 255, 0.75)',
              pointerEvents: 'none',
              zIndex: 30,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: hoveredBox.y < 24 ? hoveredBox.height + 4 : -22,
                left: 0,
                backgroundColor: '#18181B',
                color: '#F4F4F5',
                fontSize: 10.5,
                fontFamily: 'var(--font-mono)',
                padding: '2px 6px',
                borderRadius: 4,
                whiteSpace: 'nowrap',
                border: '1px solid rgba(13,153,255,0.5)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              {hoveredBox.label}
            </div>
          </div>
        )}

        {/* Figma-style Spacing / Distance Measurement Guides on Hover */}
        {showSpacingForArtboard && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 45,
            }}
          >
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                overflow: 'visible',
              }}
            >
              {hoveredGuides.map((g, idx) => {
                const isH = g.orientation === 'horizontal'
                const cap = 3.5
                return (
                  <g key={idx}>
                    {g.extX1 !== undefined &&
                      g.extY1 !== undefined &&
                      g.extX2 !== undefined &&
                      g.extY2 !== undefined && (
                        <line
                          x1={g.extX1}
                          y1={g.extY1}
                          x2={g.extX2}
                          y2={g.extY2}
                          stroke="rgba(244, 63, 94, 0.55)"
                          strokeWidth={1}
                          strokeDasharray="3 2"
                        />
                      )}
                    <line
                      x1={g.x1}
                      y1={g.y1}
                      x2={g.x2}
                      y2={g.y2}
                      stroke="#F43F5E"
                      strokeWidth={1.25}
                    />
                    {isH ? (
                      <>
                        <line x1={g.x1} y1={g.y1 - cap} x2={g.x1} y2={g.y1 + cap} stroke="#F43F5E" strokeWidth={1.25} />
                        <line x1={g.x2} y1={g.y2 - cap} x2={g.x2} y2={g.y2 + cap} stroke="#F43F5E" strokeWidth={1.25} />
                      </>
                    ) : (
                      <>
                        <line x1={g.x1 - cap} y1={g.y1} x2={g.x1 + cap} y2={g.y1} stroke="#F43F5E" strokeWidth={1.25} />
                        <line x1={g.x2 - cap} y1={g.y2} x2={g.x2 + cap} y2={g.y2} stroke="#F43F5E" strokeWidth={1.25} />
                      </>
                    )}
                  </g>
                )
              })}
            </svg>

            {hoveredGuides.map((g, idx) => {
              const midX = (g.x1 + g.x2) / 2
              const midY = (g.y1 + g.y2) / 2
              return (
                <div
                  key={`lbl-${idx}`}
                  style={{
                    position: 'absolute',
                    left: midX,
                    top: midY,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: '#F43F5E',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9.5,
                    fontWeight: 700,
                    lineHeight: '12px',
                    padding: '1.5px 4.5px',
                    borderRadius: 4,
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.35)',
                  }}
                >
                  {g.label}
                </div>
              )
            })}
          </div>
        )}

        {/* Selected Outline + Padding Guides + Handles */}
        {isThisArtboardSelected && selectedBox && (
          <div
            style={{
              position: 'absolute',
              left: selectedBox.x,
              top: selectedBox.y,
              width: selectedBox.width,
              height: selectedBox.height,
              border: '1.5px solid #0D99FF',
              pointerEvents: 'none',
              zIndex: 40,
              boxSizing: 'border-box',
            }}
          >
            {/* Padding Guides */}
            {showPaddingGuides && (
              <>
                {selectedBox.padding.top > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: selectedBox.padding.top,
                      backgroundColor: 'rgba(16, 185, 129, 0.22)',
                    }}
                  />
                )}
                {selectedBox.padding.bottom > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: selectedBox.padding.bottom,
                      backgroundColor: 'rgba(16, 185, 129, 0.22)',
                    }}
                  />
                )}
                {selectedBox.padding.left > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: selectedBox.padding.top,
                      bottom: selectedBox.padding.bottom,
                      left: 0,
                      width: selectedBox.padding.left,
                      backgroundColor: 'rgba(16, 185, 129, 0.22)',
                    }}
                  />
                )}
                {selectedBox.padding.right > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: selectedBox.padding.top,
                      bottom: selectedBox.padding.bottom,
                      right: 0,
                      width: selectedBox.padding.right,
                      backgroundColor: 'rgba(16, 185, 129, 0.22)',
                    }}
                  />
                )}
              </>
            )}

            {/* 4 Corner Handles */}
            {[
              { top: -3.5, left: -3.5 },
              { top: -3.5, right: -3.5 },
              { bottom: -3.5, left: -3.5 },
              { bottom: -3.5, right: -3.5 },
            ].map((pos, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  width: 7,
                  height: 7,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #0D99FF',
                  borderRadius: 1,
                  ...pos,
                }}
              />
            ))}

            {/* Dimension Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: !isSheet && selectedBox.y + selectedBox.height > 815 ? 'auto' : -24,
                top: !isSheet && selectedBox.y + selectedBox.height > 815 ? -24 : 'auto',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#0D99FF',
                color: '#FFFFFF',
                fontSize: 10.5,
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                padding: '2px 7px',
                borderRadius: 4,
                whiteSpace: 'nowrap',
                boxShadow: '0 2px 8px rgba(13, 153, 255, 0.35)',
              }}
            >
              {selectedBox.width} × {selectedBox.height} dp
            </div>
          </div>
        )}
      </div>

      {/* Subtle Artboard State Caption */}
      {!dedicatedMode && (
        <div
          style={{
            maxWidth: artboard.widthDp,
            fontSize: 11.5,
            lineHeight: '16px',
            color: 'var(--canvas-sublabel, #71717A)',
            paddingLeft: 4,
          }}
        >
          {artboard.description}
        </div>
      )}
    </div>
  )
}
