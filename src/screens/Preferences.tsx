import { Check, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { AppBlockingSheet, Avatar, BottomSheet, Card, SectionLabel, Toggle } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { AutoMoveUnchecked, FocusNoise, PreferenceFontSize, Priority } from '../types'

type PickerKey = 'session' | 'noise' | 'priority' | 'reminder' | 'autoMove' | 'fontSize'

interface PickerOption {
  value: string
  label: string
}

const pickerOptions: Record<PickerKey, PickerOption[]> = {
  session: [15, 25, 45, 60].map((minutes) => ({ value: String(minutes), label: `${minutes} min Pomodoro` })),
  noise: [
    { value: 'ocean', label: 'Ocean' },
    { value: 'rain', label: 'Rain' },
    { value: 'white', label: 'White noise' },
    { value: 'brown', label: 'Brown noise' },
    { value: 'pink', label: 'Pink noise' },
    { value: 'lofi', label: 'Lofi' },
    { value: 'music', label: 'Music' },
  ],
  priority: [
    { value: 'low', label: 'Low' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'high', label: 'High' },
  ],
  reminder: [
    { value: '20:00', label: '8:00 PM' },
    { value: '21:00', label: '9:00 PM' },
    { value: '22:00', label: '10:00 PM' },
    { value: '23:00', label: '11:00 PM' },
  ],
  autoMove: [
    { value: 'ask', label: 'Ask me' },
    { value: 'always', label: 'Always' },
    { value: 'never', label: 'Never' },
  ],
  fontSize: [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ],
}

const pickerTitles: Record<PickerKey, string> = {
  session: 'Default session',
  noise: 'Default noise',
  priority: 'Default priority',
  reminder: 'End-of-day reminder',
  autoMove: 'Auto-move unchecked',
  fontSize: 'Font size',
}

const noiseLabels: Record<FocusNoise, string> = {
  ocean: 'Ocean', rain: 'Rain', white: 'White noise', brown: 'Brown noise', pink: 'Pink noise', lofi: 'Lofi', music: 'Music',
}

const priorityLabels: Record<Priority, string> = { low: 'Low', moderate: 'Moderate', high: 'High' }
const autoMoveLabels: Record<AutoMoveUnchecked, string> = { ask: 'Ask me', always: 'Always', never: 'Never' }
const fontSizeLabels: Record<PreferenceFontSize, string> = { small: 'Small', medium: 'Medium', large: 'Large' }
const reminderLabels: Record<string, string> = { '20:00': '8:00 PM', '21:00': '9:00 PM', '22:00': '10:00 PM', '23:00': '11:00 PM' }

function ValueRow({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label}, ${value}`}
      className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-2 text-left hover:bg-sunken"
    >
      <span className="text-body text-ink">{label}</span>
      <span className="flex min-w-0 items-center gap-1 text-body text-ink-2">
        <span className="truncate">{value}</span>
        <ChevronRight size={17} className="shrink-0 text-ink-3" aria-hidden="true" />
      </span>
    </button>
  )
}

export function Preferences() {
  const { user, preferences, updatePreferences } = useFocusStore()
  const [picker, setPicker] = useState<PickerKey | null>(null)
  const [blockingSheetOpen, setBlockingSheetOpen] = useState(false)

  const currentPickerValue = picker === 'session' ? String(preferences.defaultSessionMinutes)
    : picker === 'noise' ? preferences.defaultNoise
      : picker === 'priority' ? preferences.defaultPriority
        : picker === 'reminder' ? preferences.endOfDayReminder
          : picker === 'autoMove' ? preferences.autoMoveUnchecked
            : preferences.fontSize

  const selectValue = (value: string) => {
    if (picker === 'session') updatePreferences({ defaultSessionMinutes: Number(value) as 15 | 25 | 45 | 60 })
    if (picker === 'noise') updatePreferences({ defaultNoise: value as FocusNoise })
    if (picker === 'priority') updatePreferences({ defaultPriority: value as Priority })
    if (picker === 'reminder') updatePreferences({ endOfDayReminder: value })
    if (picker === 'autoMove') updatePreferences({ autoMoveUnchecked: value as AutoMoveUnchecked })
    if (picker === 'fontSize') updatePreferences({ fontSize: value as PreferenceFontSize })
    setPicker(null)
  }

  return (
    <section aria-labelledby="preferences-title" className="pb-2">
      <header className="flex min-h-11 items-center">
        <h1 id="preferences-title" className="text-title text-ink">My Preferences</h1>
      </header>

      <Card className="mt-4 flex items-center gap-3 p-4">
        <Avatar name={user.name} size="lg" />
        <div className="min-w-0">
          <p className="truncate text-body font-semibold text-ink">{user.name}</p>
          <p className="mt-1 truncate text-caption text-ink-3">{user.email}</p>
        </div>
      </Card>

      <section className="mt-6" aria-labelledby="focus-defaults-title">
        <SectionLabel id="focus-defaults-title">Focus Defaults</SectionLabel>
        <Card className="mt-3 divide-y divide-line overflow-hidden p-0">
          <ValueRow label="Default session" value={`${preferences.defaultSessionMinutes} min Pomodoro`} onClick={() => setPicker('session')} />
          <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-2">
            <span className="text-body text-ink">Auto app block</span>
            <Toggle checked={preferences.autoAppBlock} onChange={(checked) => updatePreferences({ autoAppBlock: checked })} label="Auto app block" />
          </div>
          <ValueRow
            label="Blocked apps"
            value={`${preferences.blockedApps.length} ${preferences.blockedApps.length === 1 ? 'app' : 'apps'}`}
            onClick={() => setBlockingSheetOpen(true)}
          />
          <ValueRow label="Default noise" value={noiseLabels[preferences.defaultNoise]} onClick={() => setPicker('noise')} />
        </Card>
      </section>

      <section className="mt-6" aria-labelledby="task-defaults-title">
        <SectionLabel id="task-defaults-title">Task Defaults</SectionLabel>
        <Card className="mt-3 divide-y divide-line overflow-hidden p-0">
          <ValueRow label="Default priority" value={priorityLabels[preferences.defaultPriority]} onClick={() => setPicker('priority')} />
          <ValueRow label="End-of-day reminder" value={reminderLabels[preferences.endOfDayReminder] ?? preferences.endOfDayReminder} onClick={() => setPicker('reminder')} />
          <ValueRow label="Auto-move unchecked" value={autoMoveLabels[preferences.autoMoveUnchecked]} onClick={() => setPicker('autoMove')} />
        </Card>
      </section>

      <section className="mt-6" aria-labelledby="appearance-title">
        <SectionLabel id="appearance-title">Appearance</SectionLabel>
        <Card className="mt-3 divide-y divide-line overflow-hidden p-0">
          <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-2">
            <span className="text-body text-ink">Theme</span>
            <span className="text-right text-body text-ink-2">Warm Sage (default)</span>
          </div>
          <ValueRow label="Font size" value={fontSizeLabels[preferences.fontSize]} onClick={() => setPicker('fontSize')} />
        </Card>
      </section>

      <BottomSheet open={Boolean(picker)} onClose={() => setPicker(null)} title={picker ? pickerTitles[picker] : 'Preference'}>
        {picker ? (
          <div className="overflow-hidden rounded-card border border-line bg-surface" role="radiogroup" aria-label={pickerTitles[picker]}>
            {pickerOptions[picker].map((option) => {
              const selected = option.value === currentPickerValue
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => selectValue(option.value)}
                  className="flex min-h-12 w-full items-center justify-between border-b border-line px-4 py-2 text-left text-body text-ink last:border-b-0 hover:bg-sunken"
                >
                  <span>{option.label}</span>
                  {selected ? <Check size={19} className="text-primary" aria-hidden="true" /> : null}
                </button>
              )
            })}
          </div>
        ) : null}
      </BottomSheet>

      <AppBlockingSheet
        open={blockingSheetOpen}
        selectedApps={preferences.blockedApps}
        onClose={() => setBlockingSheetOpen(false)}
        onSave={(apps) => {
          updatePreferences({ blockedApps: apps })
          setBlockingSheetOpen(false)
        }}
      />
    </section>
  )
}
