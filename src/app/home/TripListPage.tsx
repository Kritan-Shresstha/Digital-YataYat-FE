import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import TripCard from '../../components/app/trip/TripCard'
import { useSearchTrips } from '../../hook/api/useTrip'
import { useGetOperators } from '../../hook/api/useOperator'
import { CITIES, VEHICLE_TYPES } from '../../constants/site'
import { formatDateLong, todayInNepal } from '../../helper/format'
import type { TripFilters } from '../../types/trip'

type Sort = 'earliest' | 'cheapest'

const fieldClass =
  'mt-1.5 block h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink focus:border-deodar focus:outline-none focus:ring-2 focus:ring-deodar/20'

const TripListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sort, setSort] = useState<Sort>('earliest')

  const from = searchParams.get('from') ?? ''
  const to = searchParams.get('to') ?? ''
  const date = searchParams.get('date') ?? ''
  const vehicleType = searchParams.get('vehicleType') ?? ''
  const operatorId = searchParams.get('operatorId') ?? ''

  const filters: TripFilters = {
    from: from || undefined,
    to: to || undefined,
    date: date || undefined,
    vehicleType: vehicleType || undefined,
    operatorId: operatorId || undefined,
  }

  const { data: trips, isLoading, isError } = useSearchTrips(filters)
  const { data: operators } = useGetOperators()

  const sorted = [...(trips ?? [])].sort((a, b) =>
    sort === 'cheapest'
      ? a.price - b.price
      : new Date(a.departure).getTime() - new Date(b.departure).getTime()
  )

  // the form reads the fields, then puts them in the address bar
  function applyForm(form: HTMLFormElement) {
    const data = new FormData(form)
    const next = new URLSearchParams()
    for (const [key, value] of data.entries()) {
      if (typeof value === 'string' && value.trim()) next.set(key, value.trim())
    }
    setSearchParams(next)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    applyForm(e.currentTarget)
  }

  const title = from && to ? `${from} to ${to}` : from ? `From ${from}` : to ? `To ${to}` : 'All coaches'
  const hasFilters = searchParams.toString() !== ''

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl text-ink">{title}</h1>
      <p className="mt-2 text-mute">
        {date ? formatDateLong(`${date}T12:00:00+05:45`) : 'Every upcoming departure'}
      </p>

      {/* key makes the form start over when the address changes, e.g. from a popular route link */}
      <form
        key={searchParams.toString()}
        onSubmit={handleSubmit}
        className="mt-8 grid gap-4 rounded-md border border-line bg-ticket p-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_170px_1fr_1fr_auto] lg:items-end"
      >
        <label className="block text-sm font-medium">
          From
          <input name="from" list="trip-cities" defaultValue={from} className={fieldClass} placeholder="Any city" />
        </label>
        <label className="block text-sm font-medium">
          To
          <input name="to" list="trip-cities" defaultValue={to} className={fieldClass} placeholder="Any city" />
        </label>
        <label className="block text-sm font-medium">
          Date
          <input name="date" type="date" min={todayInNepal()} defaultValue={date} className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          Coach type
          <select
            name="vehicleType"
            defaultValue={vehicleType}
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
            className={fieldClass}
          >
            <option value="">Any type</option>
            {VEHICLE_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Operator
          <select
            name="operatorId"
            defaultValue={operatorId}
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
            className={fieldClass}
          >
            <option value="">Any operator</option>
            {(operators ?? []).map((operator) => (
              <option key={operator._id} value={operator._id}>{operator.name}</option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-md bg-primary px-6 text-sm font-medium text-white hover:bg-[#821d2d]"
        >
          Search
        </button>
        <datalist id="trip-cities">
          {CITIES.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </form>

      <div className="mb-5 mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-mute">
          {isLoading ? 'Looking for coaches…' : `${sorted.length} ${sorted.length === 1 ? 'coach' : 'coaches'} found`}
        </p>
        <div className="flex items-center gap-3 text-sm">
          {hasFilters && (
            <Link to="/trips" className="font-semibold text-primary hover:underline">
              Clear filters
            </Link>
          )}
          <label className="flex items-center gap-2 text-mute">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 rounded-md border border-line bg-white px-2 text-sm text-ink"
            >
              <option value="earliest">Earliest</option>
              <option value="cheapest">Lowest fare</option>
            </select>
          </label>
        </div>
      </div>

      {isError && (
        <p className="rounded-md border border-line bg-ticket p-8 text-center text-primary">
          We could not load the coaches. Please refresh the page.
        </p>
      )}

      {!isLoading && !isError && sorted.length === 0 && (
        <div className="rounded-md border border-dashed border-line p-10 text-center">
          <p className="font-display text-2xl text-ink">No coaches match</p>
          <p className="mt-2 text-mute">Try another date, or remove a filter to see more departures.</p>
        </div>
      )}

      <div className="space-y-4">
        {sorted.map((trip) => (
          <TripCard key={trip._id} trip={trip} />
        ))}
      </div>
    </div>
  )
}

export default TripListPage
