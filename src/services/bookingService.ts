
import type { BookingDTO, IBooking, IStats } from "../types/booking";
import { BaseService } from "./baseService";

class BookingService extends BaseService {
    constructor(){
        super('/booking')
    }

    async createBooking(payload: BookingDTO): Promise<IBooking> {
        const resp = await this.http.post(`${this.endpoint}`, payload)
        return this.getData<IBooking>(resp?.data)
    }

    async listMine(): Promise<IBooking[]> {
        const resp = await this.http.get(`${this.endpoint}/mine`)
        return this.getData<IBooking[]>(resp?.data)
    }

    // admin: every booking
    async listAll(): Promise<IBooking[]> {
        const resp = await this.http.get(`${this.endpoint}`)
        return this.getData<IBooking[]>(resp?.data)
    }

    async getById(id: string): Promise<IBooking> {
        const resp = await this.http.get(`${this.endpoint}/${id}`)
        return this.getData<IBooking>(resp?.data)
    }

    async cancel(id: string): Promise<IBooking> {
        const resp = await this.http.patch(`${this.endpoint}/${id}/cancel`)
        return this.getData<IBooking>(resp?.data)
    }

    async markPaid(id: string): Promise<IBooking> {
        const resp = await this.http.patch(`${this.endpoint}/${id}/paid`)
        return this.getData<IBooking>(resp?.data)
    }

        // eSewa: get the signed form fields, then the browser posts them to eSewa
      
        async startEsewa(id: string): Promise<{ url: string; fields: Record<string, string> }> {
        const resp = await this.http.post(`${this.endpoint}/${id}/pay/esewa`)
        return this.getData<{ url: string; fields: Record<string, string> }>(resp?.data)
    }

    async verifyEsewa(data: string): Promise<string> {
        const resp = await this.http.post(`${this.endpoint}/esewa/verify`, { data })
        return this.getData<{ bookingId: string }>(resp?.data).bookingId
    }

    async stats(): Promise<IStats> {
        const resp = await this.http.get(`${this.endpoint}/stats`)
        return this.getData<IStats>(resp?.data)
    }
}



export const bookingService = new BookingService()
