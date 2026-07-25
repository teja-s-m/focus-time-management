import { AudioLines, ChevronDown, Moon, Play, Search, ShieldOff } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppBlockingSheet, Button, Card, Chip, Toggle, focusDurations, noiseOptions } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { FocusNoise, FocusSessionConfig, Priority, Task } from '../types'

interface FocusSetupRouteState {
  taskId?: string
  taskTitle?: string
  sessionLogged?: boolean
}

const priorityLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Mod',
  low: 'Low',
}

function SettingRow({
  icon: Icon,
  title,
  detail,
  checked,
  onChange,
  onOpen,
}: {
  icon: typeof ShieldOff
  title: string
  detail?: string
  checked: boolean
  onChange: (checked: boolean) => void
  onOpen?: () => void
}) {
  return (
    <div className="flex min-h-[64px] items-center gap-3 px-4 py-2">
      <button
        type="button"
        onClick={onOpen}
        disabled={!onOpen}
        className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-input text-left disabled:cursor-default"
        aria-label={onOpen ? `Configure ${title}` : undefined}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary-tint text-primary" aria-hidden="true">
          <Icon size={19} />
        </span>
        <span className="min-w-0">
          <span className="block text-body text-ink">{title}</span>
          {detail ? <span className="mt-0.5 block text-caption text-ink-3">{detail}</span> : null}
        </span>
      </button>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  )
}

export function FocusTimer() {
  const navigate = useNavigate()
  const location = useLocation()
  const routeState = location.state as FocusSetupRouteState | null
  const { workspaces, preferences, updateFocusSettings } = useFocusStore()
  const [duration, setDuration] = useState<(typeof focusDurations)[number]>(preferences.defaultSessionMinutes)
  const [linkedTaskId, setLinkedTaskId] = useState(routeState?.taskId ?? '')
  const [taskPickerOpen, setTaskPickerOpen] = useState(false)
  const [taskSearch, setTaskSearch] = useState('')
  const [appBlocking, setAppBlocking] = useState(preferences.autoAppBlock)
  const [blockedApps, setBlockedApps] = useState(preferences.blockedApps)
  const [blockingSheetOpen, setBlockingSheetOpen] = useState(false)
  const [doNotDisturb, setDoNotDisturb] = useState(false)
  const [noiseCancellation, setNoiseCancellation] = useState(false)
  const [noise, setNoise] = useState<FocusNoise>(preferences.defaultNoise)
  const [showLogged, setShowLogged] = useState(Boolean(routeState?.sessionLogged))

  const incompleteTasks = useMemo(
    () => workspaces.flatMap((workspace) => workspace.folders.flatMap((folder) =>
      folder.tasks.filter((task) => !task.done).map((task) => ({
        task,
        context: `${workspace.title} / ${folder.title}`,
      })),
    )),
    [workspaces],
  )

  const filteredTasks = useMemo(() => {
    const query = taskSearch.trim().toLocaleLowerCase()
    if (!query) return incompleteTasks
    return incompleteTasks.filter(({ task, context }) =>
      `${task.title} ${task.goalTag ?? ''} ${context}`.toLocaleLowerCase().includes(query),
    )
  }, [incompleteTasks, taskSearch])

  const linkedTask = incompleteTasks.find(({ task }) => task.id === linkedTaskId)?.task

  useEffect(() => {
    if (routeState?.taskId) setLinkedTaskId(routeState.taskId)
  }, [routeState?.taskId])

  useEffect(() => {
    if (!showLogged) return
    const timeout = window.setTimeout(() => setShowLogged(false), 2600)
    return () => window.clearTimeout(timeout)
  }, [showLogged])

  const openBlockingPicker = () => {
    setAppBlocking(true)
    setBlockingSheetOpen(true)
  }

  const startSession = () => {
    const config: FocusSessionConfig = {
      durationMinutes: duration,
      linkedTaskId: linkedTask?.id,
      appBlocking,
      blockedApps,
      doNotDisturb,
      noiseCancellation,
      noise,
    }
    updateFocusSettings({ durationMinutes: duration, appBlocking, blockedApps, doNotDisturb, noiseCancellation, noise })
    navigate('/focus/active', { state: { config } })
  }

  return (
    <section aria-labelledby="focus-timer-title" className="pb-2">
      <header className="flex min-h-11 items-center">
        <h1 id="focus-timer-title" className="text-title text-ink">Focus Timer</h1>
      </header>

      {showLogged ? (
        <div role="status" className="mt-2 rounded-input border border-success bg-surface px-4 py-3 text-body font-semibold text-success shadow-sm">
          Session logged
        </div>
      ) : null}

      <div className="mx-auto mt-4 flex size-[174px] flex-col items-center justify-center rounded-full bg-primary-tint shadow-sm" aria-label={`${duration} minute timer preview`}>
        <span className="tabular-nums text-display text-primary">{duration}:00</span>
        <span className="mt-1 text-section-label text-ink-3">Pomodoro</span>
      </div>

      <div className="relative mt-5">
        <p className="text-caption text-ink-3">Linked to:</p>
        <button
          type="button"
          onClick={() => setTaskPickerOpen((open) => !open)}
          aria-haspopup="listbox"
          aria-expanded={taskPickerOpen}
          aria-label={linkedTask ? `Linked task ${linkedTask.title}. Change task` : 'Link a task'}
          className="mt-2 flex min-h-12 w-full items-center justify-between gap-3 rounded-input bg-sunken px-4 text-left"
        >
          {linkedTask ? (
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <span className="truncate text-body font-semibold text-ink">{linkedTask.title}</span>
              <Chip variant={linkedTask.priority} className="shrink-0">{priorityLabels[linkedTask.priority]}</Chip>
            </span>
          ) : <span className="text-body text-ink-2">Link a task…</span>}
          <ChevronDown size={18} className="shrink-0 text-ink-3" aria-hidden="true" />
        </button>

        {taskPickerOpen ? (
          <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-card border border-line bg-surface shadow-md" aria-label="Incomplete tasks">
            <div className="relative border-b border-line p-2">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-3" size={17} aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={taskSearch}
                onChange={(event) => setTaskSearch(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') event.preventDefault() }}
                placeholder="Search tasks"
                aria-label="Search tasks"
                className="h-11 w-full rounded-input bg-sunken pl-10 pr-3 text-body text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="max-h-64 overflow-y-auto p-1">
              {filteredTasks.length ? filteredTasks.map(({ task, context }) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => {
                    setLinkedTaskId(task.id)
                    setTaskPickerOpen(false)
                    setTaskSearch('')
                  }}
                  aria-label={`Link ${task.title}, ${priorityLabels[task.priority]}`}
                  className="min-h-[72px] w-full rounded-input px-3 py-2 text-left hover:bg-sunken"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-body text-ink">{task.title}</span>
                    <Chip variant={task.priority} className="shrink-0">{priorityLabels[task.priority]}</Chip>
                  </span>
                  <span className="mt-1 block truncate text-caption text-ink-3">{context} · {task.goalTag ?? '#task'}</span>
                </button>
              )) : <p className="px-3 py-5 text-center text-body text-ink-3">No incomplete tasks</p>}
            </div>
          </div>
        ) : null}
      </div>

      <fieldset className="mt-5">
        <legend className="text-caption font-semibold text-ink-2">Session length</legend>
        <div className="mt-2 grid grid-cols-4 gap-1 rounded-button bg-sunken p-1" role="radiogroup" aria-label="Session length">
          {focusDurations.map((minutes) => (
            <button
              key={minutes}
              type="button"
              role="radio"
              aria-checked={duration === minutes}
              onClick={() => setDuration(minutes)}
              className={duration === minutes
                ? 'min-h-11 rounded-input bg-primary px-1 text-chip text-white'
                : 'min-h-11 rounded-input px-1 text-chip text-ink-2'}
            >
              {minutes}min
            </button>
          ))}
        </div>
      </fieldset>

      <Card className="mt-5 divide-y divide-line p-0">
        <SettingRow
          icon={ShieldOff}
          title="App Blocking"
          detail={appBlocking ? `${blockedApps.length} ${blockedApps.length === 1 ? 'app' : 'apps'} blocked` : undefined}
          checked={appBlocking}
          onOpen={openBlockingPicker}
          onChange={(checked) => {
            setAppBlocking(checked)
            if (checked) setBlockingSheetOpen(true)
          }}
        />
        <SettingRow icon={Moon} title="Do Not Disturb" checked={doNotDisturb} onChange={setDoNotDisturb} />
        <SettingRow icon={AudioLines} title="Noise Cancellation" checked={noiseCancellation} onChange={setNoiseCancellation} />
      </Card>

      {noiseCancellation ? (
        <fieldset className="mt-4">
          <legend className="text-caption font-semibold text-ink-2">Background sound</legend>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Background sound">
            {noiseOptions.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={noise === id}
                onClick={() => setNoise(id)}
                className={noise === id
                  ? 'inline-flex min-h-11 items-center gap-1.5 rounded-chip border border-primary bg-primary px-3.5 text-chip text-white'
                  : 'inline-flex min-h-11 items-center gap-1.5 rounded-chip border border-line bg-sunken px-3.5 text-chip text-ink-2'}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <Button fullWidth className="mt-6" onClick={startSession}>
        <Play size={18} fill="currentColor" aria-hidden="true" />
        Start Focus Session
      </Button>

      <AppBlockingSheet
        open={blockingSheetOpen}
        selectedApps={blockedApps}
        onClose={() => setBlockingSheetOpen(false)}
        onSave={(apps) => {
          setBlockedApps(apps)
          setAppBlocking(apps.length > 0)
          setBlockingSheetOpen(false)
        }}
      />
    </section>
  )
}
