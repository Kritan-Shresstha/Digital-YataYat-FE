import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useVerifyEsewa } from '../../hook/api/useBooking'

// eSewa sends the person here after paying, with ?data=... The backend checks it before the ticket is marked paid.
const EsewaSuccessPage = () => {
  const [searchParams] = useSearchParams()
  const data = searchParams.get('data') ?? ''
  const navigate = useNavigate()
  const { data: bookingId, isLoading, isError, error } = useVerifyEsewa(data)

  useEffect(() => {
    if (bookingId) {
      const timer = setTimeout(() => navigate(`/bookings/${bookingId}`, { replace: true }), 1500)
      return () => clearTimeout(timer)
    }
  }, [bookingId, navigate])

  const message = (error as { response?: { data?: { message?: string } } } | null)?.response?.data?.message

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      {!data && (
        <>
          <p className="font-display text-3xl text-ink">This link is incomplete</p>
          <Link to="/my-bookings" className="mt-4 inline-block font-semibold text-primary hover:underline">Go to my tickets</Link>
        </>
      )}
      {data && isLoading && (
        <>
          <p className="font-display text-3xl text-ink">Confirming your payment</p>
          <p className="mt-3 text-mute">One moment. Please do not close this page.</p>
        </>
      )}
      {data && isError && (
        <>
          <p className="font-display text-3xl text-ink">We could not confirm the payment</p>
          <p className="mt-3 text-mute">{message ?? 'Please check your tickets. If money left your account, contact Digital Yatayat.'}</p>
          <Link to="/my-bookings" className="mt-4 inline-block font-semibold text-primary hover:underline">Go to my tickets</Link>
        </>
      )}
      {bookingId && (
        <>
          <p className="font-display text-3xl text-ink">Payment received</p>
          <p className="mt-3 text-mute">Taking you to your ticket.</p>
        </>
      )}
    </div>
  )
}

export default EsewaSuccessPage