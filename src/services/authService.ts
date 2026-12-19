import type { LoginPayload, LoginResponse, RegisterPayload } from "../types/auth";
import type { IUser } from "../types/user";
import { BaseService } from "./baseService";

class AuthService extends BaseService {
    constructor(){
        super('/auth')
    }

    /// login
    async login (payload:LoginPayload):Promise<LoginResponse> {
        const resp = await this.http.post(`${this.endpoint}/login`, payload)
        return this.getData<LoginResponse>(resp?.data)
    }



    async register(payload: RegisterPayload): Promise<IUser> {
        const resp = await this.http.post(`${this.endpoint}/register`, payload)
        return this.getData<IUser>(resp?.data)
    }

    async verifyEmail(token: string): Promise<void> {
        const resp = await this.http.post(`${this.endpoint}/verify-email`, { token })
        return this.getData<void>(resp?.data)
    }

    async forgotPassword(email: string): Promise<void> {
        const resp = await this.http.post(`${this.endpoint}/forgot-password`, { email })
        return this.getData<void>(resp?.data)
    }

    async resetPassword(token: string, password: string): Promise<void> {
        const resp = await this.http.post(`${this.endpoint}/reset-password`, { token, password })
        return this.getData<void>(resp?.data)
    }

    /// Me ( user detail / banner)
    async me ():Promise<IUser> {
        const resp = await this.http.get(`${this.endpoint}/me`)
        return this.getData<IUser>(resp?.data)
    }
    
}



export const authService = new AuthService()