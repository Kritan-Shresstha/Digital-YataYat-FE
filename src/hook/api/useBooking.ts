import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingService } from "../../services/bookingService";
import { tripKeys } from "./useTrip";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";
import type { BookingDTO } from "../../types/booking";

export const bookingKeys = {
    all: ['bookings'],
    mine: ['bookings', 'mine'],
    manage: ['bookings', 'manage'],
    detail: (id: string) => ['bookings', 'detail', id],
    stats: ['bookings', 'stats'],
}

export const useMyBookings = () => useQuery({
    queryKey: bookingKeys.mine,
    queryFn: () => bookingService.listMine(),
})

export const useGetAllBookings = () => useQuery({
    queryKey: bookingKeys.manage,
    queryFn: () => bookingService.listAll(),
})

export const useGetBooking = (id: string) => useQuery({
    queryKey: bookingKeys.detail(id),
    queryFn: () => bookingService.getById(id),
    enabled: !!id,
})

export const useGetStats = () => useQuery({
    queryKey: bookingKeys.stats,
    queryFn: () => bookingService.stats(),
})

export const useCreateBooking = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: BookingDTO) => bookingService.createBooking(payload),
        onSuccess: () => {
            toast.success("Seats reserved")
            queryClient.invalidateQueries({ queryKey: bookingKeys.all })
            // the seat map on the trip pages has changed
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
            // someone may have taken a seat, so show the latest map
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        }
    })
}

export const useCancelBooking = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => bookingService.cancel(id),
        onSuccess: () => {
            toast.success("Booking cancelled")
            queryClient.invalidateQueries({ queryKey: bookingKeys.all })
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useMarkBookingPaid = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => bookingService.markPaid(id),
        onSuccess: () => {
            toast.success("Marked as paid")
            queryClient.invalidateQueries({ queryKey: bookingKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

// Sends the person to eSewa by posting the signed form the backend built
export const usePayWithEsewa = () => {
    return useMutation({
        mutationFn: (id: string) => bookingService.startEsewa(id),
        onSuccess: ({ url, fields }) => {
            const form = document.createElement('form')
            form.method = 'POST'
            form.action = url
            Object.entries(fields).forEach(([name, value]) => {
                const input = document.createElement('input')
                input.type = 'hidden'
                input.name = name
                input.value = value
                form.appendChild(input)
            })
            document.body.appendChild(form)
            form.submit()
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message ?? "Could not start the payment")
        }
    })
}

export const useVerifyEsewa = (data: string) => useQuery({
    queryKey: ['esewa-verify', data],
    queryFn: () => bookingService.verifyEsewa(data),
    enabled: !!data,
    retry: false,
})