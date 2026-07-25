import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title: string
  titleIcon?: ReactNode
  subtitle?: string
  children: ReactNode
}

export function BottomSheet({ open, onClose, title, titleIcon, subtitle, children }: BottomSheetProps) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open ? (
        <div className="absolute inset-0 z-50 flex items-end" aria-hidden={false}>
          <motion.button
            type="button"
            aria-label="Close sheet"
            className="absolute inset-0 cursor-default bg-[#141816]/40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="bottom-sheet-title"
            className="relative z-10 w-full rounded-t-sheet bg-surface px-5 pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-3 text-ink shadow-sheet"
            initial={{ y: reduceMotion ? 0 : '100%' }}
            animate={{ y: 0 }}
            exit={{ y: reduceMotion ? 0 : '100%' }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
          >
            <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-line" aria-hidden="true" />
            <div className="flex items-center gap-2">
              {titleIcon ? <span className="flex size-8 items-center justify-center rounded-[10px] bg-primary-tint text-primary" aria-hidden="true">{titleIcon}</span> : null}
              <h2 id="bottom-sheet-title" className="text-title">{title}</h2>
            </div>
            {subtitle ? <p className="mt-1.5 text-caption text-ink-3">{subtitle}</p> : null}
            <div className="mt-4">{children}</div>
          </motion.section>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
