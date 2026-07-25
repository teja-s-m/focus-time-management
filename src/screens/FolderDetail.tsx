import { Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AISubdivideSheet, AddTaskSheet, Card, Chip, ScreenHeader, TaskCheckbox } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { Priority, Task } from '../types'

const priorityLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Mod',
  low: 'Low',
}

function FolderTaskRow({ task, onToggle }: { task: Task; onToggle: () => void }) {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  return (
    <li className="flex min-h-[88px] items-start px-3 py-2">
      <TaskCheckbox
        checked={task.done}
        onChange={onToggle}
        label={task.done ? `Mark ${task.title} as not complete` : `Mark ${task.title} as complete`}
        showLabel={false}
        className="mt-0.5 shrink-0 justify-center"
      />
      <button
        type="button"
        onClick={() => navigate(`/tasks/${task.id}`)}
        aria-label={`Open ${task.title}`}
        className="min-h-[68px] min-w-0 flex-1 rounded-input py-1 pr-1 text-left"
      >
        <motion.span
          className={task.done ? 'block text-body text-ink-2 line-through' : 'block text-body text-ink'}
          initial={false}
          animate={{ opacity: task.done ? 0.72 : 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
        >
          {task.title}
        </motion.span>
        <span className="mt-2 flex flex-wrap items-center gap-2">
          <Chip variant="filter">{task.goalTag ?? '#task'}</Chip>
          <Chip variant={task.priority}>{priorityLabels[task.priority]}</Chip>
        </span>
      </button>
    </li>
  )
}

export function FolderDetail() {
  const { workspaceId = '', folderId = '' } = useParams()
  const { workspaces, toggleTask } = useFocusStore()
  const [addTaskSheetOpen, setAddTaskSheetOpen] = useState(false)
  const [aiSheetOpen, setAiSheetOpen] = useState(false)
  const workspace = workspaces.find((item) => item.id === workspaceId)
  const folder = workspace?.folders.find((item) => item.id === folderId)
  const aiParentTask = folder?.tasks.find((task) => !task.done) ?? folder?.tasks[0]

  if (!workspace || !folder) {
    return (
      <section>
        <ScreenHeader title="Folder" backTo={`/workspaces/${workspaceId}`} backLabel="Back to Workspace" onAdd={() => undefined} addLabel="Add task" />
        <p className="mt-6 text-body text-ink-2">This folder could not be found.</p>
      </section>
    )
  }

  return (
    <section aria-label={`${folder.title} folder`}>
      <ScreenHeader
        title={folder.title}
        backTo={`/workspaces/${workspace.id}`}
        backLabel={`Back to ${workspace.title}`}
        onAdd={() => setAddTaskSheetOpen(true)}
        addLabel="Add task"
      />

      <Card className="mt-5 overflow-hidden p-0">
        {folder.tasks.length ? (
          <ul className="divide-y divide-line">
            {folder.tasks.map((task) => (
              <FolderTaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-body text-ink-2">No tasks yet.</p>
        )}
      </Card>

      <button
        type="button"
        onClick={() => setAiSheetOpen(true)}
        disabled={!aiParentTask}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-chip bg-primary-tint px-5 text-body font-semibold text-primary transition-colors hover:bg-sunken disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-3"
      >
        <Sparkles size={19} strokeWidth={2.2} aria-hidden="true" />
        <span>AI sub-divide task</span>
      </button>

      <AddTaskSheet open={addTaskSheetOpen} onClose={() => setAddTaskSheetOpen(false)} defaultFolderId={folder.id} />
      <AISubdivideSheet open={aiSheetOpen} onClose={() => setAiSheetOpen(false)} parentTask={aiParentTask} />
    </section>
  )
}
