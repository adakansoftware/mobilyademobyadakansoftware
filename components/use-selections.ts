'use client'

import { useSyncExternalStore } from 'react'
import { emptySelections, mergeQuotes, normalizeQuantity, quoteKey, readSelections, selectionStorageKey, type QuoteLine, type Selections } from '@/lib/selections'

type Snapshot = Selections & { temporary: boolean }
const initialSnapshot: Snapshot = { ...emptySelections, temporary: false }
let snapshot = initialSnapshot
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

function load() {
  if (snapshot.temporary) return
  try {
    snapshot = { ...readSelections(localStorage.getItem(selectionStorageKey)), temporary: false }
  } catch {
    snapshot = { ...snapshot, temporary: true }
  }
}

function onStorage(event: StorageEvent) {
  if (event.key !== selectionStorageKey && event.key !== null) return
  load()
  notify()
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    load()
    window.addEventListener('storage', onStorage)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

function save(selections: Selections) {
  let temporary = false
  try {
    localStorage.setItem(selectionStorageKey, JSON.stringify({ version: 1, ...selections }))
  } catch {
    temporary = true
  }
  snapshot = { ...selections, temporary }
  notify()
}

const actions = {
  toggleFavorite(slug: string) {
    save({ ...snapshot, favorites: snapshot.favorites.includes(slug) ? snapshot.favorites.filter(item => item !== slug) : [...snapshot.favorites, slug] })
  },
  addQuote(line: QuoteLine) {
    // Repeated clicks do not silently increase quantities; edit them in the list.
    if (snapshot.quotes.some(item => quoteKey(item) === quoteKey(line))) return
    save({ ...snapshot, quotes: [...snapshot.quotes, line] })
  },
  updateQuote(key: string, update: Partial<Pick<QuoteLine, 'finish' | 'quantity'>>) {
    const lines = snapshot.quotes.map(line => quoteKey(line) === key ? { ...line, ...update, quantity: normalizeQuantity(update.quantity ?? line.quantity) } : line)
    save({ ...snapshot, quotes: mergeQuotes(lines) })
  },
  removeQuote(key: string) {
    save({ ...snapshot, quotes: snapshot.quotes.filter(line => quoteKey(line) !== key) })
  },
  clearQuotes() {
    save({ ...snapshot, quotes: [] })
  },
}

export function useSelections() {
  const selections = useSyncExternalStore(subscribe, () => snapshot, () => initialSnapshot)
  return { ...selections, ...actions }
}
