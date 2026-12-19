// Everything on the site is shown in Nepal time, whatever time zone the visitor's phone is set to.
const TZ = 'Asia/Kathmandu'

export const formatNpr = (amount: number): string => `Rs ${amount.toLocaleString('en-IN')}`

export const formatTime = (iso: string): string =>
  new Date(iso)
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TZ })
    .toLowerCase()

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ })

export const formatDateLong = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ })

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}m`
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`
}

export const addMinutes = (iso: string, minutes: number): string =>
  new Date(new Date(iso).getTime() + minutes * 60000).toISOString()

// "2026-12-12" for today in Nepal
export const todayInNepal = (): string =>
  new Date().toLocaleDateString('sv-SE', { timeZone: TZ })

// ISO time -> value for <input type="datetime-local"> in Nepal time
export const toNepalInput = (iso: string): string =>
  new Date(iso).toLocaleString('sv-SE', { timeZone: TZ }).replace(' ', 'T').slice(0, 16)

// value from <input type="datetime-local"> (Nepal time) -> ISO time
export const fromNepalInput = (value: string): string =>
  new Date(`${value}:00+05:45`).toISOString()
