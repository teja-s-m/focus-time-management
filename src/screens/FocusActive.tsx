import { ChevronLeft, CirclePause, CirclePlay, ListChecks, Square, Waves } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { noiseOptions } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { FocusNoise, FocusSessionConfig } from '../types'

interface FocusActiveRouteState {
  config?: FocusSessionConfig
}

const RING_RADIUS = 100
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return `${minutes}:${remainder.toString().padStart(2, '0')}`
}

export function FocusActive() {
  const navigate = useNavigate()
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { user, workspaces, focusSettings, recordFocusSession } = useFocusStore()
  const routeState = location.state as FocusActiveRouteState | null
  const config: FocusSessionConfig = routeState?.config ?? { ...focusSettings }
  const totalSeconds = config.durationMinutes * 60
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds)
  const [paused, setPaused] = useState(false)
  const [activeNoise, setActiveNoise] = useState<FocusNoise>(config.noise)
  const [soundEnabled, setSoundEnabled] = useState(config.noiseCancellation)
  const endedRef = useRef(false)

  const linkedTask = workspaces
    .flatMap((workspace) => workspace.folders)
    .flatMap((folder) => folder.tasks)
    .find((task) => task.id === config.linkedTaskId)

  const finishSession = (completed: boolean) => {
    if (endedRef.current) return
    endedRef.current = true
    const elapsedSeconds = completed ? totalSeconds : totalSeconds - remainingSeconds
    recordFocusSession(elapsedSeconds, completed, linkedTask?.id)
    navigate('/focus', {
      replace: true,
      state: { taskId: linkedTask?.id, taskTitle: linkedTask?.title, sessionLogged: true },
    })
  }

  useEffect(() => {
    if (paused || remainingSeconds <= 0) return
    const interval = window.setInterval(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [paused, remainingSeconds <= 0])

  useEffect(() => {
    if (remainingSeconds === 0) finishSession(true)
  }, [remainingSeconds])

  const remainingRatio = totalSeconds ? remainingSeconds / totalSeconds : 0
  const ringOffset = RING_CIRCUMFERENCE * (1 - remainingRatio)
  const selectedNoise = noiseOptions.find((option) => option.id === activeNoise) ?? noiseOptions[2]

  return (
    <section aria-labelledby="focus-mode-title" className="pb-3">
      <header className="flex min-h-11 items-center gap-2">
        <button
          type="button"
          onClick={() => finishSession(false)}
          aria-label="End focus session and go back"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sunken"
        >
          <ChevronLeft size={24} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <h1 id="focus-mode-title" className="text-title text-ink">Focus Mode</h1>
        {paused ? <span className="ml-auto rounded-chip bg-sunken px-3 py-1.5 text-chip text-ink-2">Paused</span> : null}
      </header>

      <div className="mx-auto mt-5 size-[246px]" role="timer" aria-label={`${formatTime(remainingSeconds)} remaining`}>
        <svg viewBox="0 0 240 240" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="120" cy="120" r={RING_RADIUS} fill="none" stroke="currentColor" strokeWidth="10" className="text-line" />
          <circle
            cx="120"
            cy="120"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={ringOffset}
            className="text-primary"
            style={{ transition: reduceMotion ? 'none' : 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div className="pointer-events-none relative -mt-[246px] flex size-[246px] flex-col items-center justify-center">
          <span className="tabular-nums text-display text-ink" aria-hidden="true">{formatTime(remainingSeconds)}</span>
          <span className="mt-1 text-caption text-ink-2">remaining</span>
        </div>
      </div>

      <div className="mt-5 flex min-h-14 items-center gap-3 rounded-input border border-line bg-sunken px-4 py-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-surface text-primary" aria-hidden="true">
          <ListChecks size={17} />
        </span>
        <span className="min-w-0 truncate text-body text-ink">{linkedTask?.title ?? 'Open focus session'}</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3" aria-label="Focus controls">
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? 'Resume focus timer' : 'Pause focus timer'}
          className="flex h-12 items-center justify-center gap-2 rounded-button border-[1.5px] border-primary bg-surface px-4 text-body font-semibold text-primary"
        >
          {paused ? <CirclePlay size={19} aria-hidden="true" /> : <CirclePause size={19} aria-hidden="true" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          type="button"
          onClick={() => finishSession(false)}
          className="flex h-12 items-center justify-center gap-2 rounded-button bg-priority-high-bg px-4 text-body font-semibold text-priority-high-fg"
        >
          <Square size={16} fill="currentColor" aria-hidden="true" />
          Stop
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2" aria-label="Session statistics">
        <div className="rounded-input border border-line bg-surface px-2 py-3 text-center">
          <p className="tabular-nums text-body font-semibold text-ink">{Math.min(4, user.pomodorosCompleted + 1)} / 4</p>
          <p className="mt-1 text-caption text-ink-2">Pomodoros</p>
        </div>
        <div className="rounded-input border border-line bg-surface px-2 py-3 text-center">
          <p className="tabular-nums text-body font-semibold text-ink">{config.appBlocking ? config.blockedApps.length : 0}</p>
          <p className="mt-1 text-caption text-ink-2">Apps blocked</p>
        </div>
        <div className="rounded-input border border-line bg-surface px-2 py-3 text-center">
          <p className="tabular-nums text-body font-semibold text-ink">#{user.focusSessions + 1}</p>
          <p className="mt-1 text-caption text-ink-2">Session</p>
        </div>
      </div>

      <div className="mt-5 rounded-card border border-line bg-surface p-4">
        <div className="flex items-center gap-2 text-caption text-ink-2" aria-live="polite">
          <Waves size={16} className="text-primary" aria-hidden="true" />
          <span>{soundEnabled ? selectedNoise.playingLabel : 'Ambient sound off'}</span>
        </div>
        <div className="scrollbar-none mt-3 flex gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Focus sound">
          {noiseOptions.map(({ id, label, icon: Icon }) => {
            const selected = soundEnabled && activeNoise === id
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setActiveNoise(id)
                  setSoundEnabled(true)
                }}
                className={selected
                  ? 'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-chip border border-primary bg-primary px-3.5 text-chip text-[#14181A]'
                  : 'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-chip border border-line bg-sunken px-3.5 text-chip text-ink-2'}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
