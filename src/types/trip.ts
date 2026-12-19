import type { IOperator } from "./operator"

export type VehicleType = 'Luxury Coach' | 'Sleeper Coach' | 'Tourist Coach' | 'Electric Coach'

export interface ITrip {
    _id: string
    operatorId: string
    operator: IOperator | null
    from: string
    to: string
    departure: string
    durationMinutes: number
    price: number
    totalSeats: number
    seatsBooked: string[]
    seatsLeft: number
    vehicleType: VehicleType
    amenities: string[]
    boardingPoint?: string
    droppingPoint?: string
    description?: string
    image_urls: string[]
    is_active: boolean
    is_featured: boolean
    createdAt: string
    updatedAt: string
}

export interface TripDTO {
    operatorId: string
    from: string
    to: string
    // ISO time (already converted from Nepal time)
    departure: string
    durationMinutes: number
    price: number
    totalSeats: number
    vehicleType: VehicleType
    amenities: string[]
    boardingPoint: string
    droppingPoint: string
    description: string
    images: File[]
    is_featured: boolean
    is_active?: boolean
}

export interface TripFilters {
    from?: string
    to?: string
    date?: string
    vehicleType?: string
    operatorId?: string
    featured?: boolean
    limit?: number
}
