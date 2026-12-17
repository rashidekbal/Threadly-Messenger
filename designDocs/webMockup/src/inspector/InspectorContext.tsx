import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { PREDEFINED_PALETTES, type ExtractedColorEntry } from '../design/colorStudio'
import { computeDistanceGuides, extractNodeSpec } from './measure'
import type { DistanceGuide, ExtractedSpec } from './types'

export interface OverlayBox {
  x: number
  y: number
  width: number
  height: number
  padding: { top: number; right: number; bottom: number; left: number }
  label: string
}

export type CanvasAreaFilter = 'all' | 'screens' | 'components'

interface InspectorContextValue {
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  dedicatedZoom: number
  setDedicatedZoom: React.Dispatch<React.SetStateAction<number>>
  focusedArtboardId: string | null
  openDedicatedScreen: (artboardId: string) => void
  closeDedicatedScreen: () => void
  pan: { x: number; y: number }
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  areaFilter: CanvasAreaFilter
  setAreaFilter: React.Dispatch<React.SetStateAction<CanvasAreaFilter>>
  selectedId: string | null
  selectedArtboardId: string | null
  selectedSpec: ExtractedSpec | null
  selectedBox: OverlayBox | null
  hoveredId: string | null
  hoveredArtboardId: string | null
  hoveredBox: OverlayBox | null
  hoveredGuides: DistanceGuide[]
  showLayoutBounds: boolean
  setShowLayoutBounds: React.Dispatch<React.SetStateAction<boolean>>
  showPaddingGuides: boolean
  setShowPaddingGuides: React.Dispatch<React.SetStateAction<boolean>>
  showLayersSidebar: boolean
  setShowLayersSidebar: React.Dispatch<React.SetStateAction<boolean>>
  showColorStudio: boolean
  setShowColorStudio: React.Dispatch<React.SetStateAction<boolean>>
  extractedColors: ExtractedColorEntry[]
  setExtractedColors: React.Dispatch<React.SetStateAction<ExtractedColorEntry[]>>
  colorOverrides: Record<string, string>
  activePaletteId: string | null
  applyPredefinedPalette: (paletteId: string) => void
  updateColorOverride: (origHex: string, nextHex: string) => void
  resetColors: () => void
  canvasTheme: 'dark' | 'light'
  setCanvasTheme: React.Dispatch<React.SetStateAction<'dark' | 'light'>>
  copiedToast: string | null
  copyValue: (value: string, label?: string) => void
  registerArtboardRef: (artboardId: string, el: HTMLElement | null) => void
  registerSectionRef: (sectionId: string, el: HTMLElement | null) => void
  getArtboardEl: (artboardId: string) => HTMLElement | null
  selectNodeEl: (el: HTMLElement, artboardEl: HTMLElement, zoomOverride?: number) => void
  selectById: (artboardId: string, nodeId: string) => void
  clearSelection: () => void
  hoverNodeEl: (el: HTMLElement | null, artboardEl: HTMLElement | null) => void
  focusArtboard: (artboardId: string) => void
  focusSection: (sectionId: string) => void
  resetView: () => void
  setViewportContainerRef: (el: HTMLElement | null) => void
  fitAllArtboards: () => void
  setContentRootRef: (el: HTMLElement | null) => void
}

const InspectorContext = createContext<InspectorContextValue | null>(null)

function getInitialScreenParam(): string | null {
  try {
    return new URLSearchParams(window.location.search).get('screen')
  } catch {
    return null
  }
}

function getScaleFromRoot(root: HTMLElement): number {
  const matrix = window.getComputedStyle(root).transform
  if (matrix && matrix !== 'none') {
    const m = matrix.match(/matrix\(([^,]+)/)
    if (m) return parseFloat(m[1]) || 1
  }
  return 1
}

export function InspectorProvider({ children }: { children: React.ReactNode }) {
  const [zoom, setZoom] = useState(0.8)
  const [dedicatedZoom, setDedicatedZoom] = useState(1)
  const [focusedArtboardId, setFocusedArtboardId] = useState<string | null>(() => getInitialScreenParam())
  const [pan, setPan] = useState({ x: 48, y: 36 })
  const [areaFilter, setAreaFilter] = useState<CanvasAreaFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedArtboardId, setSelectedArtboardId] = useState<string | null>(null)
  const [selectedSpec, setSelectedSpec] = useState<ExtractedSpec | null>(null)
  const [selectedBox, setSelectedBox] = useState<OverlayBox | null>(null)

  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [hoveredArtboardId, setHoveredArtboardId] = useState<string | null>(null)
  const [hoveredBox, setHoveredBox] = useState<OverlayBox | null>(null)
  const [hoveredGuides, setHoveredGuides] = useState<DistanceGuide[]>([])

  const [showLayoutBounds, setShowLayoutBounds] = useState(false)
  const [showPaddingGuides, setShowPaddingGuides] = useState(true)
  const [showLayersSidebar, setShowLayersSidebar] = useState(true)
  const [showColorStudio, setShowColorStudio] = useState(true)
  const [extractedColors, setExtractedColors] = useState<ExtractedColorEntry[]>([])
  const [colorOverrides, setColorOverrides] = useState<Record<string, string>>({})
  const [activePaletteId, setActivePaletteId] = useState<string | null>('default-indigo')
  const [canvasTheme, setCanvasTheme] = useState<'dark' | 'light'>('dark')
  const [copiedToast, setCopiedToast] = useState<string | null>(null)

  const activeZoom = focusedArtboardId ? dedicatedZoom : zoom

  const applyPredefinedPalette = useCallback((paletteId: string) => {
    const found = PREDEFINED_PALETTES.find((p) => p.id === paletteId)
    if (!found) return
    setColorOverrides({ ...found.overrides })
    setActivePaletteId(found.id)
  }, [])

  const updateColorOverride = useCallback((origHex: string, nextHex: string) => {
    const key = origHex.toUpperCase()
    const val = nextHex.toUpperCase()
    setActivePaletteId(null)
    setColorOverrides((prev) => {
      if (val === key) {
        const next = { ...prev }
        delete next[key]
        return next
      }
      return { ...prev, [key]: val }
    })
  }, [])

  const resetColors = useCallback(() => {
    setColorOverrides({})
    setActivePaletteId('default-indigo')
  }, [])

  const artboardRefs = useRef<Map<string, HTMLElement>>(new Map())
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map())
  const viewportRef = useRef<HTMLElement | null>(null)
  const contentRootRef = useRef<HTMLElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const hoveredTargetRef = useRef<{ el: HTMLElement; artboardEl: HTMLElement } | null>(null)
  const selectedRef = useRef<{
    id: string | null
    artboardId: string | null
    box: OverlayBox | null
    isRoot: boolean
  }>({
    id: null,
    artboardId: null,
    box: null,
    isRoot: false,
  })

  const copyValue = useCallback((value: string, label?: string) => {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopiedToast(label ? `Copied ${label}: ${value}` : `Copied ${value}`)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedToast(null)
    }, 1800)
  }, [])

  const registerArtboardRef = useCallback((artboardId: string, el: HTMLElement | null) => {
    if (el) {
      artboardRefs.current.set(artboardId, el)
    } else {
      artboardRefs.current.delete(artboardId)
    }
  }, [])

  const registerSectionRef = useCallback((sectionId: string, el: HTMLElement | null) => {
    if (el) {
      sectionRefs.current.set(sectionId, el)
    } else {
      sectionRefs.current.delete(sectionId)
    }
  }, [])

  const getArtboardEl = useCallback((artboardId: string) => {
    return artboardRefs.current.get(artboardId) ?? null
  }, [])

  const selectNodeEl = useCallback(
    (el: HTMLElement, artboardEl: HTMLElement, zoomOverride?: number) => {
      const z = zoomOverride ?? activeZoom
      const spec = extractNodeSpec(el, artboardEl, z)
      const isRoot = el === artboardEl
      const nextBox: OverlayBox = {
        x: spec.xDp,
        y: spec.yDp,
        width: spec.widthDp,
        height: spec.heightDp,
        padding: spec.padding,
        label: `${spec.name} · ${spec.widthDp} × ${spec.heightDp} dp`,
      }
      selectedRef.current = { id: spec.id, artboardId: spec.artboardId, box: nextBox, isRoot }
      setSelectedId(spec.id)
      setSelectedArtboardId(spec.artboardId)
      setSelectedSpec(spec)
      setSelectedBox(nextBox)

      const curHover = hoveredTargetRef.current
      if (curHover) {
        const hoverId = curHover.el.dataset.inspectId ?? `__auto_${curHover.el.tagName}`
        const hoverAbId = curHover.artboardEl.dataset.artboardId ?? null
        const usePair =
          hoverAbId === spec.artboardId && hoverId !== spec.id ? nextBox : null
        setHoveredGuides(computeDistanceGuides(curHover.el, curHover.artboardEl, z, usePair, isRoot))
      }
    },
    [activeZoom],
  )

  const selectById = useCallback(
    (artboardId: string, nodeId: string) => {
      const artboardEl = artboardRefs.current.get(artboardId)
      if (!artboardEl) return
      const target =
        artboardEl.dataset.inspectId === nodeId
          ? artboardEl
          : (artboardEl.querySelector(`[data-inspect-id="${CSS.escape(nodeId)}"]`) as HTMLElement | null)
      if (target) {
        selectNodeEl(target, artboardEl)
      }
    },
    [selectNodeEl],
  )

  const clearSelection = useCallback(() => {
    selectedRef.current = { id: null, artboardId: null, box: null, isRoot: false }
    setSelectedId(null)
    setSelectedArtboardId(null)
    setSelectedSpec(null)
    setSelectedBox(null)
    const curHover = hoveredTargetRef.current
    if (curHover) {
      setHoveredGuides(computeDistanceGuides(curHover.el, curHover.artboardEl, activeZoom, null, false))
    }
  }, [activeZoom])

  const hoverNodeEl = useCallback(
    (el: HTMLElement | null, artboardEl: HTMLElement | null) => {
      if (!el || !artboardEl) {
        hoveredTargetRef.current = null
        setHoveredId(null)
        setHoveredArtboardId(null)
        setHoveredBox(null)
        setHoveredGuides([])
        return
      }
      if (
        hoveredTargetRef.current?.el === el &&
        hoveredTargetRef.current?.artboardEl === artboardEl
      ) {
        return
      }
      const abId = artboardEl.dataset.artboardId ?? null
      if (!abId) return
      const spec = extractNodeSpec(el, artboardEl, activeZoom)
      const id =
        el.dataset.inspectId ?? `__auto_${el.tagName}_${spec.xDp}_${spec.yDp}`
      hoveredTargetRef.current = { el, artboardEl }
      setHoveredId(id)
      setHoveredArtboardId(abId)
      setHoveredBox({
        x: spec.xDp,
        y: spec.yDp,
        width: spec.widthDp,
        height: spec.heightDp,
        padding: spec.padding,
        label: `${spec.name} · ${spec.widthDp} × ${spec.heightDp} dp`,
      })
      const sel = selectedRef.current
      const usePair =
        sel.box && sel.artboardId === abId && sel.id !== id ? sel.box : null
      setHoveredGuides(computeDistanceGuides(el, artboardEl, activeZoom, usePair, sel.isRoot))
    },
    [activeZoom],
  )

  const setViewportContainerRef = useCallback((el: HTMLElement | null) => {
    viewportRef.current = el
  }, [])

  const setContentRootRef = useCallback((el: HTMLElement | null) => {
    contentRootRef.current = el
  }, [])

  const focusArtboard = useCallback(
    (artboardId: string) => {
      const ab = artboardRefs.current.get(artboardId)
      const vp = viewportRef.current
      const root = contentRootRef.current
      if (!ab || !vp || !root) return

      const vpRect = vp.getBoundingClientRect()
      const currentScale = getScaleFromRoot(root)
      const rootRect = root.getBoundingClientRect()
      const abRect = ab.getBoundingClientRect()

      const localX = (abRect.left - rootRect.left) / currentScale
      const localY = (abRect.top - rootRect.top) / currentScale
      const localW = abRect.width / currentScale
      const localH = abRect.height / currentScale

      // Keep comfortable readable zoom even for tall component sheets
      const fitHeight = Math.min(localH, 860)
      const targetZoom = Math.min(0.95, Math.max(0.7, (vpRect.height - 120) / fitHeight))

      const nextPanX = vpRect.width / 2 - (localX + localW / 2) * targetZoom
      // If sheet is taller than viewport, align near the top comfortably
      const nextPanY =
        localH * targetZoom > vpRect.height - 80
          ? 44 - localY * targetZoom
          : vpRect.height / 2 - (localY + localH / 2) * targetZoom

      setZoom(Math.round(targetZoom * 100) / 100)
      setPan({ x: Math.round(nextPanX), y: Math.round(nextPanY) })
      selectNodeEl(ab, ab, targetZoom)
    },
    [selectNodeEl],
  )

  const focusSection = useCallback((sectionId: string) => {
    const sec = sectionRefs.current.get(sectionId)
    const vp = viewportRef.current
    const root = contentRootRef.current
    if (!sec || !vp || !root) return

    const vpRect = vp.getBoundingClientRect()
    const currentScale = getScaleFromRoot(root)
    const rootRect = root.getBoundingClientRect()
    const secRect = sec.getBoundingClientRect()

    const localX = (secRect.left - rootRect.left) / currentScale
    const localY = (secRect.top - rootRect.top) / currentScale
    const localW = secRect.width / currentScale

    const targetZoom = Math.max(0.45, Math.min(0.78, (vpRect.width - 72) / localW))
    const nextPanX = 36 - localX * targetZoom
    const nextPanY = 28 - localY * targetZoom

    setZoom(Math.round(targetZoom * 100) / 100)
    setPan({ x: Math.round(nextPanX), y: Math.round(nextPanY) })
  }, [])

  const resetView = useCallback(() => {
    setZoom(0.8)
    setPan({ x: 48, y: 36 })
  }, [])

  const fitAllArtboards = useCallback(() => {
    const vp = viewportRef.current
    const root = contentRootRef.current
    if (!vp || !root) return
    const vpRect = vp.getBoundingClientRect()
    const contentW = root.scrollWidth
    const contentH = root.scrollHeight
    if (!contentW || !contentH) return
    const pad = 64
    const nextZoom = Math.max(
      0.22,
      Math.min(0.9, Math.min((vpRect.width - pad) / contentW, (vpRect.height - pad) / contentH)),
    )
    const nextPanX = Math.max(24, (vpRect.width - contentW * nextZoom) / 2)
    const nextPanY = Math.max(24, (vpRect.height - contentH * nextZoom) / 2)
    setZoom(Math.round(nextZoom * 100) / 100)
    setPan({ x: Math.round(nextPanX), y: Math.round(nextPanY) })
  }, [])

  const openDedicatedScreen = useCallback(
    (artboardId: string) => {
      const wasDedicated = focusedArtboardId !== null
      hoveredTargetRef.current = null
      setHoveredId(null)
      setHoveredArtboardId(null)
      setHoveredBox(null)
      setHoveredGuides([])
      selectedRef.current = { id: null, artboardId: null, box: null, isRoot: false }
      setSelectedId(null)
      setSelectedArtboardId(artboardId)
      setSelectedSpec(null)
      setSelectedBox(null)
      setFocusedArtboardId(artboardId)

      try {
        const url = new URL(window.location.href)
        url.searchParams.set('screen', artboardId)
        if (wasDedicated) {
          window.history.replaceState({ screen: artboardId }, '', url.toString())
        } else {
          window.history.pushState({ screen: artboardId }, '', url.toString())
        }
      } catch {
        // Ignore URL errors in non-standard contexts
      }
    },
    [focusedArtboardId],
  )

  const closeDedicatedScreen = useCallback(() => {
    hoveredTargetRef.current = null
    setHoveredId(null)
    setHoveredArtboardId(null)
    setHoveredBox(null)
    setHoveredGuides([])
    setFocusedArtboardId(null)

    try {
      const url = new URL(window.location.href)
      url.searchParams.delete('screen')
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore URL errors
    }
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setFocusedArtboardId(getInitialScreenParam())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <InspectorContext.Provider
      value={{
        zoom,
        setZoom,
        dedicatedZoom,
        setDedicatedZoom,
        focusedArtboardId,
        openDedicatedScreen,
        closeDedicatedScreen,
        pan,
        setPan,
        areaFilter,
        setAreaFilter,
        selectedId,
        selectedArtboardId,
        selectedSpec,
        selectedBox,
        hoveredId,
        hoveredArtboardId,
        hoveredBox,
        hoveredGuides,
        showLayoutBounds,
        setShowLayoutBounds,
        showPaddingGuides,
        setShowPaddingGuides,
        showLayersSidebar,
        setShowLayersSidebar,
        showColorStudio,
        setShowColorStudio,
        extractedColors,
        setExtractedColors,
        colorOverrides,
        activePaletteId,
        applyPredefinedPalette,
        updateColorOverride,
        resetColors,
        canvasTheme,
        setCanvasTheme,
        copiedToast,
        copyValue,
        registerArtboardRef,
        registerSectionRef,
        getArtboardEl,
        selectNodeEl,
        selectById,
        clearSelection,
        hoverNodeEl,
        focusArtboard,
        focusSection,
        resetView,
        setViewportContainerRef,
        fitAllArtboards,
        setContentRootRef,
      }}
    >
      {children}
    </InspectorContext.Provider>
  )
}

export function useInspector() {
  const ctx = useContext(InspectorContext)
  if (!ctx) throw new Error('useInspector must be used within InspectorProvider')
  return ctx
}
