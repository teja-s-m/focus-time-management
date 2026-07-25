import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../components/shell/AppShell'
import {
  Calendar,
  FocusActive,
  FocusTimer,
  FolderDetail,
  Goals,
  Home,
  Preferences,
  Progress,
  QuickBites,
  TaskDetail,
  WorkspaceDetail,
  Workspaces,
} from '../screens'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/workspaces', element: <Workspaces /> },
      { path: '/workspaces/:workspaceId', element: <WorkspaceDetail /> },
      { path: '/workspaces/:workspaceId/folders/:folderId', element: <FolderDetail /> },
      { path: '/tasks/:taskId', element: <TaskDetail /> },
      { path: '/calendar', element: <Calendar /> },
      { path: '/focus', element: <FocusTimer /> },
      { path: '/focus/active', element: <FocusActive /> },
      { path: '/goals', element: <Goals /> },
      { path: '/progress', element: <Progress /> },
      { path: '/quick-bites', element: <QuickBites /> },
      { path: '/preferences', element: <Preferences /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
