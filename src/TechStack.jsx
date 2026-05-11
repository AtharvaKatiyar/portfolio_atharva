import React, { useState, useRef, useCallback, useEffect } from 'react'
import ReactDOM from 'react-dom'

// ── Tooltip portal ────────────────────────────────────────────────────────────
function Tooltip({ tech, x, y }) {
  // Clamp x so tooltip stays 16px inside viewport
  const clampedX = Math.min(
    Math.max(x, 16 + 120),           // 120 = half of min-width 240
    window.innerWidth - 16 - 120
  )

  return ReactDOM.createPortal(
    <div
      role="tooltip"
      className="ts-tooltip"
      style={{ left: clampedX, top: y }}
    >
      <div className="ts-tooltip-name-row">
        {tech.icon
          ? <i className={tech.icon} style={{ fontSize: 18 }} aria-hidden="true" />
          : <span className="ts-tooltip-icon-fallback" aria-hidden="true">{tech.name.slice(0,2)}</span>
        }
        <span className="ts-tooltip-name">{tech.name}</span>
      </div>
      <span className="ts-tooltip-badge">{tech.category}</span>
      <p className="ts-tooltip-desc">{tech.description}</p>
    </div>,
    document.body
  )
}

// ── Single tile ───────────────────────────────────────────────────────────────
function Tile({ tech, index, onHover, onLeave, isFiltered }) {
  const tileRef = useRef(null)
  const tooltipIdRef = useRef(`ts-tile-${tech.name.replace(/\s/g, '-')}`)

  function handleEnter() {
    const rect = tileRef.current.getBoundingClientRect()
    onHover({
      tech,
      x: rect.left + rect.width / 2,
      y: rect.top - 12,
    })
  }

  function handleFocus() { handleEnter() }
  function handleBlur()  { onLeave() }

  function handleKeyDown(e) {
    if (e.key === 'Escape') onLeave()
  }

  return (
    <div
      ref={tileRef}
      role="img"
      aria-label={tech.name}
      aria-describedby={tooltipIdRef.current}
      tabIndex={0}
      className="ts-tile"
      style={{
        transitionDelay: `${index * 20}ms`,
        opacity: isFiltered ? 0 : 1,
        transform: isFiltered ? 'scale(0.9)' : 'scale(1)',
        pointerEvents: isFiltered ? 'none' : 'auto',
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={onLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {tech.icon
        ? <i className={tech.icon} aria-hidden="true" />
        : <span className="ts-tile-text-fallback" aria-hidden="true">
            {tech.name.replace(' ', '\n')}
          </span>
      }
    </div>
  )
}

// ── Category filter bar ───────────────────────────────────────────────────────
function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="ts-filter-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`ts-filter-pill${active === cat ? ' ts-filter-pill-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────
export function TechStack({ stack }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [tooltip, setTooltip] = useState(null)

  const categories = ['All', ...Array.from(new Set(stack.map((t) => t.category)))]

  const handleHover = useCallback((data) => setTooltip(data), [])
  const handleLeave = useCallback(() => setTooltip(null), [])

  // Close tooltip on Escape globally
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setTooltip(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onChange={(cat) => { setTooltip(null); setActiveCategory(cat) }}
      />
      <div className="ts-grid">
        {stack.map((tech, i) => {
          const isFiltered = activeCategory !== 'All' && tech.category !== activeCategory
          return (
            <Tile
              key={tech.name}
              tech={tech}
              index={i}
              isFiltered={isFiltered}
              onHover={handleHover}
              onLeave={handleLeave}
            />
          )
        })}
      </div>
      {tooltip && <Tooltip tech={tooltip.tech} x={tooltip.x} y={tooltip.y} />}
    </div>
  )
}
