import { create } from 'zustand'
import {
  DEFAULT_SELECTIONS,
  getOption,
  CATEGORIES,
} from '../data/catalog'
import type { CategoryId } from '../data/catalog'

interface ConfigState {
  selections: Record<CategoryId, string>
  activeCategory: CategoryId | null
  hoveredPart: CategoryId | null
  setSelection: (category: CategoryId, optionId: string) => void
  setActiveCategory: (category: CategoryId | null) => void
  setHoveredPart: (category: CategoryId | null) => void
  totalPrice: () => number
  reset: () => void
}

export const useConfigStore = create<ConfigState>((set, get) => ({
  selections: { ...DEFAULT_SELECTIONS },
  activeCategory: null,
  hoveredPart: null,
  setSelection: (category, optionId) =>
    set((state) => ({
      selections: { ...state.selections, [category]: optionId },
    })),
  setActiveCategory: (category) => set({ activeCategory: category }),
  setHoveredPart: (category) => set({ hoveredPart: category }),
  totalPrice: () => {
    const { selections } = get()
    return CATEGORIES.reduce((sum, cat) => {
      return sum + getOption(cat.id, selections[cat.id]).price
    }, 0)
  },
  reset: () =>
    set({
      selections: { ...DEFAULT_SELECTIONS },
      activeCategory: null,
    }),
}))
