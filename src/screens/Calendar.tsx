import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AddToCalendarSheet, Card, ScreenHeader, SectionLabel } from '../components'
import { useFocusStore } from '../store/FocusStore'
import type { CalendarEvent } from '../types'

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const eventBarClasses: Record<CalendarEvent['color'], string> = {
  primary: 'bg-primary',
  moderate: 'bg-priority-mod-fg',
  low: 'bg-priority-low-fg',
}

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function parseDateKey(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

function formatEventMeta(event: CalendarEvent) {
  const [eventDate, eventTime] = event.start.split('T')
  const dateLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(parseDateKey(eventDate))
  if (event.allDay || !eventTime) return `${dateLabel} · All day`

  const [hours, minutes] = eventTime.split(':').map(Number)
  const timeLabel = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, hours, minutes))
  return `${dateLabel} · ${timeLabel}`
}

export function Calendar() {
  const { events } = useFocusStore()
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(2026, 5, 1, 12))
  const [selectedDate, setSelectedDate] = useState('2026-06-13')
  const [sheetOpen, setSheetOpen] = useState(false)

  const year = visibleMonth.getFullYear()
  const month = visibleMonth.getMonth()
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(visibleMonth)
  const firstWeekday = new Date(year, month, 1, 12).getDay()
  const daysInMonth = new Date(year, month + 1, 0, 12).getDate()
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7
  const monthCells = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1
    return day > 0 && day <= daysInMonth ? day : null
  })

  const eventDates = useMemo(() => new Set(events.map((event) => event.start.slice(0, 10))), [events])
  const selectedEvents = useMemo(
    () => events.filter((event) => event.start.slice(0, 10) === selectedDate).sort((a, b) => a.start.localeCompare(b.start)),
    [events, selectedDate],
  )

  const moveMonth = (offset: number) => {
    const nextMonth = new Date(year, month + offset, 1, 12)
    setVisibleMonth(nextMonth)
    setSelectedDate(dateKey(nextMonth.getFullYear(), nextMonth.getMonth(), 1))
  }

  const showScheduledDate = (scheduledDate: string) => {
    const nextDate = parseDateKey(scheduledDate)
    setVisibleMonth(new Date(nextDate.getFullYear(), nextDate.getMonth(), 1, 12))
    setSelectedDate(scheduledDate)
  }

  return (
    <section aria-label="Calendar">
      <ScreenHeader title="Calendar" onAdd={() => setSheetOpen(true)} addLabel="Add calendar event" />

      <div className="mt-4 flex min-h-11 items-center justify-between" aria-label="Month navigation">
        <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month" className="flex size-11 items-center justify-center rounded-full text-ink-2 hover:bg-sunken">
          <ChevronLeft size={22} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <p className="text-body font-semibold text-ink" aria-live="polite">{monthLabel}</p>
        <button type="button" onClick={() => moveMonth(1)} aria-label="Next month" className="flex size-11 items-center justify-center rounded-full text-ink-2 hover:bg-sunken">
          <ChevronRight size={22} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>

      <Card className="mt-2 px-3 py-4">
        <div className="grid grid-cols-7" aria-hidden="true">
          {weekdays.map((weekday, index) => <span key={`${weekday}-${index}`} className="py-1 text-center text-caption text-ink-3">{weekday}</span>)}
        </div>
        <div className="mt-1 grid grid-cols-7" role="grid" aria-label={monthLabel}>
          {monthCells.map((day, index) => {
            if (!day) return <span key={`blank-${index}`} className="size-11" aria-hidden="true" />
            const value = dateKey(year, month, day)
            const selected = selectedDate === value
            const hasEvent = eventDates.has(value)
            const label = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(parseDateKey(value))

            return (
              <button
                key={value}
                type="button"
                onClick={() => setSelectedDate(value)}
                aria-label={`${label}${hasEvent ? ', has events' : ''}`}
                aria-selected={selected}
                className="flex size-11 flex-col items-center justify-center rounded-input text-body text-ink"
              >
                <span className={selected ? 'flex size-8 items-center justify-center rounded-full bg-primary text-white' : 'flex size-8 items-center justify-center rounded-full'}>{day}</span>
                <span className={hasEvent ? 'mt-0.5 size-1.5 rounded-full bg-primary' : 'mt-0.5 size-1.5'} aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </Card>

      <div className="mt-6">
        <SectionLabel>Upcoming</SectionLabel>
        {selectedEvents.length ? (
          <div className="mt-3 space-y-3">
            {selectedEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden p-0">
                <div className="flex min-h-[72px] items-stretch">
                  <span className={`w-1 shrink-0 ${eventBarClasses[event.color] ?? 'bg-primary'}`} aria-hidden="true" />
                  <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3">
                    <p className="text-body font-semibold text-ink">{event.title}</p>
                    <p className="mt-1 text-caption text-ink-3">{formatEventMeta(event)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <p className="mt-3 py-3 text-body text-ink-3">No events</p>
        )}
      </div>

      <AddToCalendarSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        defaultDate={selectedDate}
        onScheduled={showScheduledDate}
      />
    </section>
  )
}
