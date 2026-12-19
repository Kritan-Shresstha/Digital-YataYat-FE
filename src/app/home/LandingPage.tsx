import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeftRight } from 'lucide-react'
import Ridge from '../../components/ui/Ridge'
import OperatorMark from '../../components/ui/OperatorMark'
import TripCard from '../../components/app/trip/TripCard'
import { useSearchTrips } from '../../hook/api/useTrip'
import { useGetOperators } from '../../hook/api/useOperator'
import { CITIES, POPULAR_ROUTES } from '../../constants/site'
import { todayInNepal } from '../../helper/format'

const fieldClass =
  'mt-1.5 block h-11 w-full rounded-md border border-line bg-white px-3 text-base text-ink focus:border-deodar focus:outline-none focus:ring-2 focus:ring-deodar/20'

const LandingPage = () => {
  const navigate = useNavigate()
  const [from, setFrom] = useState('Kathmandu')
  const [to, setTo] = useState('Pokhara')
  const [date, setDate] = useState(todayInNepal())

  const { data: trips, isLoading: tripsLoading } = useSearchTrips({ limit: 40 })
  const { data: operators } = useGetOperators()

  // featured departures first, otherwise simply the next ones leaving
  const upcoming = trips ?? []
  const featured = upcoming.filter((trip) => trip.is_featured)
  const leavingSoon = (featured.length > 0 ? featured : upcoming).slice(0, 4)

  function swapCities() {
    setFrom(to)
    setTo(from)
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (from.trim()) params.set('from', from.trim())
    if (to.trim()) params.set('to', to.trim())
    if (date) params.set('date', date)
    navigate(`/trips?${params.toString()}`)
  }

  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden bg-deodar text-white">
        <div className="mx-auto max-w-7xl px-4 pb-52 pt-16 sm:px-6 sm:pb-60 sm:pt-24 lg:px-8">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.1] sm:text-6xl">
            Book a proper seat for the long road.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Digital Yatayat lists only reputed coach operators across Nepal. Pick your exact seat, get a
            booking code, and skip the queue at the counter.
          </p>
        </div>
        <Ridge sun className="absolute inset-x-0 bottom-0 h-44 w-full sm:h-60" />
      </section>

      {/* search */}
      <section className="relative z-10 -mt-24 px-4 sm:-mt-28 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="mx-auto grid max-w-6xl gap-4 rounded-md border border-line bg-ticket p-5 shadow-[0_24px_48px_-28px_rgba(11,39,34,0.55)] sm:p-6 lg:grid-cols-[1fr_auto_1fr_200px_auto] lg:items-end"
        >
          <label className="block text-sm font-medium">
            Leaving from
            <input
              list="city-list"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className={fieldClass}
              placeholder="Kathmandu"
            />
          </label>

          <button
            type="button"
            onClick={swapCities}
            aria-label="Swap the two cities"
            className="hidden h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-line text-deodar hover:border-deodar lg:flex"
          >
            <ArrowLeftRight size={18} />
          </button>

          <label className="block text-sm font-medium">
            Going to
            <input
              list="city-list"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className={fieldClass}
              placeholder="Pokhara"
            />
          </label>

          <label className="block text-sm font-medium">
            Date
            <input
              type="date"
              value={date}
              min={todayInNepal()}
              onChange={(e) => setDate(e.target.value)}
              className={fieldClass}
            />
          </label>

          <button
            type="submit"
            className="h-11 cursor-pointer rounded-md bg-primary px-8 font-medium text-white hover:bg-[#821d2d]"
          >
            Find coaches
          </button>

          <datalist id="city-list">
            {CITIES.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
        </form>
      </section>

      {/* leaving soon */}
      <section className="mx-auto max-w-5xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-ink">Leaving soon</h2>
            <p className="mt-2 text-mute">The next departures that still have seats open.</p>
          </div>
          <Link to="/trips" className="shrink-0 text-sm font-semibold text-primary hover:underline">
            See every coach
          </Link>
        </div>

        {tripsLoading && <p className="text-mute">Loading departures…</p>}
        {!tripsLoading && leavingSoon.length === 0 && (
          <p className="rounded-md border border-dashed border-line p-8 text-center text-mute">
            No departures are on sale right now. Please check back soon.
          </p>
        )}
        <div className="space-y-4">
          {leavingSoon.map((trip) => (
            <TripCard key={trip._id} trip={trip} />
          ))}
        </div>
      </section>

      {/* operators */}
      {operators && operators.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-ink">Operators on Digital Yatayat</h2>
          <p className="mt-2 max-w-2xl text-mute">
            Each one runs scheduled coaches with numbered seats. Pick an operator to see only its departures.
          </p>

          <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {operators.map((operator) => (
              <Link
                key={operator._id}
                to={`/trips?operatorId=${operator._id}`}
                className="group bg-ticket p-6 transition-colors hover:bg-white"
              >
                <OperatorMark operator={operator} size={44} />
                <p className="mt-5 font-display text-xl text-ink group-hover:text-primary">{operator.name}</p>
                {operator.headOffice && <p className="mt-1 text-sm text-mute">{operator.headOffice}</p>}
                {operator.description && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{operator.description}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* what we check */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-2xl font-display text-3xl text-ink">What we look for before an operator is listed</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-5 h-px w-12 bg-brass" />
            <h3 className="font-display text-xl text-ink">Licensed and scheduled</h3>
            <p className="mt-3 leading-relaxed text-mute">
              Registered transport companies with fixed departure times, not vehicles that leave when they fill up.
            </p>
          </div>
          <div>
            <div className="mb-5 h-px w-12 bg-brass" />
            <h3 className="font-display text-xl text-ink">Coaches, not local buses</h3>
            <p className="mt-3 leading-relaxed text-mute">
              Luxury, sleeper, tourist and electric coaches with numbered seats. Nobody stands in the aisle.
            </p>
          </div>
          <div>
            <div className="mb-5 h-px w-12 bg-brass" />
            <h3 className="font-display text-xl text-ink">A seat is one person's seat</h3>
            <p className="mt-3 leading-relaxed text-mute">
              A seat can be reserved once. If you cancel before departure, it goes back on sale for someone else.
            </p>
          </div>
        </div>
      </section>

      {/* popular routes */}
      <section className="mx-auto mt-24 grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1fr_2fr] lg:px-8">
        <h2 className="font-display text-3xl text-ink">Popular routes</h2>
        <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2">
          {POPULAR_ROUTES.map((route) => (
            <li key={`${route.from}-${route.to}`} className="border-b border-line">
              <Link
                to={`/trips?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
                className="block py-3 text-lg text-ink hover:text-primary"
              >
                {route.from} to {route.to}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* for operators */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-md bg-deodar px-8 py-14 text-white sm:px-14">
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-3xl">Run a coach service?</h2>
            <p className="mt-4 leading-relaxed text-white/75">
              List your departures here and fill seats before the coach leaves. We will check your licence and set up your account.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex h-11 items-center rounded-md bg-brass px-6 font-medium text-deodar-deep hover:bg-brass-light"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
