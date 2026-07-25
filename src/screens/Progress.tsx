import { CheckCircle2, ChevronLeft, Clock3 } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Card, Chip, ProgressBar, SectionLabel } from '../components'
import { useFocusStore } from '../store/FocusStore'
import { getGoalTaskStats, normalizeGoalTag } from '../utils/goalProgress'

const swatchClasses = ['bg-primary-tint', 'bg-priority-mod-bg', 'bg-sunken', 'bg-priority-high-bg']

function formatMinutes(totalMinutes: number) {
  const safeMinutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(safeMinutes / 60)
  const minutes = safeMinutes % 60
  if (!hours) return `${minutes}m`
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`
}

export function Progress() {
  const { goals, workspaces, focusSessionLog } = useFocusStore()
  const allTasks = useMemo(
    () => workspaces.flatMap((workspace) => workspace.folders).flatMap((folder) => folder.tasks),
    [workspaces],
  )
  const goalStats = useMemo(
    () => goals.map((goal) => ({ goal, ...getGoalTaskStats(goal, allTasks) })),
    [allTasks, goals],
  )
  const goalTags = useMemo(() => new Set(goals.map((goal) => normalizeGoalTag(goal.hashtag))), [goals])
  const completedTaggedTasks = allTasks.filter((task) => task.done && goalTags.has(normalizeGoalTag(task.goalTag))).length
  const goalsWithCompletedTasks = goalStats.filter((stats) => stats.completed > 0).length
  const totalLoggedFocusMinutes = focusSessionLog.reduce((total, session) => total + session.minutes, 0)

  return (
    <section aria-labelledby="progress-title" className="pb-2">
      <header className="flex min-h-11 items-center gap-2">
        <Link
          to="/goals"
          aria-label="Back to Goals"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sunken"
        >
          <ChevronLeft size={24} strokeWidth={2.25} aria-hidden="true" />
        </Link>
        <h1 id="progress-title" className="text-title text-ink">Progress</h1>
      </header>

      <Card className="mt-4 p-5">
        <h2 className="flex items-center gap-2 text-title text-ink">
          <span>Great momentum!</span>
          <span className="text-accent" aria-label="Celebration">🔥</span>
        </h2>
        <p className="mt-2 text-caption text-ink-2">
          You completed {completedTaggedTasks} {completedTaggedTasks === 1 ? 'task' : 'tasks'} across {goalsWithCompletedTasks} {goalsWithCompletedTasks === 1 ? 'goal' : 'goals'}
        </p>
        <div className="mt-5 grid grid-cols-2 divide-x divide-line rounded-input bg-sunken py-3" aria-label="Progress summary">
          <div className="px-2 text-center">
            <p className="tabular-nums text-body font-semibold text-ink">{completedTaggedTasks}</p>
            <p className="mt-1 text-caption text-ink-2">Tasks</p>
          </div>
          <div className="px-2 text-center">
            <p className="tabular-nums whitespace-nowrap text-body font-semibold text-ink">{formatMinutes(totalLoggedFocusMinutes)}</p>
            <p className="mt-1 text-caption text-ink-2">Focus</p>
          </div>
        </div>
      </Card>

      <section className="mt-6" aria-labelledby="progress-goals-title">
        <SectionLabel id="progress-goals-title">Goals</SectionLabel>
        <div className="mt-3 space-y-3">
          {goalStats.map(({ goal, completed, percent }, index) => {
            const focusMinutes = focusSessionLog
              .filter((session) => normalizeGoalTag(session.goalTag) === normalizeGoalTag(goal.hashtag))
              .reduce((total, session) => total + session.minutes, 0)
            return (
              <Card key={goal.id} className="p-4">
                <div className="flex items-start gap-3">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] text-[21px] ${swatchClasses[index % swatchClasses.length]}`} aria-hidden="true">
                    {goal.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-body font-semibold text-ink">{goal.title}</p>
                    <Chip variant="filter" className="mt-2">{goal.hashtag}</Chip>
                  </div>
                  <span className="tabular-nums shrink-0 text-title text-ink">{percent}%</span>
                </div>
                <ProgressBar value={percent} label={`${goal.title} progress`} className="mt-4" />
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-caption text-ink-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={15} className="text-primary" aria-hidden="true" />
                    <span className="tabular-nums">{formatMinutes(focusMinutes)} focus</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-primary" aria-hidden="true" />
                    <span className="tabular-nums">{completed} {completed === 1 ? 'task' : 'tasks'} done</span>
                  </span>
                </div>
              </Card>
            )
          })}
        </div>
      </section>
    </section>
  )
}
