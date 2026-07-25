import { BriefcaseBusiness, GraduationCap, Layers3, Palette, Sprout, type LucideIcon } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { BottomSheet, Button, Card, ListRow, ScreenHeader } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { WorkspaceTint } from '../types'
import { cn } from '../components/utils'

const workspaceVisuals: Record<WorkspaceTint, { icon: LucideIcon; className: string }> = {
  primary: { icon: GraduationCap, className: 'bg-primary-tint text-primary' },
  low: { icon: Sprout, className: 'bg-priority-low-bg text-priority-low-fg' },
  moderate: { icon: BriefcaseBusiness, className: 'bg-priority-mod-bg text-priority-mod-fg' },
  high: { icon: Palette, className: 'bg-priority-high-bg text-priority-high-fg' },
}

const swatches: Array<{ value: WorkspaceTint; label: string; className: string }> = [
  { value: 'primary', label: 'Sage', className: 'bg-primary-tint' },
  { value: 'moderate', label: 'Warm sand', className: 'bg-priority-mod-bg' },
  { value: 'low', label: 'Soft teal', className: 'bg-priority-low-bg' },
  { value: 'high', label: 'Soft brick', className: 'bg-priority-high-bg' },
]

export function Workspaces() {
  const navigate = useNavigate()
  const { workspaces, addWorkspace } = useFocusStore()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [name, setName] = useState('')
  const [selectedTint, setSelectedTint] = useState<WorkspaceTint>('primary')

  const closeSheet = () => {
    setSheetOpen(false)
    setName('')
    setSelectedTint('primary')
  }

  const createWorkspace = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    addWorkspace(name, selectedTint)
    closeSheet()
  }

  return (
    <section aria-label="Workspaces">
      <ScreenHeader title="Workspaces" onAdd={() => setSheetOpen(true)} addLabel="Add workspace" />

      <div className="mt-5 space-y-3">
        {workspaces.map((workspace) => {
          const folderCount = workspace.folders.length
          const taskCount = workspace.folders.reduce((total, folder) => total + folder.tasks.length, 0)
          const visual = workspaceVisuals[workspace.tint]
          const Icon = visual?.icon ?? Layers3

          return (
            <Card key={workspace.id} className="p-2">
              <ListRow
                title={workspace.title}
                subtitle={`${folderCount} ${folderCount === 1 ? 'folder' : 'folders'} · ${taskCount} ${taskCount === 1 ? 'task' : 'tasks'}`}
                leading={<Icon size={21} strokeWidth={2.2} aria-hidden="true" />}
                leadingClassName={visual?.className ?? 'bg-primary-tint text-primary'}
                onClick={() => navigate(`/workspaces/${workspace.id}`)}
                className="px-2 py-2.5"
              />
            </Card>
          )
        })}
      </div>

      <BottomSheet open={sheetOpen} onClose={closeSheet} title="New Workspace">
        <form onSubmit={createWorkspace}>
          <label htmlFor="workspace-name" className="sr-only">Workspace name</label>
          <input
            id="workspace-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Workspace name…"
            autoComplete="off"
            className="h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
          />

          <fieldset className="mt-5">
            <legend className="text-caption font-semibold text-ink-2">Icon color</legend>
            <div className="mt-3 flex gap-3">
              {swatches.map((swatch) => (
                <button
                  key={swatch.value}
                  type="button"
                  onClick={() => setSelectedTint(swatch.value)}
                  aria-label={`${swatch.label} icon color`}
                  aria-pressed={selectedTint === swatch.value}
                  className={cn(
                    'flex size-11 items-center justify-center rounded-input border-2 transition-shadow',
                    swatch.className,
                    selectedTint === swatch.value ? 'border-primary ring-2 ring-primary-tint' : 'border-transparent',
                  )}
                >
                  <Layers3 size={19} className="text-primary" aria-hidden="true" />
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={closeSheet}>Cancel</Button>
            <Button type="submit" disabled={!name.trim()}>Create</Button>
          </div>
        </form>
      </BottomSheet>
    </section>
  )
}
