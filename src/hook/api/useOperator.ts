import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { operatorService } from "../../services/operatorService";
import type { OperatorDTO } from "../../types/operator";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";



export const operatorKeys = {
    all: ['operators'],
    manage: ['operators', 'manage'],
}

// public list of active operators
export const useGetOperators = () => useQuery({
    queryKey: operatorKeys.all,
    queryFn: () => operatorService.listAll(),
})

// admin list of every operator
export const useGetManageOperators = () => useQuery({
    queryKey: operatorKeys.manage,
    queryFn: () => operatorService.listManage(),
})

export const useCreateOperator = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: OperatorDTO) => operatorService.createOperator(payload),
        onSuccess: () => {
            toast.success("Operator added")
            queryClient.invalidateQueries({ queryKey: operatorKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useUpdateOperator = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: OperatorDTO }) =>
            operatorService.updateOperator(id, payload),
        onSuccess: () => {
            toast.success("Operator updated")
            queryClient.invalidateQueries({ queryKey: operatorKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useDeleteOperator = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => operatorService.deleteOperator(id),
        onSuccess: () => {
            toast.success("Operator deleted")
            queryClient.invalidateQueries({ queryKey: operatorKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}
