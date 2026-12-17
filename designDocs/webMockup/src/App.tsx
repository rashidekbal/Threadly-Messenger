import { useMemo, useRef } from 'react'
import {
  BoxSelect,
  ChevronLeft,
  ChevronRight,
  Component,
  LayoutGrid,
  Maximize,
  Maximize2,
  Minus,
  Moon,
  Palette,
  PanelLeft,
  Plus,
  Ruler,
  Smartphone,
  Sun,
} from 'lucide-react'
import { ThreadlyLogoMark } from './design/components/ThreadlyIcons'
import { SCREEN_FLOWS } from './design/registry'
import { CanvasViewport } from './inspector/CanvasViewport'
import { ColorStudioPanel } from './inspector/ColorStudioPanel'
import { DedicatedScreenView } from './inspector/DedicatedScreenView'
import {
  InspectorProvider,
  useInspector,
  type CanvasAreaFilter,
} from './inspector/InspectorContext'
import { InspectorPanel } from './inspector/InspectorPanel'
import { LayersPanel } from './inspector/LayersPanel'

function StudioShell() {
  const {
    zoom,
    setZoom,
    focusedArtboardId,
    openDedicatedScreen,
    areaFilter,
    setAreaFilter,
    selectedArtboardId,
    showLayoutBounds,
    setShowLayoutBounds,
    showPaddingGuides,
    setShowPaddingGuides,
    showLayersSidebar,
    setShowLayersSidebar,
    showColorStudio,
    setShowColorStudio,
    colorOverrides,
    canvasTheme,
    setCanvasTheme,
    fitAllArtboards,
    focusSection,
    resetView,
  } = useInspector()

  const ribbonRef = useRef<HTMLElement | null>(null)
  const zoomPct = Math.round(zoom * 100)

  const visibleSections = useMemo(() => {
    if (areaFilter === 'all') return SCREEN_FLOWS
    return SCREEN_FLOWS.filter((s) => (s.area ?? 'screens') === areaFilter)
  }, [areaFilter])

  const handleAreaChange = (next: CanvasAreaFilter) => {
    setAreaFilter(next)
    window.setTimeout(() => {
      if (next === 'components') {
        const comp = SCREEN_FLOWS.find((s) => s.area === 'components')
        if (comp) focusSection(comp.id)
      } else {
        resetView()
      }
    }, 30)
  }

  if (focusedArtboardId) {
    return (
      <div
        style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          overflow: 'hidden',
          backgroundColor: 'var(--studio-bg)',
        }}
      >
        <DedicatedScreenView artboardId={focusedArtboardId} />
        <InspectorPanel />
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: 'var(--studio-bg)',
      }}
    >
      {/* Top Studio Bar */}
      <header
        style={{
          height: 46,
          backgroundColor: 'var(--studio-panel)',
          borderBottom: '1px solid var(--studio-border)',
          paddingLeft: 14,
          paddingRight: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          userSelect: 'none',
        }}
      >
        {/* Left: Sidebar Toggle + Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => setShowLayersSidebar((v) => !v)}
            title={showLayersSidebar ? 'Hide left layers sidebar' : 'Show left layers sidebar'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: showLayersSidebar
                ? 'var(--studio-accent-soft)'
                : 'var(--studio-panel-elevated)',
              color: showLayersSidebar ? '#60A5FA' : '#A1A1AA',
              cursor: 'pointer',
            }}
          >
            <PanelLeft size={14} />
          </button>
          <ThreadlyLogoMark size={24} color="#4F46E5" />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 14,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: -0.2,
              }}
            >
              Threadly Messenger
            </span>
            <span
              style={{
                fontSize: 11.5,
                color: 'var(--studio-text-muted)',
              }}
            >
              UI Design Studio
            </span>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              padding: '2px 7px',
              borderRadius: 5,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              color: '#34D399',
              fontWeight: 600,
            }}
          >
            1 px = 1 dp / sp
          </span>
        </div>

        {/* Center: Area Switcher (All | Phone Screens | Extracted Cards) */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: 'var(--studio-bg)',
            border: '1px solid var(--studio-border)',
            borderRadius: 8,
            padding: 2,
            gap: 2,
          }}
        >
          {(
            [
              { key: 'all', label: 'All Canvas', icon: LayoutGrid },
              { key: 'screens', label: 'Phone Screens', icon: Smartphone },
              { key: 'components', label: 'Extracted Cards (XML)', icon: Component },
            ] as const
          ).map((item) => {
            const Icon = item.icon
            const active = areaFilter === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleAreaChange(item.key)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  height: 26,
                  padding: '0 10px',
                  borderRadius: 6,
                  border: 'none',
                  backgroundColor: active
                    ? item.key === 'components'
                      ? 'rgba(139, 92, 246, 0.24)'
                      : 'var(--studio-panel-elevated)'
                    : 'transparent',
                  color: active
                    ? item.key === 'components'
                      ? '#DDD6FE'
                      : '#FFFFFF'
                    : 'var(--studio-text-muted)',
                  fontSize: 11.5,
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                }}
              >
                <Icon size={12} />
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Right: Color Studio, Inspector & Zoom Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <button
            type="button"
            onClick={() => setShowColorStudio((v) => !v)}
            title="Toggle Color Studio (14 Predefined Palettes & Extracted Screen Colors)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: showColorStudio
                ? 'rgba(139, 92, 246, 0.22)'
                : 'var(--studio-panel-elevated)',
              color: showColorStudio ? '#DDD6FE' : '#D4D4D8',
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Palette size={13} />
            Colors
            {Object.keys(colorOverrides).length > 0 && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  padding: '1px 5px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  color: '#34D399',
                }}
              >
                {Object.keys(colorOverrides).length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowPaddingGuides((v) => !v)}
            title="Toggle green padding overlays on selected elements"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: showPaddingGuides
                ? 'rgba(16, 185, 129, 0.16)'
                : 'var(--studio-panel-elevated)',
              color: showPaddingGuides ? '#34D399' : '#D4D4D8',
              fontSize: 11.5,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <Ruler size={13} />
            Padding
          </button>

          <button
            type="button"
            onClick={() => setShowLayoutBounds((v) => !v)}
            title="Outline all inspectable elements on every screen"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: showLayoutBounds
                ? 'var(--studio-accent-soft)'
                : 'var(--studio-panel-elevated)',
              color: showLayoutBounds ? '#60A5FA' : '#D4D4D8',
              fontSize: 11.5,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <BoxSelect size={13} />
            Bounds
          </button>

          <button
            type="button"
            onClick={() => setCanvasTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            title="Switch canvas backdrop between dark and light"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: 'var(--studio-panel-elevated)',
              color: '#D4D4D8',
              fontSize: 11.5,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {canvasTheme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
          </button>

          <div
            style={{
              width: 1,
              height: 18,
              backgroundColor: 'var(--studio-border)',
              marginLeft: 1,
              marginRight: 1,
            }}
          />

          {/* Zoom Controls */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: 'var(--studio-panel-elevated)',
              border: '1px solid var(--studio-border)',
              borderRadius: 6,
              height: 28,
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.2, Math.round((z - 0.1) * 100) / 100))}
              title="Zoom out"
              style={{
                border: 'none',
                background: 'transparent',
                color: '#D4D4D8',
                width: 26,
                height: 28,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Minus size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              title="Reset zoom to 100% (1:1 CSS px = dp)"
              style={{
                border: 'none',
                borderLeft: '1px solid var(--studio-border)',
                borderRight: '1px solid var(--studio-border)',
                background: 'transparent',
                color: '#FFFFFF',
                padding: '0 8px',
                height: 28,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {zoomPct}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.4, Math.round((z + 0.1) * 100) / 100))}
              title="Zoom in"
              style={{
                border: 'none',
                background: 'transparent',
                color: '#D4D4D8',
                width: 26,
                height: 28,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Plus size={13} />
            </button>
          </div>

          <button
            type="button"
            onClick={fitAllArtboards}
            title="Fit visible flows in viewport (Ctrl+0)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid var(--studio-border)',
              backgroundColor: 'var(--studio-panel-elevated)',
              color: '#D4D4D8',
              fontSize: 11.5,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <Maximize size={12} />
            Fit
          </button>

          <button
            type="button"
            onClick={() => {
              const targetId = selectedArtboardId ?? visibleSections[0]?.artboards[0]?.id
              if (targetId) openDedicatedScreen(targetId)
            }}
            title="Open selected screen on a dedicated page with Inspector on the right"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 28,
              padding: '0 9px',
              borderRadius: 6,
              border: '1px solid rgba(13, 153, 255, 0.4)',
              backgroundColor: 'rgba(13, 153, 255, 0.14)',
              color: '#93C5FD',
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Maximize2 size={12} />
            Open Page
          </button>
        </div>
      </header>

      {/* Quick Flow Jump Ribbon (Horizontally Scrollable) */}
      <div
        style={{
          height: 40,
          width: '100%',
          backgroundColor: '#1C1C20',
          borderBottom: '1px solid var(--studio-border)',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          userSelect: 'none',
        }}
      >
        <span
          style={{
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            color: 'var(--studio-text-dim)',
            paddingLeft: 14,
            paddingRight: 8,
            flexShrink: 0,
          }}
        >
          Jump to
        </span>

        <button
          type="button"
          onClick={() => ribbonRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
          title="Scroll ribbon left"
          style={{
            width: 26,
            height: 28,
            border: 'none',
            borderRadius: 6,
            backgroundColor: 'transparent',
            color: '#A1A1AA',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ChevronLeft size={14} />
        </button>

        <nav
          ref={ribbonRef}
          aria-label="Quick flow jump bar"
          onWheel={(e) => {
            const el = ribbonRef.current
            if (!el) return
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              el.scrollLeft += e.deltaY
            }
          }}
          style={{
            flex: 1,
            minWidth: 0,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            paddingLeft: 4,
            paddingRight: 8,
            overflowX: 'auto',
            overflowY: 'hidden',
            scrollbarWidth: 'thin',
          }}
        >
          {visibleSections.map((sec) => {
            const isComp = sec.area === 'components'
            const isActiveFlow = sec.artboards.some((a) => a.id === selectedArtboardId)
            return (
              <button
                key={sec.id}
                type="button"
                onClick={(e) => {
                  focusSection(sec.id)
                  e.currentTarget.scrollIntoView({
                    inline: 'center',
                    block: 'nearest',
                    behavior: 'smooth',
                  })
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  height: 24,
                  padding: '0 9px',
                  borderRadius: 999,
                  border: `1px solid ${
                    isActiveFlow
                      ? '#0D99FF'
                      : isComp
                        ? 'rgba(139, 92, 246, 0.35)'
                        : 'var(--studio-border)'
                  }`,
                  backgroundColor: isActiveFlow
                    ? 'rgba(13, 153, 255, 0.18)'
                    : isComp
                      ? 'rgba(139, 92, 246, 0.14)'
                      : 'var(--studio-panel-elevated)',
                  color: isActiveFlow ? '#FFFFFF' : isComp ? '#DDD6FE' : '#D4D4D8',
                  fontSize: 11,
                  fontWeight: isActiveFlow ? 600 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    fontWeight: 700,
                    color: isComp ? '#C4B5FD' : '#60A5FA',
                  }}
                >
                  {sec.code}
                </span>
                <span>{sec.title.split('—')[0]?.trim()}</span>
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => ribbonRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
          title="Scroll ribbon right"
          style={{
            width: 28,
            height: 28,
            marginRight: 6,
            border: 'none',
            borderRadius: 6,
            backgroundColor: 'transparent',
            color: '#A1A1AA',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Main Figma Workspace */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
        {showLayersSidebar && <LayersPanel sections={visibleSections} />}
        <CanvasViewport sections={visibleSections} />
        {showColorStudio && <ColorStudioPanel />}
        <InspectorPanel />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <InspectorProvider>
      <StudioShell />
    </InspectorProvider>
  )
}
