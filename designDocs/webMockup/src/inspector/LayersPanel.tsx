import { useEffect, useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Component,
  Layers,
  Smartphone,
  Type,
  Square,
  Sparkles,
  Circle,
  MessageSquare,
} from 'lucide-react'
import { useInspector } from './InspectorContext'
import { buildLayerTree } from './measure'
import type { LayerNode, NodeRole, ScreenFlowSection } from './types'

function RoleIcon({ role }: { role: NodeRole }) {
  const size = 12
  switch (role) {
    case 'screen':
      return <Smartphone size={size} color="#0D99FF" />
    case 'text':
      return <Type size={size} color="#A78BFA" />
    case 'icon':
      return <Sparkles size={size} color="#F59E0B" />
    case 'avatar':
      return <Circle size={size} color="#10B981" />
    case 'bubble':
      return <MessageSquare size={size} color="#60A5FA" />
    default:
      return <Square size={size} color="#71717A" />
  }
}

function LayerRow({
  node,
  artboardId,
  depth,
}: {
  node: LayerNode
  artboardId: string
  depth: number
}) {
  const { selectedId, selectedArtboardId, selectById } = useInspector()
  const [expanded, setExpanded] = useState(depth < 2)
  const hasChildren = node.children.length > 0
  const isSelected = selectedArtboardId === artboardId && selectedId === node.id

  return (
    <div>
      <div
        onClick={() => selectById(artboardId, node.id)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          height: 26,
          paddingLeft: 8 + depth * 12,
          paddingRight: 8,
          cursor: 'pointer',
          borderRadius: 5,
          marginLeft: 4,
          marginRight: 4,
          backgroundColor: isSelected ? 'rgba(13, 153, 255, 0.18)' : 'transparent',
          color: isSelected ? '#FFFFFF' : '#D4D4D8',
          fontSize: 11.5,
        }}
      >
        <span
          onClick={(e) => {
            if (!hasChildren) return
            e.stopPropagation()
            setExpanded((v) => !v)
          }}
          style={{
            width: 14,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: hasChildren ? 0.75 : 0,
            flexShrink: 0,
          }}
        >
          {expanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
        </span>
        <span style={{ display: 'inline-flex', flexShrink: 0 }}>
          <RoleIcon role={node.role} />
        </span>
        <span
          style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flex: 1,
          }}
        >
          {node.name}
        </span>
      </div>
      {hasChildren &&
        expanded &&
        node.children.map((child) => (
          <LayerRow
            key={child.id}
            node={child}
            artboardId={artboardId}
            depth={depth + 1}
          />
        ))}
    </div>
  )
}

export function LayersPanel({ sections }: { sections: ScreenFlowSection[] }) {
  const { selectedArtboardId, focusArtboard, focusSection, getArtboardEl } = useInspector()
  const activeArtboardId = selectedArtboardId ?? sections[0]?.artboards[0]?.id ?? null
  const [tab, setTab] = useState<'frames' | 'layers'>('frames')
  const [layerTree, setLayerTree] = useState<LayerNode[]>([])

  const totalFrames = sections.reduce((acc, s) => acc + s.artboards.length, 0)

  useEffect(() => {
    if (!activeArtboardId) {
      setLayerTree([])
      return
    }
    const timer = window.setTimeout(() => {
      const el = getArtboardEl(activeArtboardId)
      if (el) {
        setLayerTree(buildLayerTree(el))
      }
    }, 30)
    return () => window.clearTimeout(timer)
  }, [activeArtboardId, getArtboardEl, sections])

  return (
    <aside
      style={{
        width: 256,
        height: '100%',
        backgroundColor: 'var(--studio-panel)',
        borderRight: '1px solid var(--studio-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {/* Tab Switcher */}
      <div
        style={{
          padding: '8px 10px',
          borderBottom: '1px solid var(--studio-border)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 6,
        }}
      >
        <button
          type="button"
          onClick={() => setTab('frames')}
          style={{
            height: 28,
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            fontSize: 11.5,
            fontWeight: 600,
            backgroundColor: tab === 'frames' ? 'var(--studio-panel-elevated)' : 'transparent',
            color: tab === 'frames' ? '#FFFFFF' : 'var(--studio-text-muted)',
          }}
        >
          <Smartphone size={12} />
          Screens ({totalFrames})
        </button>

        <button
          type="button"
          onClick={() => setTab('layers')}
          style={{
            height: 28,
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            fontSize: 11.5,
            fontWeight: 600,
            backgroundColor: tab === 'layers' ? 'var(--studio-panel-elevated)' : 'transparent',
            color: tab === 'layers' ? '#FFFFFF' : 'var(--studio-text-muted)',
          }}
        >
          <Layers size={12} />
          Layers
        </button>
      </div>

      {/* Tab Body */}
      {tab === 'frames' ? (
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '10px 10px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {sections.map((section) => {
            const isComp = section.area === 'components'
            return (
              <div key={section.id} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <button
                  type="button"
                  onClick={() => focusSection(section.id)}
                  title="Click to jump & fit this flow row"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                    padding: '4px 6px',
                    borderRadius: 5,
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: 0.3,
                      color: isComp ? '#C4B5FD' : 'var(--studio-text-muted)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {section.code} · {section.title}
                  </span>
                </button>

                {section.artboards.map((ab) => {
                  const active = ab.id === activeArtboardId
                  const isSheet = ab.kind === 'component-sheet'
                  return (
                    <button
                      key={ab.id}
                      type="button"
                      onClick={() => focusArtboard(ab.id)}
                      style={{
                        border: 'none',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 6,
                        padding: '6px 8px',
                        borderRadius: 6,
                        cursor: 'pointer',
                        backgroundColor: active ? 'var(--studio-accent-soft)' : 'transparent',
                        color: active ? '#FFFFFF' : '#D4D4D8',
                        fontSize: 12,
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 7,
                          minWidth: 0,
                        }}
                      >
                        {isSheet ? (
                          <Component
                            size={13}
                            color={active ? '#0D99FF' : '#A78BFA'}
                            style={{ flexShrink: 0 }}
                          />
                        ) : (
                          <Smartphone
                            size={13}
                            color={active ? '#0D99FF' : '#71717A'}
                            style={{ flexShrink: 0 }}
                          />
                        )}
                        <span
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {ab.screenName} / {ab.stateName}
                        </span>
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: active ? '#60A5FA' : '#71717A',
                          flexShrink: 0,
                        }}
                      >
                        {ab.theme === 'dark' ? 'DK' : 'LT'}
                      </span>
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      ) : (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              padding: '10px 12px 6px',
              fontSize: 11,
              color: 'var(--studio-text-dim)',
              borderBottom: '1px solid var(--studio-border)',
            }}
          >
            Inspecting: <strong style={{ color: '#E4E4F7' }}>{activeArtboardId}</strong>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', paddingTop: 6, paddingBottom: 16 }}>
            {activeArtboardId &&
              layerTree.map((root) => (
                <LayerRow
                  key={root.id}
                  node={root}
                  artboardId={activeArtboardId}
                  depth={0}
                />
              ))}
          </div>
        </div>
      )}
    </aside>
  )
}
