import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { initialFocusState } from '../data/mockData'
import type { FocusSettings, FocusState, NewCalendarEventInput, NewGoalInput, NewTaskInput, SubTaskInput, Task, UserPreferences, WorkspaceTint } from '../types'

const STORAGE_KEY = 'focus-app-state-v8'
const LEGACY_STORAGE_KEYS = ['focus-app-state-v7', 'focus-app-state-v6', 'focus-app-state-v5', 'focus-app-state-v4', 'focus-app-state-v3']

interface FocusStoreValue extends FocusState {
  toggleTask: (taskId: string) => void
  updateTask: (taskId: string, updates: Partial<Omit<Task, 'id'>>) => void
  addWorkspace: (title: string, tint: WorkspaceTint) => string
  addFolder: (workspaceId: string) => string
  renameFolder: (workspaceId: string, folderId: string, title: string) => void
  addTask: (input: NewTaskInput) => string
  addSubtasks: (parentTaskId: string, subtasks: SubTaskInput[]) => string[]
  addCalendarEvent: (input: NewCalendarEventInput) => string
  addGoal: (input: NewGoalInput) => string
  setGoalProgress: (goalId: string, percent: number) => void
  updateFocusSettings: (updates: Partial<FocusSettings>) => void
  updatePreferences: (updates: Partial<UserPreferences>) => void
  recordFocusSession: (elapsedSeconds: number, completed: boolean, taskId?: string) => void
  resetData: () => void
}

const FocusStoreContext = createContext<FocusStoreValue | null>(null)

function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

function normalizeHashtag(value: string) {
  return `#${value.trim().replace(/^#+/, '').replace(/\s+/g, '').toLocaleLowerCase()}`
}

function loadState(): FocusState {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
      ?? LEGACY_STORAGE_KEYS.map((key) => window.localStorage.getItem(key)).find(Boolean)
    if (!saved) return initialFocusState

    const parsed = JSON.parse(saved) as FocusState
    const savedPreferences = parsed.preferences
      ?? {
        ...initialFocusState.preferences,
        defaultSessionMinutes: parsed.focusSettings?.durationMinutes ?? initialFocusState.preferences.defaultSessionMinutes,
        autoAppBlock: parsed.focusSettings?.appBlocking ?? initialFocusState.preferences.autoAppBlock,
        blockedApps: parsed.focusSettings?.blockedApps ?? initialFocusState.preferences.blockedApps,
        defaultNoise: parsed.focusSettings?.noise ?? initialFocusState.preferences.defaultNoise,
      }
    const savedEventIds = new Set((parsed.events ?? []).map((event) => event.id))
    const missingSeedEvents = initialFocusState.events.filter((event) => !savedEventIds.has(event.id))
    return {
      ...parsed,
      user: { ...initialFocusState.user, ...parsed.user },
      workspaces: parsed.workspaces.map((workspace) => ({
        ...workspace,
        folders: workspace.folders.map((folder) => ({
          ...folder,
          tasks: folder.tasks.map((task) => task.goalTag === '#readgoal' ? { ...task, goalTag: '#readinggoal' } : task),
        })),
      })),
      goals: (parsed.goals ?? initialFocusState.goals).map((goal) => goal.hashtag === '#readgoal' ? { ...goal, hashtag: '#readinggoal' } : goal),
      events: [...(parsed.events ?? []), ...missingSeedEvents],
      focusSettings: {
        ...initialFocusState.focusSettings,
        ...(parsed.focusSettings ?? {}),
        blockedApps: parsed.focusSettings?.blockedApps ?? initialFocusState.focusSettings.blockedApps,
      },
      focusSessionLog: (parsed.focusSessionLog ?? []).map((session) => session.goalTag === '#readgoal' ? { ...session, goalTag: '#readinggoal' } : session),
      preferences: { ...initialFocusState.preferences, ...savedPreferences },
    }
  } catch {
    return initialFocusState
  }
}

function updateTaskInState(state: FocusState, taskId: string, updates: Partial<Omit<Task, 'id'>>): FocusState {
  return {
    ...state,
    workspaces: state.workspaces.map((workspace) => ({
      ...workspace,
      folders: workspace.folders.map((folder) => ({
        ...folder,
        tasks: folder.tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task)),
      })),
    })),
  }
}

export function FocusStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FocusState>(loadState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo<FocusStoreValue>(
    () => ({
      ...state,
      toggleTask: (taskId) => {
        setState((current) => {
          const task = current.workspaces.flatMap((workspace) => workspace.folders).flatMap((folder) => folder.tasks).find((item) => item.id === taskId)
          if (!task) return current

          const next = updateTaskInState(current, taskId, { done: !task.done })
          return {
            ...next,
            user: {
              ...next.user,
              tasksDoneToday: Math.max(0, next.user.tasksDoneToday + (task.done ? -1 : 1)),
            },
          }
        })
      },
      updateTask: (taskId, updates) => setState((current) => updateTaskInState(current, taskId, updates)),
      addWorkspace: (title, tint) => {
        const workspaceId = createId('workspace')
        setState((current) => ({
          ...current,
          workspaces: [
            ...current.workspaces,
            { id: workspaceId, title: title.trim(), emoji: '🗂️', tint, folders: [] },
          ],
        }))
        return workspaceId
      },
      addFolder: (workspaceId) => {
        const folderId = createId('folder')
        setState((current) => ({
          ...current,
          workspaces: current.workspaces.map((workspace) =>
            workspace.id === workspaceId
              ? {
                  ...workspace,
                  folders: [...workspace.folders, { id: folderId, title: 'New Folder', emoji: '📁', tasks: [] }],
                }
              : workspace,
          ),
        }))
        return folderId
      },
      renameFolder: (workspaceId, folderId, title) => {
        setState((current) => ({
          ...current,
          workspaces: current.workspaces.map((workspace) =>
            workspace.id === workspaceId
              ? {
                  ...workspace,
                  folders: workspace.folders.map((folder) => (folder.id === folderId ? { ...folder, title } : folder)),
                }
              : workspace,
          ),
        }))
      },
      addTask: (input) => {
        const taskId = createId('task')
        setState((current) => ({
          ...current,
          workspaces: current.workspaces.map((workspace) => ({
            ...workspace,
            folders: workspace.folders.map((folder) =>
              folder.id === input.folderId
                ? {
                    ...folder,
                    tasks: [
                      ...folder.tasks,
                      {
                        id: taskId,
                        title: input.title.trim(),
                        priority: input.priority,
                        goalTag: input.goalTag?.trim() || undefined,
                        done: false,
                        timerStatus: 'Not started',
                      },
                    ],
                  }
                : folder,
            ),
          })),
        }))
        return taskId
      },
      addSubtasks: (parentTaskId, subtasks) => {
        const entries = subtasks.map((subtask) => ({ id: createId('subtask'), ...subtask }))
        setState((current) => ({
          ...current,
          workspaces: current.workspaces.map((workspace) => ({
            ...workspace,
            folders: workspace.folders.map((folder) => {
              const parentTask = folder.tasks.find((task) => task.id === parentTaskId)
              if (!parentTask) return folder

              return {
                ...folder,
                tasks: [
                  ...folder.tasks,
                  ...entries.map((entry) => ({
                    id: entry.id,
                    title: entry.title,
                    priority: parentTask.priority,
                    goalTag: parentTask.goalTag,
                    done: false,
                    dueDate: parentTask.dueDate,
                    timerStatus: 'Not started',
                    estimatedMinutes: entry.durationMinutes,
                    parentTaskId,
                  })),
                ],
              }
            }),
          })),
        }))
        return entries.map((entry) => entry.id)
      },
      addCalendarEvent: (input) => {
        const eventId = createId('event')
        const hasTime = Boolean(input.startTime)
        const start = hasTime ? `${input.date}T${input.startTime}:00` : input.date
        const end = hasTime && input.endTime ? `${input.date}T${input.endTime}:00` : undefined

        setState((current) => ({
          ...current,
          events: [
            ...current.events,
            {
              id: eventId,
              title: input.title.trim(),
              start,
              end,
              color: 'primary',
              allDay: !hasTime,
              notes: input.notes?.trim() || undefined,
              linkedTaskId: input.linkedTaskId,
            },
          ],
          workspaces: current.workspaces.map((workspace) => ({
            ...workspace,
            folders: workspace.folders.map((folder) => ({
              ...folder,
              tasks: folder.tasks.map((task) =>
                task.id === input.linkedTaskId
                  ? { ...task, calendarEventId: eventId, scheduledDate: input.date }
                  : task,
              ),
            })),
          })),
        }))
        return eventId
      },
      addGoal: (input) => {
        const goalId = createId('goal')
        setState((current) => ({
          ...current,
          goals: [
            ...current.goals,
            {
              id: goalId,
              title: input.title.trim(),
              hashtag: normalizeHashtag(input.hashtag),
              emoji: input.emoji,
              percent: 0,
            },
          ],
        }))
        return goalId
      },
      setGoalProgress: (goalId, percent) => {
        const safePercent = Math.max(0, Math.min(100, percent))
        setState((current) => ({
          ...current,
          goals: current.goals.map((goal) => (goal.id === goalId ? { ...goal, percent: safePercent } : goal)),
        }))
      },
      updateFocusSettings: (updates) => {
        setState((current) => ({
          ...current,
          focusSettings: { ...current.focusSettings, ...updates },
        }))
      },
      updatePreferences: (updates) => {
        setState((current) => ({
          ...current,
          preferences: { ...current.preferences, ...updates },
        }))
      },
      recordFocusSession: (elapsedSeconds, completed, taskId) => {
        const safeSeconds = Math.max(0, elapsedSeconds)
        const elapsedMinutes = safeSeconds > 0 ? Math.max(1, Math.round(safeSeconds / 60)) : 0
        setState((current) => {
          const linkedTask = taskId
            ? current.workspaces.flatMap((workspace) => workspace.folders).flatMap((folder) => folder.tasks).find((task) => task.id === taskId)
            : undefined
          const withTask = taskId
            ? updateTaskInState(current, taskId, {
                timerStatus: completed ? `Completed ${elapsedMinutes} min focus` : `${elapsedMinutes} min focused`,
              })
            : current

          return {
            ...withTask,
            user: {
              ...withTask.user,
              focusMinutesToday: withTask.user.focusMinutesToday + elapsedMinutes,
              focusSessions: withTask.user.focusSessions + 1,
              pomodorosCompleted: withTask.user.pomodorosCompleted + (completed ? 1 : 0),
              streak: completed ? Math.min(100, withTask.user.streak + 1) : withTask.user.streak,
            },
            focusSessionLog: [
              ...withTask.focusSessionLog,
              {
                id: createId('focus-session'),
                minutes: elapsedMinutes,
                completed,
                endedAt: new Date().toISOString(),
                linkedTaskId: linkedTask?.id,
                goalTag: linkedTask?.goalTag ? normalizeHashtag(linkedTask.goalTag) : undefined,
              },
            ],
          }
        })
      },
      resetData: () => setState(initialFocusState),
    }),
    [state],
  )

  return <FocusStoreContext.Provider value={value}>{children}</FocusStoreContext.Provider>
}

export function useFocusStore() {
  const value = useContext(FocusStoreContext)
  if (!value) throw new Error('useFocusStore must be used within FocusStoreProvider')
  return value
}
