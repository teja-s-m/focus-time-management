import { Check, Folder, FolderPlus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, ListRow, ScreenHeader } from '../components'
import { useFocusStore } from '../store/FocusStore'

export function WorkspaceDetail() {
  const navigate = useNavigate()
  const { workspaceId = '' } = useParams()
  const { workspaces, addFolder, renameFolder } = useFocusStore()
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null)
  const workspace = workspaces.find((item) => item.id === workspaceId)

  const createFolder = () => {
    if (!workspace) return
    const folderId = addFolder(workspace.id)
    setEditingFolderId(folderId)
  }

  if (!workspace) {
    return (
      <section>
        <ScreenHeader title="Workspace" backTo="/workspaces" backLabel="Back to Workspaces" onAdd={() => undefined} addLabel="Add folder" />
        <p className="mt-6 text-body text-ink-2">This workspace could not be found.</p>
      </section>
    )
  }

  return (
    <section aria-label={`${workspace.title} workspace`}>
      <ScreenHeader
        title={workspace.title}
        backTo="/workspaces"
        backLabel="Back to Workspaces"
        onAdd={createFolder}
        addLabel="Add folder"
      />

      <div className="mt-5 space-y-3">
        {workspace.folders.map((folder) => (
          <Card key={folder.id} className="p-2">
            {editingFolderId === folder.id ? (
              <div className="flex min-h-[60px] items-center gap-3 px-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-primary-tint text-primary">
                  <Folder size={20} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <label htmlFor={`folder-name-${folder.id}`} className="sr-only">Folder name</label>
                <input
                  id={`folder-name-${folder.id}`}
                  autoFocus
                  value={folder.title}
                  onFocus={(event) => event.currentTarget.select()}
                  onChange={(event) => renameFolder(workspace.id, folder.id, event.target.value)}
                  onBlur={() => {
                    if (!folder.title.trim()) renameFolder(workspace.id, folder.id, 'New Folder')
                    setEditingFolderId(null)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') event.currentTarget.blur()
                    if (event.key === 'Escape') event.currentTarget.blur()
                  }}
                  className="h-11 min-w-0 flex-1 rounded-input bg-sunken px-3 text-body font-semibold text-ink outline-none ring-primary focus:ring-2"
                />
                <button
                  type="button"
                  aria-label="Save folder name"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    if (!folder.title.trim()) renameFolder(workspace.id, folder.id, 'New Folder')
                    setEditingFolderId(null)
                  }}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-primary-tint"
                >
                  <Check size={20} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <ListRow
                title={folder.title}
                subtitle={`${folder.tasks.length} ${folder.tasks.length === 1 ? 'task' : 'tasks'}`}
                leading={<Folder size={20} strokeWidth={2.2} aria-hidden="true" />}
                onClick={() => navigate(`/workspaces/${workspace.id}/folders/${folder.id}`)}
                className="px-2 py-2.5"
              />
            )}
          </Card>
        ))}
      </div>

      <button
        type="button"
        onClick={createFolder}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-button border border-dashed border-line text-body text-ink-2 transition-colors hover:bg-sunken"
      >
        <FolderPlus size={19} aria-hidden="true" />
        <span>Add Folder</span>
      </button>
    </section>
  )
}
