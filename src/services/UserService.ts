import { UpdateUser } from "../models/UpdateUser";
import $api from "../http";
// import { AxiosResponse } from "axios";

export default class UserService {
    static async getUserInfo(id: string, event: boolean) {
        return $api.get(`/user/${id}`, {params: {
            event: event
        }})
    }

    static async updateUser(id: string, user: UpdateUser) {
        return $api.put(`/user/update/${id}`, user)
    }

    static async deleteUser(id: string) {
        return $api.put(`/user/soft_delete/${id}`)
    }
}