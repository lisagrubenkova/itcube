import { UpdateUser } from "../models/UpdateUser";
import $api from "../http";
import { AxiosResponse } from "axios";
import { UserInfo } from "@/models/response/UserInfo";
// import { AxiosResponse } from "axios";

export default class UserService {
    static async getUserInfo(id: string):Promise<AxiosResponse<UserInfo>> {
        return $api.get(`/user/${id}`)
    }

    static async updateUser(id: number, user: UpdateUser) {
        return $api.put(`/user/update/${id}`, user)
    }

    static async deleteUser(id: string) {
        return $api.delete(`/user/soft_delete/${id}`)
    }
}