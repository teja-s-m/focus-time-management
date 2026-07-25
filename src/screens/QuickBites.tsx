import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Card, SectionLabel } from '../components'

type FoodFilter = 'All' | 'Open Now' | '$' | 'Healthy' | 'Coffee' | 'Halal'

interface CampusPlace {
  name: string
  status: string
  distance: string
  price: '$' | '$$'
  category: string
  emoji: string
  swatchClass: string
  tagClass: string
  halal?: boolean
}

const filters: FoodFilter[] = ['All', 'Open Now', '$', 'Healthy', 'Coffee', 'Halal']

const places: CampusPlace[] = [
  {
    name: 'The Union Grille',
    status: 'Open',
    distance: '0.2 mi',
    price: '$',
    category: 'American',
    emoji: '🍔',
    swatchClass: 'bg-priority-mod-bg',
    tagClass: 'bg-priority-mod-bg text-priority-mod-fg',
  },
  {
    name: 'Green Leaf Café',
    status: 'Open',
    distance: '0.4 mi',
    price: '$',
    category: 'Healthy',
    emoji: '🥗',
    swatchClass: 'bg-primary-tint',
    tagClass: 'bg-priority-low-bg text-priority-low-fg',
  },
  {
    name: 'Sushi Spot',
    status: 'Closes 3PM',
    distance: '0.6 mi',
    price: '$$',
    category: 'Japanese',
    emoji: '🍣',
    swatchClass: 'bg-priority-high-bg',
    tagClass: 'bg-priority-high-bg text-priority-high-fg',
  },
  {
    name: 'Campus Coffee Co.',
    status: 'Open',
    distance: '0.1 mi',
    price: '$',
    category: 'Coffee',
    emoji: '☕',
    swatchClass: 'bg-sunken',
    tagClass: 'border border-line bg-sunken text-ink-2',
  },
]

function matchesFilter(place: CampusPlace, filter: FoodFilter) {
  if (filter === 'All') return true
  if (filter === 'Open Now') return place.status === 'Open'
  if (filter === '$') return place.price === '$'
  if (filter === 'Halal') return Boolean(place.halal)
  return place.category === filter
}

export function QuickBites() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<FoodFilter>('All')

  const visiblePlaces = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return places.filter((place) => {
      const searchable = `${place.name} ${place.category} ${place.status}`.toLocaleLowerCase()
      return matchesFilter(place, activeFilter) && (!normalizedQuery || searchable.includes(normalizedQuery))
    })
  }, [activeFilter, query])

  return (
    <section aria-labelledby="quick-bites-title" className="pb-2">
      <header className="flex min-h-11 items-center">
        <h1 id="quick-bites-title" className="text-title text-ink">Quick Bites 🍜</h1>
      </header>

      <div className="relative mt-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" size={18} aria-hidden="true" />
        <label htmlFor="campus-food-search" className="sr-only">Search campus food</label>
        <input
          id="campus-food-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search campus food…"
          className="h-12 w-full rounded-input border border-transparent bg-sunken pl-11 pr-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Food filters">
        {filters.map((filter) => {
          const selected = activeFilter === filter
          return (
            <button
              key={filter}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setActiveFilter(filter)}
              className={selected
                ? 'min-h-11 rounded-chip border border-primary bg-primary px-3.5 text-chip text-white'
                : 'min-h-11 rounded-chip border border-line bg-sunken px-3.5 text-chip text-ink-2'}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <section className="mt-6" aria-labelledby="nearby-title">
        <SectionLabel id="nearby-title">Nearby</SectionLabel>
        <div className="mt-3 space-y-3" aria-live="polite">
          {visiblePlaces.length ? visiblePlaces.map((place) => (
            <Card key={place.name} className="flex min-h-[82px] items-center gap-3 p-3.5">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-input text-[22px] ${place.swatchClass}`} aria-hidden="true">
                {place.emoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body font-semibold text-ink">{place.name}</span>
                <span className="mt-0.5 block text-caption text-ink-3">{place.status} · {place.distance} · {place.price}</span>
                <span className={`mt-2 inline-flex min-h-7 items-center rounded-chip px-3 py-1.5 text-chip ${place.tagClass}`}>{place.category}</span>
              </span>
            </Card>
          )) : (
            <Card className="px-5 py-8 text-center">
              <p className="text-body text-ink-3">No nearby places match this filter.</p>
            </Card>
          )}
        </div>
      </section>
    </section>
  )
}
