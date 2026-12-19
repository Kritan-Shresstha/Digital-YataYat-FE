import type { IUser } from "../types/user";
import { BaseService } from "./baseService";

class UserService extends BaseService {
    constructor(){
        super('/user')
    }

    /// get all users
    async getUsers ():Promise<IUser[]> {
        const resp = await this.http.get(this.endpoint)
        return this.getData<IUser[]>(resp?.data)
    }
    
}



export const userService = new UserService()