import { useEffect, useState } from 'react'
import { BottomSheet } from '../BottomSheet'
import { Button } from '../Button'
import { TaskCheckbox } from '../TaskCheckbox'
import { blockableApps } from './focusOptions'

interface AppBlockingSheetProps {
  open: boolean
  selectedApps: string[]
  onClose: () => void
  onSave: (apps: string[]) => void
}

export function AppBlockingSheet({ open, selectedApps, onClose, onSave }: AppBlockingSheetProps) {
  const [draft, setDraft] = useState<string[]>(selectedApps)

  useEffect(() => {
    if (open) setDraft(selectedApps)
  }, [open, selectedApps])

  const allSelected = draft.length === blockableApps.length
  const toggleApp = (app: string) => {
    setDraft((current) => current.includes(app) ? current.filter((item) => item !== app) : [...current, app])
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Block apps during focus">
      <div className="max-h-[470px] overflow-y-auto rounded-card border border-line bg-surface" role="group" aria-label="Apps to block">
        <div className="flex min-h-12 items-center justify-between border-b border-line px-3">
          <span className="text-body font-semibold text-ink">All Apps</span>
          <TaskCheckbox
            checked={allSelected}
            onChange={() => setDraft(allSelected ? [] : [...blockableApps])}
            label={allSelected ? 'Deselect all apps' : 'Select all apps'}
            showLabel={false}
            className="justify-center"
          />
        </div>
        <ul className="divide-y divide-line">
          {blockableApps.map((app) => {
            const checked = draft.includes(app)
            return (
              <li key={app} className="flex min-h-12 items-center justify-between px-3">
                <span className="text-body text-ink">{app}</span>
                <TaskCheckbox
                  checked={checked}
                  onChange={() => toggleApp(app)}
                  label={checked ? `Allow ${app} during focus` : `Block ${app} during focus`}
                  showLabel={false}
                  className="justify-center"
                />
              </li>
            )
          })}
        </ul>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={() => onSave(draft)}>Save</Button>
      </div>
    </BottomSheet>
  )
}
