
import type { IOperator, OperatorDTO } from "../types/operator";
import { BaseService } from "./baseService";

function toFormData(payload: OperatorDTO): FormData {
    const formData = new FormData()
    formData.append('name', payload.name)
    formData.append('headOffice', payload.headOffice)
    formData.append('description', payload.description)
    if (payload.image) formData.append('image', payload.image)
    if (payload.is_active !== undefined) formData.append('is_active', String(payload.is_active))
    return formData
}

class OperatorService extends BaseService {
    constructor(){
        super('/operator')
    }

    // public: active operators
    async listAll(): Promise<IOperator[]> {
        const resp = await this.http.get(`${this.endpoint}`)
        return this.getData<IOperator[]>(resp?.data)
    }

    // admin: every operator
    async listManage(): Promise<IOperator[]> {
        const resp = await this.http.get(`${this.endpoint}/manage`)
        return this.getData<IOperator[]>(resp?.data)
    }

    async createOperator(payload: OperatorDTO): Promise<IOperator> {
        const resp = await this.http.post(`${this.endpoint}`, toFormData(payload), {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<IOperator>(resp?.data)
    }

    async updateOperator(id: string, payload: OperatorDTO): Promise<IOperator> {
        const resp = await this.http.put(`${this.endpoint}/${id}`, toFormData(payload), {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<IOperator>(resp?.data)
    }

    async deleteOperator(id: string): Promise<IOperator> {
        const resp = await this.http.delete(`${this.endpoint}/${id}`)
        return this.getData<IOperator>(resp?.data)
    }
}



export const operatorService = new OperatorService()
