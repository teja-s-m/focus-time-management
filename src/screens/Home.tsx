import { CalendarDays, Flame, ListChecks, Soup, Timer } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Avatar, Card, Chip, SectionLabel, StatPill, TaskCheckbox } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { Priority, Task } from '../types'

const TODAY_TASK_IDS = ['send-to-dev', 'read-algorithms', 'style-guide', 'squad-cleanup']

const quickAccess = [
  { title: 'To-Do Lists', detail: '4 workspaces', to: '/workspaces', icon: ListChecks },
  { title: 'Calendar', detail: '2 events today', to: '/calendar', icon: CalendarDays },
  { title: 'Focus Timer', detail: 'Last 25 min', to: '/focus', icon: Timer },
  { title: 'Quick Bites', detail: 'Campus food', to: '/quick-bites', icon: Soup },
]

const priorityLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Mod',
  low: 'Low',
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatFocusTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`
}

function QuickAccessCard({ title, detail, to, icon: Icon }: (typeof quickAccess)[number]) {
  return (
    <Link to={to} className="group block rounded-card" aria-label={`${title}, ${detail}`}>
      <Card
        icon={<Icon size={20} strokeWidth={2.25} aria-hidden="true" />}
        className="h-full min-h-[132px] border border-transparent p-4 transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-line group-hover:shadow-md group-active:translate-y-0"
      >
        <p className="text-body text-ink">{title}</p>
        <p className="mt-1 text-caption text-ink-3">{detail}</p>
      </Card>
    </Link>
  )
}

function HomeTaskRow({ task, onToggle }: { task: Task; onToggle: () => void }) {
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
        className="min-h-[68px] min-w-0 flex-1 rounded-input py-1 pr-1 text-left"
        aria-label={`Open ${task.title}`}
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
          <Chip variant="filter">{task.goalTag}</Chip>
          <Chip variant={task.priority}>{priorityLabels[task.priority]}</Chip>
        </span>
      </button>
    </li>
  )
}

export function Home() {
  const { user, workspaces, toggleTask } = useFocusStore()
  const allTasks = workspaces.flatMap((workspace) => workspace.folders).flatMap((folder) => folder.tasks)
  const todayTasks = TODAY_TASK_IDS.map((taskId) => allTasks.find((task) => task.id === taskId)).filter((task): task is Task => Boolean(task))
  const tasksLeft = todayTasks.filter((task) => !task.done).length

  return (
    <div className="pb-3">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-caption text-ink-2">{getGreeting()} 👋</p>
          <h1 className="mt-1 text-title text-ink">{user.name}</h1>
          <p className="mt-1 text-caption text-ink-3">Friday, June 13 · {tasksLeft} {tasksLeft === 1 ? 'task' : 'tasks'} left</p>
        </div>
        <Link to="/preferences" aria-label="Preferences" className="flex size-11 shrink-0 items-center justify-center rounded-full">
          <Avatar name={user.name} className="!size-10" />
        </Link>
      </header>

      <section className="mt-5 grid grid-cols-3 gap-2" aria-label="Today’s statistics">
        <StatPill stacked value={user.tasksDoneToday} label="Done Today" />
        <StatPill stacked value={formatFocusTime(user.focusMinutesToday)} label="Focus" />
        <StatPill stacked celebration value={`${user.streak}%`} label="Streak" icon={<Flame size={15} fill="currentColor" strokeWidth={1.75} />} />
      </section>

      <section className="mt-6" aria-labelledby="quick-access-title">
        <SectionLabel id="quick-access-title">Quick Access</SectionLabel>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {quickAccess.map((item) => <QuickAccessCard key={item.title} {...item} />)}
        </div>
      </section>

      <section className="mt-6" aria-labelledby="today-tasks-title">
        <SectionLabel id="today-tasks-title">Today’s Tasks</SectionLabel>
        <Card className="mt-3 overflow-hidden p-0">
          <ul className="divide-y divide-line">
            {todayTasks.map((task) => (
              <HomeTaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
            ))}
          </ul>
        </Card>
      </section>
    </div>
  )
}
