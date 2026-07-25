import { CalendarPlus, ChevronLeft, Sparkles, Timer } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AISubdivideSheet, AddToCalendarSheet, Button, Card, Chip, TaskCheckbox } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { Priority } from '../types'

const priorityLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Mod',
  low: 'Low',
}

const priorityDetailLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Moderate',
  low: 'Low',
}

function formatDueDate(dueDate?: string) {
  if (!dueDate) return 'No due date'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${dueDate}T12:00:00`))
}

export function TaskDetail() {
  const navigate = useNavigate()
  const { taskId = '' } = useParams()
  const { workspaces, toggleTask } = useFocusStore()
  const [aiSheetOpen, setAiSheetOpen] = useState(false)
  const [calendarSheetOpen, setCalendarSheetOpen] = useState(false)

  const taskContext = workspaces
    .flatMap((workspace) => workspace.folders.map((folder) => ({ workspace, folder, task: folder.tasks.find((item) => item.id === taskId) })))
    .find((item) => item.task)

  if (!taskContext?.task) {
    return (
      <section>
        <header className="flex min-h-11 items-center gap-2">
          <button type="button" onClick={() => navigate(-1)} aria-label="Go back" className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-sunken">
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <h1 className="text-title text-ink">Task Detail</h1>
        </header>
        <p className="mt-6 text-body text-ink-2">This task could not be found.</p>
      </section>
    )
  }

  const { task, folder, workspace } = taskContext
  const folderLabel = folder.title.split(' — ')[0]

  return (
    <section aria-label="Task Detail">
      <header className="flex min-h-11 items-center gap-2">
        <button type="button" onClick={() => navigate(-1)} aria-label="Go back" className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sunken">
          <ChevronLeft size={24} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <h1 className="text-title text-ink">Task Detail</h1>
      </header>

      <div className="mt-4 flex items-start gap-1">
        <TaskCheckbox
          checked={task.done}
          onChange={() => toggleTask(task.id)}
          label={task.done ? `Mark ${task.title} as not complete` : `Mark ${task.title} as complete`}
          showLabel={false}
          className="shrink-0 justify-center"
        />
        <div className="min-w-0 flex-1 pt-1.5">
          <h2 className={task.done ? 'text-title text-ink-2 line-through' : 'text-title text-ink'}>{task.title}</h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Chip variant="filter">{task.goalTag ?? '#task'}</Chip>
            <Chip variant={task.priority}>{priorityLabels[task.priority]}</Chip>
          </div>
        </div>
      </div>

      <Card className="mt-4 overflow-hidden p-0">
        <dl className="divide-y divide-line">
          <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5">
            <dt className="text-caption text-ink-3">Due Date</dt>
            <dd className="text-right text-body text-ink">{formatDueDate(task.dueDate)}</dd>
          </div>
          <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5">
            <dt className="text-caption text-ink-3">Priority</dt>
            <dd className="text-right text-body text-ink">{priorityDetailLabels[task.priority]}</dd>
          </div>
          <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5">
            <dt className="text-caption text-ink-3">Workspace</dt>
            <dd className="text-right text-body text-ink">{workspace.title} / {folderLabel}</dd>
          </div>
          <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5">
            <dt className="text-caption text-ink-3">Timer</dt>
            <dd className="text-right text-body text-ink">{task.timerStatus ?? 'Not started'}</dd>
          </div>
          {task.scheduledDate ? (
            <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5">
              <dt className="text-caption text-ink-3">Calendar</dt>
              <dd className="text-right text-body text-ink">{formatDueDate(task.scheduledDate)}</dd>
            </div>
          ) : null}
          <div className="px-4 py-3">
            <dt className="text-caption text-ink-3">Notes</dt>
            <dd className="mt-1 whitespace-pre-wrap text-body text-ink">{task.notes || 'No notes'}</dd>
          </div>
        </dl>
      </Card>

      <div className="mt-3 space-y-3">
        <button
          type="button"
          onClick={() => setAiSheetOpen(true)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-chip bg-primary-tint px-5 text-body font-semibold text-primary transition-colors hover:bg-sunken"
        >
          <Sparkles size={19} strokeWidth={2.2} aria-hidden="true" />
          <span>AI Sub-divide this task</span>
        </button>
        <Button
          fullWidth
          onClick={() => navigate('/focus', { state: { taskId: task.id, taskTitle: task.title } })}
        >
          <Timer size={19} aria-hidden="true" />
          Start Focus Timer
        </Button>
        <Button fullWidth variant="ghost" onClick={() => setCalendarSheetOpen(true)} aria-label="Add to Calendar">
          <CalendarPlus size={19} aria-hidden="true" />
          Add to Calendar
        </Button>
      </div>

      <AISubdivideSheet open={aiSheetOpen} onClose={() => setAiSheetOpen(false)} parentTask={task} />
      <AddToCalendarSheet
        open={calendarSheetOpen}
        onClose={() => setCalendarSheetOpen(false)}
        defaultDate={task.scheduledDate ?? task.dueDate ?? '2026-06-13'}
        linkedTask={task}
      />
    </section>
  )
}
