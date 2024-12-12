import { UpdateUser } from "../models/UpdateUser";
import $api from "../http";
import { AxiosResponse } from "axios";
import { UserInfo } from "@/models/response/UserInfo";

export default class UserService {
    static async getUserInfo(id: string):Promise<AxiosResponse<UserInfo>> {
        return $api.get(`/user/${id}`)
    }

    static async searchUser(last_name: string):Promise<AxiosResponse<UserInfo>> {
        return $api.get(`/user/search/`, {
            params: {
                last_name: last_name
            }
        })
    }

    static async updateUser(id: number, user: UpdateUser) {
        return $api.put(`/user/update/${id}`, user)
    }

    static async deleteUser(id: string) {
        return $api.delete(`/user/soft_delete/${id}`)
    }

    static async getUsers() {
        return $api.get(`/user/list/`, {
            params: {
                limit: 200
            }
        })
    }
}