import { ChartNoAxesColumnIncreasing, Plus, Target } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Chip, NewGoalSheet, ProgressBar } from '../components'
import { useFocusStore } from '../store/FocusStore'
import { getGoalTaskStats } from '../utils/goalProgress'

const swatchClasses = [
  'bg-primary-tint',
  'bg-priority-mod-bg',
  'bg-sunken',
  'bg-priority-high-bg',
]

export function Goals() {
  const navigate = useNavigate()
  const { goals, workspaces } = useFocusStore()
  const [newGoalOpen, setNewGoalOpen] = useState(false)
  const allTasks = useMemo(
    () => workspaces.flatMap((workspace) => workspace.folders).flatMap((folder) => folder.tasks),
    [workspaces],
  )

  return (
    <section aria-labelledby="goals-title" className="pb-2">
      <header className="flex min-h-11 items-center gap-3">
        <h1 id="goals-title" className="min-w-0 flex-1 text-title text-ink">Goals</h1>
        <button
          type="button"
          onClick={() => navigate('/progress')}
          aria-label="Progress"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary transition-colors hover:bg-sunken"
        >
          <ChartNoAxesColumnIncreasing size={21} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setNewGoalOpen(true)}
          aria-label="Create a new goal"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm transition-colors hover:bg-primary-press active:bg-primary-press"
        >
          <Plus size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </header>

      {goals.length ? (
        <div className="mt-5 space-y-3">
          {goals.map((goal, index) => {
            const percent = getGoalTaskStats(goal, allTasks).percent
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => navigate('/progress', { state: { goalId: goal.id } })}
                aria-label={`View progress for ${goal.title}, ${percent}% complete`}
                className="min-h-[126px] w-full rounded-card bg-surface p-4 text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex items-start gap-3">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] text-[21px] ${swatchClasses[index % swatchClasses.length]}`} aria-hidden="true">
                    {goal.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-semibold text-ink">{goal.title}</span>
                    <Chip variant="filter" className="mt-2">{goal.hashtag}</Chip>
                  </span>
                  <span className="tabular-nums shrink-0 text-title text-ink">{percent}%</span>
                </span>
                <ProgressBar value={percent} label={`${goal.title} progress`} className="mt-4" />
              </button>
            )
          })}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-card bg-primary-tint text-primary" aria-hidden="true">
            <Target size={25} />
          </span>
          <h2 className="mt-4 text-title text-ink">No goals yet</h2>
          <p className="mt-2 max-w-[26ch] text-body text-ink-3">Tap + to create a goal and connect it to your tasks.</p>
        </div>
      )}

      <NewGoalSheet open={newGoalOpen} onClose={() => setNewGoalOpen(false)} />
    </section>
  )
}
