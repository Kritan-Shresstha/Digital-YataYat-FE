import { useQuery } from "@tanstack/react-query"
import { userService } from "../../services/userService"



export const userKeys = {
    all:['users'],
    detail:(id:string) => ['users', id]
}





export const useGetUsers = () => useQuery({
    queryKey: userKeys.all,
    queryFn: () => userService.getUsers()
})