import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import { FocusStoreProvider } from './store/FocusStore'

export default function App() {
  return (
    <FocusStoreProvider>
      <RouterProvider router={router} />
    </FocusStoreProvider>
  )
}
