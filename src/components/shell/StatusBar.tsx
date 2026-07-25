import { BatteryFull, Signal, Wifi } from 'lucide-react'

export function StatusBar() {
  return (
    <div className="flex h-[38px] shrink-0 items-end justify-between px-5 pb-1.5 text-[12px] font-semibold text-ink" aria-label="Device status bar">
      <time className="tabular-nums" dateTime="09:41">9:41</time>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <Signal size={13} strokeWidth={2.5} />
        <Wifi size={13} strokeWidth={2.5} />
        <BatteryFull size={16} strokeWidth={2.5} />
      </div>
    </div>
  )
}
