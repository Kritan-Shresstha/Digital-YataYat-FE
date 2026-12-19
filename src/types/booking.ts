import type { ITrip } from "./trip"

export type BookingStatus = 'CONFIRMED' | 'CANCELLED'
export type PaymentStatus = 'PENDING' | 'PAID'

export interface IBooking {
    _id: string
    reference: string
    userId: string
    user: { _id: string; name: string; email: string } | null
    tripId: string
    trip: ITrip | null
    seats: string[]
    passengerName: string
    phone: string
    totalPrice: number
    status: BookingStatus
    paymentStatus: PaymentStatus
    cancelledAt?: string
    createdAt: string
    updatedAt: string
}

export interface BookingDTO {
    tripId: string
    seats: string[]
    passengerName: string
    phone: string
}

export interface IStats {
    operators: number
    upcomingTrips: number
    confirmedBookings: number
    awaitingPayment: number
    revenue: number
    seatsSold: number
    latestBookings: IBooking[]
}
