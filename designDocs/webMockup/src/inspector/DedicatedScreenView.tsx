import { useEffect, useMemo, useRef } from 'react'
import { applyColorOverrides, extractColorsFromCanvas } from '../design/colorStudio'
import { SCREEN_FLOWS } from '../design/registry'
import { ArtboardFrame } from './ArtboardFrame'
import { useInspector } from './InspectorContext'
import type { ArtboardDefinition, ScreenFlowSection } from './types'

export function DedicatedScreenView({ artboardId }: { artboardId: string }) {
  const {
    dedicatedZoom,
    setDedicatedZoom,
    showLayoutBounds,
    canvasTheme,
    colorOverrides,
    setExtractedColors,
    clearSelection,
    closeDedicatedScreen,
    openDedicatedScreen,
    getArtboardEl,
    selectNodeEl,
  } = useInspector()

  const stageRef = useRef<HTMLDivElement | null>(null)
  const colorOverridesRef = useRef(colorOverrides)
  useEffect(() => {
    colorOverridesRef.current = colorOverrides
  }, [colorOverrides])

  const flatEntries = useMemo(() => {
    const items: Array<{ section: ScreenFlowSection; artboard: ArtboardDefinition }> = []
    for (const sec of SCREEN_FLOWS) {
      for (const ab of sec.artboards) {
        items.push({ section: sec, artboard: ab })
      }
    }
    return items
  }, [])

  const currentIndex = useMemo(
    () => flatEntries.findIndex((item) => item.artboard.id === artboardId),
    [flatEntries, artboardId],
  )
  const currentEntry = currentIndex >= 0 ? flatEntries[currentIndex] : flatEntries[0]
  const artboard = currentEntry?.artboard

  useEffect(() => {
    const rootEl = stageRef.current
    if (!rootEl || !artboard) return
    const raf = window.requestAnimationFrame(() => {
      const entries = extractColorsFromCanvas(rootEl)
      if (entries.length > 0) setExtractedColors(entries)
      applyColorOverrides(rootEl, colorOverridesRef.current)
      const abEl = getArtboardEl(artboard.id)
      if (abEl) {
        selectNodeEl(abEl, abEl, dedicatedZoom)
      }
    })
    return () => window.cancelAnimationFrame(raf)
  }, [artboard, dedicatedZoom, getArtboardEl, selectNodeEl, setExtractedColors])

  useEffect(() => {
    const rootEl = stageRef.current
    if (!rootEl) return
    const raf = window.requestAnimationFrame(() => {
      applyColorOverrides(rootEl, colorOverrides)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [colorOverrides])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'Escape') {
        closeDedicatedScreen()
      } else if (e.key === '[' && flatEntries.length > 0) {
        const prev = flatEntries[(currentIndex - 1 + flatEntries.length) % flatEntries.length]
        if (prev) openDedicatedScreen(prev.artboard.id)
      } else if (e.key === ']' && flatEntries.length > 0) {
        const next = flatEntries[(currentIndex + 1) % flatEntries.length]
        if (next) openDedicatedScreen(next.artboard.id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeDedicatedScreen, currentIndex, flatEntries, openDedicatedScreen])

  const backdropStyle: React.CSSProperties =
    canvasTheme === 'dark'
      ? {
          backgroundColor: '#141417',
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.065) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          ['--canvas-label' as string]: '#F4F4F5',
          ['--canvas-sublabel' as string]: '#A1A1AA',
        }
      : {
          backgroundColor: '#E5E7EB',
          backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          ['--canvas-label' as string]: '#0F172A',
          ['--canvas-sublabel' as string]: '#475569',
        }

  if (!artboard) return null

  return (
    <main
      ref={stageRef}
      className={showLayoutBounds ? 'show-layout-bounds' : undefined}
      onClick={() => clearSelection()}
      onWheel={(e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault()
          const next = dedicatedZoom * (e.deltaY < 0 ? 1.08 : 0.92)
          setDedicatedZoom(Math.round(Math.max(0.4, Math.min(2.2, next)) * 100) / 100)
        }
      }}
      style={{
        flex: 1,
        height: '100%',
        position: 'relative',
        overflow: 'auto',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '28px',
        ...backdropStyle,
      }}
    >
      <div
        style={{
          margin: 'auto 0',
          width: artboard.widthDp * dedicatedZoom,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: artboard.widthDp,
            transformOrigin: 'top center',
            transform: `scale(${dedicatedZoom})`,
          }}
        >
          <ArtboardFrame key={artboard.id} artboard={artboard} dedicatedMode />
        </div>
      </div>
    </main>
  )
}
