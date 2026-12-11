import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Component, Maximize, Moon, Sun } from 'lucide-react'
import { applyColorOverrides, extractColorsFromCanvas } from '../design/colorStudio'
import { useInspector } from './InspectorContext'
import type { ArtboardDefinition, ScreenFlowSection } from './types'

function ArtboardFrame({ artboard }: { artboard: ArtboardDefinition }) {
  const {
    zoom,
    selectedId,
    selectedArtboardId,
    selectedBox,
    hoveredId,
    hoveredArtboardId,
    hoveredBox,
    showPaddingGuides,
    registerArtboardRef,
    selectNodeEl,
    hoverNodeEl,
    focusArtboard,
  } = useInspector()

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
    if (!(target instanceof HTMLElement)) return null
    const ab = artboardElRef.current
    if (!ab) return null
    const found = target.closest('[data-inspect-id]') as HTMLElement | null
    if (found && ab.contains(found)) return found
    return ab
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const ab = artboardElRef.current
    const target = findInspectTarget(e.target)
    if (ab && target) {
      selectNodeEl(target, ab, zoom)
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
      {/* Figma-style Artboard Frame Header */}
      <div
        onDoubleClick={() => focusArtboard(artboard.id)}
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
            title="Click to center this frame"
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

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--canvas-sublabel, #71717A)',
            flexShrink: 0,
          }}
        >
          {isSheet ? `${artboard.widthDp} dp wide` : `${artboard.widthDp} × ${artboard.heightDp} dp`}
        </span>
      </div>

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
    </div>
  )
}

export function CanvasViewport({ sections }: { sections: ScreenFlowSection[] }) {
  const {
    zoom,
    setZoom,
    pan,
    setPan,
    selectedArtboardId,
    showLayoutBounds,
    canvasTheme,
    colorOverrides,
    setExtractedColors,
    clearSelection,
    focusArtboard,
    focusSection,
    fitAllArtboards,
    registerSectionRef,
    setViewportContainerRef,
    setContentRootRef,
  } = useInspector()

  const [isPanning, setIsPanning] = useState(false)
  const [spacePressed, setSpacePressed] = useState(false)
  const [edgeScrollDir, setEdgeScrollDir] = useState<'left' | 'right' | null>(null)
  const panStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null)
  const vpElRef = useRef<HTMLDivElement | null>(null)
  const canvasRootElRef = useRef<HTMLDivElement | null>(null)
  const zoomRef = useRef(zoom)
  const panRef = useRef(pan)
  const ctrlPressedRef = useRef(false)
  const pointerPosRef = useRef<{ x: number; y: number; inside: boolean }>({
    x: 0,
    y: 0,
    inside: false,
  })
  const isPanningRef = useRef(false)

  const colorOverridesRef = useRef(colorOverrides)
  useEffect(() => {
    colorOverridesRef.current = colorOverrides
  }, [colorOverrides])

  useEffect(() => {
    const rootEl = canvasRootElRef.current
    if (!rootEl) return
    const raf = window.requestAnimationFrame(() => {
      const entries = extractColorsFromCanvas(rootEl)
      setExtractedColors(entries)
      applyColorOverrides(rootEl, colorOverridesRef.current)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [sections, setExtractedColors])

  useEffect(() => {
    const rootEl = canvasRootElRef.current
    if (!rootEl) return
    const raf = window.requestAnimationFrame(() => {
      applyColorOverrides(rootEl, colorOverrides)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [colorOverrides])

  useEffect(() => {
    zoomRef.current = zoom
  }, [zoom])

  useEffect(() => {
    panRef.current = pan
  }, [pan])

  useEffect(() => {
    isPanningRef.current = isPanning
  }, [isPanning])

  const orderedArtboards = useMemo(
    () => sections.flatMap((s) => s.artboards),
    [sections],
  )

  const currentIdx = useMemo(() => {
    if (!selectedArtboardId) return 0
    const idx = orderedArtboards.findIndex((a) => a.id === selectedArtboardId)
    return idx >= 0 ? idx : 0
  }, [orderedArtboards, selectedArtboardId])

  const stepFrame = useCallback(
    (delta: number) => {
      if (orderedArtboards.length === 0) return
      const nextIdx =
        (currentIdx + delta + orderedArtboards.length) % orderedArtboards.length
      const target = orderedArtboards[nextIdx]
      if (target) focusArtboard(target.id)
    },
    [currentIdx, orderedArtboards, focusArtboard],
  )

  const evaluateEdgeDirection = useCallback((): {
    dir: 'left' | 'right' | null
    intensity: number
  } => {
    const vp = vpElRef.current
    const ptr = pointerPosRef.current
    if (!vp || !ctrlPressedRef.current || !ptr.inside || isPanningRef.current) {
      return { dir: null, intensity: 0 }
    }
    const rect = vp.getBoundingClientRect()
    const relX = ptr.x - rect.left
    const edgeZone = Math.min(130, rect.width * 0.14)
    if (edgeZone <= 0) return { dir: null, intensity: 0 }

    if (relX >= 0 && relX < edgeZone) {
      return { dir: 'left', intensity: (edgeZone - relX) / edgeZone }
    }
    if (relX <= rect.width && relX > rect.width - edgeZone) {
      return { dir: 'right', intensity: (relX - (rect.width - edgeZone)) / edgeZone }
    }
    return { dir: null, intensity: 0 }
  }, [])

  useEffect(() => {
    const syncEdgeIndicator = () => {
      const { dir } = evaluateEdgeDirection()
      setEdgeScrollDir((prev) => (prev === dir ? prev : dir))
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Control') {
        ctrlPressedRef.current = true
        syncEdgeIndicator()
      }
      if (e.code === 'Space' && !e.repeat) setSpacePressed(true)
      if (e.key === 'Escape') clearSelection()
      if (e.key === '[') stepFrame(-1)
      if (e.key === ']') stepFrame(1)
      if (e.key === '0' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        fitAllArtboards()
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Control') {
        ctrlPressedRef.current = false
        syncEdgeIndicator()
      }
      if (e.code === 'Space') setSpacePressed(false)
    }
    const onWindowBlur = () => {
      ctrlPressedRef.current = false
      setSpacePressed(false)
      setEdgeScrollDir(null)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onWindowBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onWindowBlur)
    }
  }, [clearSelection, evaluateEdgeDirection, fitAllArtboards, stepFrame])

  // Continuous medium-sensitivity horizontal auto-scroll while Ctrl + pointer is at extreme left/right edge
  useEffect(() => {
    let rafId: number | null = null
    let lastTs = 0

    const tick = (ts: number) => {
      const { dir, intensity } = evaluateEdgeDirection()
      if (dir) {
        if (lastTs === 0) lastTs = ts
        const dtSec = Math.min(0.05, (ts - lastTs) / 1000)
        lastTs = ts
        // Medium sensitivity: 170 px/s entering edge zone up to 680 px/s at extreme edge
        const speedPxPerSec = 170 + Math.pow(intensity, 1.15) * 510
        const step = speedPxPerSec * dtSec * (dir === 'left' ? 1 : -1)
        const nextPan = {
          x: Math.round((panRef.current.x + step) * 10) / 10,
          y: panRef.current.y,
        }
        panRef.current = nextPan
        setPan(nextPan)
        rafId = window.requestAnimationFrame(tick)
      } else {
        lastTs = 0
        rafId = null
      }
    }

    if (edgeScrollDir) {
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [edgeScrollDir, evaluateEdgeDirection, setPan])

  // Native non-passive wheel listener so Ctrl+Scroll cleanly zooms canvas instead of browser tab
  useEffect(() => {
    const vp = vpElRef.current
    if (!vp) return

    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault()

      // Ctrl / Cmd + Wheel (or Trackpad pinch) -> Smooth Zoom toward cursor
      if (e.ctrlKey || e.metaKey) {
        e.stopPropagation()
        const rect = vp.getBoundingClientRect()
        const cursorX = e.clientX - rect.left
        const cursorY = e.clientY - rect.top
        const currZoom = zoomRef.current
        const currPan = panRef.current

        const clampedDelta = Math.max(-120, Math.min(120, e.deltaY))
        const factor = Math.exp(-clampedDelta * 0.0014)
        const nextZoom = Math.min(2.4, Math.max(0.2, Math.round(currZoom * factor * 100) / 100))
        if (nextZoom === currZoom) return

        const scaleChange = nextZoom / currZoom
        const nextPan = {
          x: Math.round(cursorX - (cursorX - currPan.x) * scaleChange),
          y: Math.round(cursorY - (cursorY - currPan.y) * scaleChange),
        }
        zoomRef.current = nextZoom
        panRef.current = nextPan
        setPan(nextPan)
        setZoom(nextZoom)
        return
      }

      // Standard Scroll Wheel -> Vertical Scroll (Shift+Scroll -> Horizontal Scroll)
      const dx = e.shiftKey ? e.deltaY : e.deltaX
      const dy = e.shiftKey ? 0 : e.deltaY
      setPan((prev) => {
        const next = {
          x: Math.round(prev.x - dx),
          y: Math.round(prev.y - dy),
        }
        panRef.current = next
        return next
      })
    }

    vp.addEventListener('wheel', onNativeWheel, { passive: false })
    return () => vp.removeEventListener('wheel', onNativeWheel)
  }, [setPan, setZoom])

  const handleMouseDown = (e: React.MouseEvent) => {
    const clickedArtboard = (e.target as HTMLElement).closest('[data-artboard-id]')
    if (e.button === 1 || spacePressed || !clickedArtboard) {
      if (e.button !== 0 && e.button !== 1) return
      setIsPanning(true)
      setEdgeScrollDir(null)
      panStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
      }
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    ctrlPressedRef.current = e.ctrlKey
    pointerPosRef.current = { x: e.clientX, y: e.clientY, inside: true }

    if (isPanning && panStartRef.current) {
      const dx = e.clientX - panStartRef.current.x
      const dy = e.clientY - panStartRef.current.y
      setPan({
        x: panStartRef.current.panX + dx,
        y: panStartRef.current.panY + dy,
      })
      return
    }

    const { dir } = evaluateEdgeDirection()
    setEdgeScrollDir((prev) => (prev === dir ? prev : dir))
  }

  const handleMouseUp = () => {
    setIsPanning(false)
    panStartRef.current = null
  }

  const handleMouseLeave = () => {
    pointerPosRef.current.inside = false
    setEdgeScrollDir(null)
    handleMouseUp()
  }

  const backdropStyle: React.CSSProperties =
    canvasTheme === 'dark'
      ? {
          backgroundColor: '#16161A',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          ['--canvas-label' as string]: '#E4E4F7',
          ['--canvas-sublabel' as string]: '#8E8E98',
        }
      : {
          backgroundColor: '#ECEEF2',
          backgroundImage: 'radial-gradient(rgba(15,23,42,0.10) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          ['--canvas-label' as string]: '#18181B',
          ['--canvas-sublabel' as string]: '#64748B',
        }

  const activeArtboard = orderedArtboards[currentIdx]

  return (
    <div
      ref={(el) => {
        vpElRef.current = el
        setViewportContainerRef(el)
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={() => clearSelection()}
      className={showLayoutBounds ? 'show-layout-bounds' : undefined}
      style={{
        flex: 1,
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        cursor: isPanning ? 'grabbing' : spacePressed ? 'grab' : 'default',
        ...backdropStyle,
      }}
    >
      {/* Transformed Figma Canvas Layer */}
      <div
        ref={(el) => {
          canvasRootElRef.current = el
          setContentRootRef(el)
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          transformOrigin: '0 0',
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          paddingBottom: 160,
          paddingRight: 140,
          display: 'flex',
          flexDirection: 'column',
          gap: 72,
        }}
      >
        {sections.map((section) => {
          const isComp = section.area === 'components'
          return (
            <div
              key={section.id}
              ref={(el) => registerSectionRef(section.id, el)}
              style={{ display: 'flex', flexDirection: 'column', gap: 22 }}
            >
              {/* Section Flow Banner */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  paddingBottom: 10,
                  borderBottom:
                    canvasTheme === 'dark'
                      ? '1px solid rgba(255,255,255,0.10)'
                      : '1px solid rgba(15,23,42,0.10)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '4px 9px',
                      borderRadius: 6,
                      backgroundColor: isComp
                        ? 'rgba(139, 92, 246, 0.2)'
                        : 'rgba(79, 70, 229, 0.16)',
                      color: isComp
                        ? canvasTheme === 'dark'
                          ? '#DDD6FE'
                          : '#5B21B6'
                        : canvasTheme === 'dark'
                          ? '#A5B4FC'
                          : '#4338CA',
                      letterSpacing: 0.4,
                    }}
                  >
                    {isComp ? `COMPONENTS ${section.code}` : `FLOW ${section.code}`}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 18,
                        fontWeight: 700,
                        color: 'var(--canvas-label, #F4F4F5)',
                        letterSpacing: -0.3,
                      }}
                    >
                      {section.title}
                    </span>
                    <span
                      style={{
                        fontSize: 12.5,
                        color: 'var(--canvas-sublabel, #A1A1AA)',
                      }}
                    >
                      {section.subtitle}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    focusSection(section.id)
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    border: '1px solid rgba(255,255,255,0.14)',
                    backgroundColor: 'rgba(24,24,27,0.65)',
                    color: '#E4E4E7',
                    fontSize: 11.5,
                    fontWeight: 600,
                    padding: '5px 10px',
                    borderRadius: 7,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <Maximize size={11} />
                  Fit Row
                </button>
              </div>

              {/* Side-by-Side Artboards Row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 44 }}>
                {section.artboards.map((artboard) => (
                  <ArtboardFrame key={artboard.id} artboard={artboard} />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom Floating Navigation Stepper & Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          bottom: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(24, 24, 27, 0.92)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 999,
          padding: '5px 8px',
          fontSize: 11.5,
          color: '#E4E4E7',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          whiteSpace: 'nowrap',
          zIndex: 45,
        }}
      >
        <button
          type="button"
          onClick={() => stepFrame(-1)}
          title="Previous frame ([)"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            border: 'none',
            backgroundColor: 'rgba(255,255,255,0.08)',
            color: '#F4F4F5',
            borderRadius: 999,
            padding: '4px 9px',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <ChevronLeft size={13} />
          Prev
        </button>

        <button
          type="button"
          onClick={() => activeArtboard && focusArtboard(activeArtboard.id)}
          title="Center current frame"
          style={{
            border: 'none',
            background: 'transparent',
            color: '#FFFFFF',
            fontSize: 11.5,
            fontWeight: 600,
            padding: '0 6px',
            cursor: 'pointer',
          }}
        >
          {activeArtboard
            ? `${activeArtboard.screenName} / ${activeArtboard.stateName}`
            : 'Select frame'}{' '}
          <span style={{ color: '#94A3B8', fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
            ({currentIdx + 1}/{orderedArtboards.length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => stepFrame(1)}
          title="Next frame (])"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            border: 'none',
            backgroundColor: 'rgba(255,255,255,0.08)',
            color: '#F4F4F5',
            borderRadius: 999,
            padding: '4px 9px',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Next
          <ChevronRight size={13} />
        </button>

        <span style={{ color: '#3F3F46' }}>|</span>

        <span style={{ color: '#A1A1AA', fontSize: 11, paddingRight: 6 }}>
          Scroll: Vertical · Ctrl+Scroll: Zoom · Ctrl+Edge: Horizontal Pan · Shift+Scroll: Sideways
        </span>
      </div>

      {/* Ctrl + Extreme Left/Right Edge Auto-Scroll Indicator */}
      {edgeScrollDir && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            [edgeScrollDir === 'left' ? 'left' : 'right']: 0,
            width: 52,
            pointerEvents: 'none',
            zIndex: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background:
              edgeScrollDir === 'left'
                ? 'linear-gradient(90deg, rgba(79,70,229,0.22) 0%, rgba(79,70,229,0) 100%)'
                : 'linear-gradient(270deg, rgba(79,70,229,0.22) 0%, rgba(79,70,229,0) 100%)',
          }}
        >
          <div
            style={{
              width: 30,
              height: 44,
              borderRadius: 999,
              backgroundColor: 'rgba(24, 24, 27, 0.86)',
              border: '1px solid rgba(99, 102, 241, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#A5B4FC',
              boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
            }}
          >
            {edgeScrollDir === 'left' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </div>
        </div>
      )}
    </div>
  )
}
