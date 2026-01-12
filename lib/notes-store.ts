import type { Note } from "./types"

const NOTES_KEY = "skillchain_notes"

export function getNotes(): Note[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(NOTES_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveNote(note: Omit<Note, "id" | "createdAt" | "updatedAt">): Note {
  const notes = getNotes()
  const newNote: Note = {
    ...note,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  notes.unshift(newNote)
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
  return newNote
}

export function updateNote(id: string, updates: Partial<Note>): Note | null {
  const notes = getNotes()
  const index = notes.findIndex((n) => n.id === id)
  if (index === -1) return null

  notes[index] = {
    ...notes[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
  return notes[index]
}

export function deleteNote(id: string): boolean {
  const notes = getNotes()
  const filtered = notes.filter((n) => n.id !== id)
  if (filtered.length === notes.length) return false
  localStorage.setItem(NOTES_KEY, JSON.stringify(filtered))
  return true
}
