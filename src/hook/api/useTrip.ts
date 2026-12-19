import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tripService } from "../../services/tripService";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";
import type { TripDTO, TripFilters } from "../../types/trip";

export const tripKeys = {
    all: ['trips'],
    search: (filters: TripFilters) => ['trips', 'search', filters],
    manage: ['trips', 'manage'],
    detail: (id: string) => ['trips', 'detail', id],
}

export const useSearchTrips = (filters: TripFilters = {}) => useQuery({
    queryKey: tripKeys.search(filters),
    queryFn: () => tripService.search(filters),
})

export const useGetManageTrips = () => useQuery({
    queryKey: tripKeys.manage,
    queryFn: () => tripService.listManage(),
})

export const useGetTripById = (id: string) => useQuery({
    queryKey: tripKeys.detail(id),
    queryFn: () => tripService.getById(id),
    enabled: !!id,
})

export const useCreateTrip = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: TripDTO) => tripService.createTrip(payload),
        onSuccess: () => {
            toast.success("Trip added")
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useUpdateTrip = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: TripDTO }) =>
            tripService.updateTrip(id, payload),
        onSuccess: () => {
            toast.success("Trip updated")
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useDeleteTrip = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => tripService.deleteTrip(id),
        onSuccess: () => {
            toast.success("Trip deleted")
            queryClient.invalidateQueries({ queryKey: tripKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}
