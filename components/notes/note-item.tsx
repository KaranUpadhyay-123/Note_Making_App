'use client';

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Note {
  id: string
  title: string
  content: string
  created_at: string
  updated_at: string
}

interface NoteItemProps {
  note: Note
  onDelete: () => void
}

export default function NoteItem({ note, onDelete }: NoteItemProps) {
  const formattedDate = new Date(note.updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground truncate">{note.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{note.content}</p>
          <p className="mt-4 text-xs text-muted-foreground">{formattedDate}</p>
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={onDelete}
          className="shrink-0"
        >
          Delete
        </Button>
      </div>
    </Card>
  )
}
