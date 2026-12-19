

import type { ITrip, TripDTO, TripFilters } from "../types/trip";
import { BaseService } from "./baseService";

function toFormData(payload: TripDTO): FormData {
    const formData = new FormData()
    formData.append('operatorId', payload.operatorId)
    formData.append('from', payload.from)
    formData.append('to', payload.to)
    formData.append('departure', payload.departure)
    formData.append('durationMinutes', String(payload.durationMinutes))
    formData.append('price', String(payload.price))
    formData.append('totalSeats', String(payload.totalSeats))
    formData.append('vehicleType', payload.vehicleType)
    formData.append('boardingPoint', payload.boardingPoint)
    formData.append('droppingPoint', payload.droppingPoint)
    formData.append('description', payload.description)
    formData.append('is_featured', String(payload.is_featured))
    if (payload.is_active !== undefined) formData.append('is_active', String(payload.is_active))
    payload.amenities.forEach((item) => formData.append('amenities', item))
    payload.images.forEach((img) => formData.append('images', img))
    return formData
}

class TripService extends BaseService {
    constructor(){
        super('/trip')
    }

    // public search (upcoming trips only)
    async search(filters: TripFilters = {}): Promise<ITrip[]> {
        const resp = await this.http.get(`${this.endpoint}`, { params: filters })
        return this.getData<ITrip[]>(resp?.data)
    }

    // admin: every trip
    async listManage(): Promise<ITrip[]> {
        const resp = await this.http.get(`${this.endpoint}/manage`)
        return this.getData<ITrip[]>(resp?.data)
    }

    async getById(id: string): Promise<ITrip> {
        const resp = await this.http.get(`${this.endpoint}/${id}`)
        return this.getData<ITrip>(resp?.data)
    }

    async createTrip(payload: TripDTO): Promise<ITrip> {
        const resp = await this.http.post(`${this.endpoint}`, toFormData(payload), {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<ITrip>(resp?.data)
    }

    async updateTrip(id: string, payload: TripDTO): Promise<ITrip> {
        const resp = await this.http.put(`${this.endpoint}/${id}`, toFormData(payload), {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<ITrip>(resp?.data)
    }

    async deleteTrip(id: string): Promise<ITrip> {
        const resp = await this.http.delete(`${this.endpoint}/${id}`)
        return this.getData<ITrip>(resp?.data)
    }
}



export const tripService = new TripService()
