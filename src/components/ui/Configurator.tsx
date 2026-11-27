import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CATEGORIES,
  getCategory,
  getOption,
} from '../../data/catalog'
import type { CategoryId } from '../../data/catalog'
import { useConfigStore } from '../../store/configStore'

function formatPrice(n: number) {
  if (n === 0) return 'Included'
  return `+$${n.toLocaleString()}`
}

export function Configurator() {
  const selections = useConfigStore((s) => s.selections)
  const activeCategory = useConfigStore((s) => s.activeCategory)
  const setActiveCategory = useConfigStore((s) => s.setActiveCategory)
  const setSelection = useConfigStore((s) => s.setSelection)
  const reset = useConfigStore((s) => s.reset)
  const totalPrice = useConfigStore((s) => s.totalPrice)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [intro, setIntro] = useState(true)
  const [stageEl, setStageEl] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setStageEl(document.querySelector('.app__stage'))
  }, [])

  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 2200)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (activeCategory) setMobileOpen(true)
  }, [activeCategory])

  const total = totalPrice()
  const active = activeCategory ? getCategory(activeCategory) : null

  const summary = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        cat: c,
        opt: getOption(c.id, selections[c.id]),
      })).filter((row) => row.opt.id !== 'none' || row.cat.id === 'wheels'),
    [selections],
  )

  const pickCategory = (id: CategoryId) => {
    setActiveCategory(activeCategory === id ? null : id)
  }

  const overlays =
    stageEl &&
    createPortal(
      <div className="stage-overlays">
        <header className={`brand ${intro ? 'brand--intro' : ''}`}>
          <p className="brand__eyebrow">2023 · Long Bed · Full Cab</p>
          <h1 className="brand__title">TACOMA</h1>
          <p className="brand__sub">Lunar Rock · Build your overland setup</p>
        </header>

        <nav className="rail" aria-label="Part categories">
          {CATEGORIES.map((cat) => {
            const selected = selections[cat.id]
            const opt = getOption(cat.id, selected)
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                className={`rail__btn ${isActive ? 'is-active' : ''}`}
                onClick={() => pickCategory(cat.id)}
              >
                <span className="rail__label">{cat.shortLabel}</span>
                <span className="rail__value">{opt.name}</span>
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? 'Close builder' : 'Open builder'}
        </button>

        <div className="hint">
          <span>Drag to orbit · Scroll to zoom · Click parts to configure</span>
        </div>
      </div>,
      stageEl,
    )

  return (
    <>
      {overlays}

      <aside className={`panel ${mobileOpen ? 'is-open' : ''}`}>
        <div className="panel__head">
          <div>
            <p className="panel__kicker">Configurator</p>
            <h2 className="panel__title">
              {active ? active.label : 'Your Build'}
            </h2>
          </div>
          <button type="button" className="panel__reset" onClick={reset}>
            Reset
          </button>
        </div>

        {active ? (
          <div className="options">
            <button
              type="button"
              className="options__back"
              onClick={() => setActiveCategory(null)}
            >
              ← All categories
            </button>
            <ul className="options__list">
              {active.options.map((opt) => {
                const selected = selections[active.id] === opt.id
                const needsRack =
                  (active.id === 'bedAttachment' && selections.bedRack === 'none') ||
                  (active.id === 'roofAttachment' && selections.roofRack === 'none')
                const disabled = needsRack && opt.id !== 'none'
                return (
                  <li key={opt.id}>
                    <button
                      type="button"
                      className={`option ${selected ? 'is-selected' : ''}`}
                      disabled={disabled}
                      onClick={() => setSelection(active.id, opt.id)}
                    >
                      <div className="option__text">
                        <span className="option__name">{opt.name}</span>
                        <span className="option__desc">
                          {disabled
                            ? 'Install a rack first to mount this.'
                            : opt.description}
                        </span>
                      </div>
                      <span className="option__price">{formatPrice(opt.price)}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : (
          <div className="summary">
            <p className="summary__hint">
              Click a part on the truck or pick a category to start building.
            </p>
            <ul className="summary__list">
              {summary.map(({ cat, opt }) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    className="summary__row"
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <span>{opt.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer className="panel__foot">
          <div>
            <p className="panel__total-label">Estimated add-ons</p>
            <p className="panel__total">${total.toLocaleString()}</p>
          </div>
          <p className="panel__note">Visual build · not a dealer quote</p>
        </footer>
      </aside>
    </>
  )
}
