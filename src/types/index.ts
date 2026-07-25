export type Priority = 'high' | 'moderate' | 'low'

export interface Task {
  id: string
  title: string
  priority: Priority
  goalTag?: string
  done: boolean
  dueDate?: string
  notes?: string
  timerStatus?: string
  estimatedMinutes?: number
  parentTaskId?: string
  calendarEventId?: string
  scheduledDate?: string
}

export interface NewTaskInput {
  folderId: string
  title: string
  priority: Priority
  goalTag?: string
}

export interface SubTaskInput {
  title: string
  durationMinutes: number
}

export interface Folder {
  id: string
  title: string
  emoji: string
  tasks: Task[]
}

export type WorkspaceTint = 'primary' | 'moderate' | 'low' | 'high'

export interface Workspace {
  id: string
  title: string
  emoji: string
  tint: WorkspaceTint
  folders: Folder[]
}

export interface Goal {
  id: string
  title: string
  hashtag: string
  emoji: string
  percent: number
}

export interface NewGoalInput {
  title: string
  hashtag: string
  emoji: string
}

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end?: string
  color: 'primary' | 'moderate' | 'low'
  allDay?: boolean
  notes?: string
  linkedTaskId?: string
}

export interface NewCalendarEventInput {
  title: string
  date: string
  startTime?: string
  endTime?: string
  notes?: string
  linkedTaskId?: string
}

export interface FocusUser {
  name: string
  initials: string
  email: string
  streak: number
  focusMinutesToday: number
  tasksDoneToday: number
  pomodorosCompleted: number
  focusSessions: number
}

export type FocusNoise = 'music' | 'lofi' | 'ocean' | 'rain' | 'white' | 'brown' | 'pink'

export interface FocusSettings {
  durationMinutes: 15 | 25 | 45 | 60
  appBlocking: boolean
  blockedApps: string[]
  doNotDisturb: boolean
  noiseCancellation: boolean
  noise: FocusNoise
}

export interface FocusSessionConfig extends FocusSettings {
  linkedTaskId?: string
}

export interface FocusSessionLogEntry {
  id: string
  minutes: number
  completed: boolean
  endedAt: string
  linkedTaskId?: string
  goalTag?: string
}

export type AutoMoveUnchecked = 'ask' | 'always' | 'never'
export type PreferenceFontSize = 'small' | 'medium' | 'large'

export interface UserPreferences {
  defaultSessionMinutes: FocusSettings['durationMinutes']
  autoAppBlock: boolean
  blockedApps: string[]
  defaultNoise: FocusNoise
  defaultPriority: Priority
  endOfDayReminder: string
  autoMoveUnchecked: AutoMoveUnchecked
  theme: 'warm-sage'
  fontSize: PreferenceFontSize
}

export interface FocusState {
  user: FocusUser
  workspaces: Workspace[]
  goals: Goal[]
  events: CalendarEvent[]
  focusSettings: FocusSettings
  focusSessionLog: FocusSessionLogEntry[]
  preferences: UserPreferences
}
