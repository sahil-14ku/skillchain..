"use client"

import { useState, useEffect } from "react"
import { X, Plus, Trash2, Edit2, Check, Tag, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Note } from "@/lib/types"
import { getNotes, saveNote, updateNote, deleteNote } from "@/lib/notes-store"
import { cn } from "@/lib/utils"

interface NotesPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function NotesPanel({ isOpen, onClose }: NotesPanelProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newNote, setNewNote] = useState({ title: "", content: "", tags: "" })

  useEffect(() => {
    if (isOpen) {
      setNotes(getNotes())
    }
  }, [isOpen])

  const handleCreateNote = () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return

    const note = saveNote({
      title: newNote.title,
      content: newNote.content,
      tags: newNote.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    })

    setNotes((prev) => [note, ...prev])
    setNewNote({ title: "", content: "", tags: "" })
    setIsCreating(false)
  }

  const handleUpdateNote = (id: string, updates: Partial<Note>) => {
    const updated = updateNote(id, updates)
    if (updated) {
      setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)))
    }
    setEditingId(null)
  }

  const handleDeleteNote = (id: string) => {
    if (deleteNote(id)) {
      setNotes((prev) => prev.filter((n) => n.id !== id))
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">My Notes</h2>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={() => setIsCreating(true)} className="gap-1">
            <Plus className="w-4 h-4" />
            New Note
          </Button>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Create new note form */}
        {isCreating && (
          <div className="bg-secondary/30 rounded-xl p-4 border border-border space-y-3">
            <Input
              placeholder="Note title..."
              value={newNote.title}
              onChange={(e) => setNewNote((prev) => ({ ...prev, title: e.target.value }))}
              className="font-medium"
            />
            <Textarea
              placeholder="Write your note..."
              value={newNote.content}
              onChange={(e) => setNewNote((prev) => ({ ...prev, content: e.target.value }))}
              rows={4}
            />
            <Input
              placeholder="Tags (comma separated)..."
              value={newNote.tags}
              onChange={(e) => setNewNote((prev) => ({ ...prev, tags: e.target.value }))}
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsCreating(false)
                  setNewNote({ title: "", content: "", tags: "" })
                }}
              >
                Cancel
              </Button>
              <Button size="sm" onClick={handleCreateNote}>
                Save Note
              </Button>
            </div>
          </div>
        )}

        {/* Notes list */}
        {notes.length === 0 && !isCreating ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
              <Edit2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">No notes yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first note to keep track of your learning journey
            </p>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Note
            </Button>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className={cn(
                "bg-secondary/30 rounded-xl p-4 border border-border transition-all",
                editingId === note.id && "ring-2 ring-primary",
              )}
            >
              {editingId === note.id ? (
                <div className="space-y-3">
                  <Input
                    value={note.title}
                    onChange={(e) =>
                      setNotes((prev) => prev.map((n) => (n.id === note.id ? { ...n, title: e.target.value } : n)))
                    }
                    className="font-medium"
                  />
                  <Textarea
                    value={note.content}
                    onChange={(e) =>
                      setNotes((prev) => prev.map((n) => (n.id === note.id ? { ...n, content: e.target.value } : n)))
                    }
                    rows={4}
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={() =>
                        handleUpdateNote(note.id, {
                          title: note.title,
                          content: note.content,
                        })
                      }
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-foreground">{note.title}</h3>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingId(note.id)}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-3">{note.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-primary/10 text-primary rounded-md"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(note.updatedAt)}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
