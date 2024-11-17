import  { AxiosResponse } from "axios";
import $api from "../http";
import { AuthResponse } from "../models/response/AuthResponse";
import { CreateAdmin } from "@/models/CreateAdmin";
import { RegResponse } from "@/models/response/RegResponse";
import { CreateParticipant } from "@/models/CreateParticipant";

export default class AuthService {
    static async login(username: string, password: string): Promise<AxiosResponse<AuthResponse>> {
        return $api.post<AuthResponse>('/user/login', {username, password})
    }

    static async registrationAdmin(admin: CreateAdmin): Promise<AxiosResponse<RegResponse>> {
        return $api.post('/user/registration/admin', admin)
    }

    static async registrationParticipant(participant: CreateParticipant): Promise<AxiosResponse<RegResponse>> {
        console.log(participant)
        return $api.post('/user/registration/participant', participant)
    }

    // static async refresh() {
    //     return axios.post<AuthResponse>('http://localhost:8000/user/refresh')
    // }
}