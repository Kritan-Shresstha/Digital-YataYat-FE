export interface IOperator {
    _id: string
    name: string
    headOffice?: string
    description?: string
    image_url?: string
    is_active: boolean
    createdAt: string
    updatedAt: string
}

export interface OperatorDTO {
    name: string
    headOffice: string
    description: string
    image: File | null
    is_active?: boolean
}
