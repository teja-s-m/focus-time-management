import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { BottomNav } from './BottomNav'
import { StatusBar } from './StatusBar'
import { cn } from '../utils'

export function AppShell() {
  const { pathname } = useLocation()
  const isFocusActive = pathname.startsWith('/focus/active')
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [pathname])

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#e8ebe9] sm:p-6">
      <div
        className={cn(
          'relative flex h-[100dvh] w-full max-w-[390px] flex-col overflow-hidden bg-canvas text-ink transition-colors',
          'sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:rounded-[36px] sm:border-[6px] sm:border-[#252b28] sm:shadow-device',
          isFocusActive && 'focus-dark',
        )}
        data-theme={isFocusActive ? 'focus-dark' : 'light'}
      >
        <StatusBar />
        <main ref={mainRef} className="scrollbar-none min-h-0 flex-1 overflow-y-auto px-5 pb-[104px] pt-3" id="main-content">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
