import { makeAutoObservable } from "mobx";
import AuthService from "../services/AuthService";
import { CreateAdmin } from "@/models/CreateAdmin";
import { CreateParticipant } from "@/models/CreateParticipant";
import axios from "axios";
import { AuthResponse } from "@/models/response/AuthResponse";
import { API_URL } from "../http";
import UserService from "../services/UserService";
import { UpdateUser } from "@/models/UpdateUser";

export default class Store {
    user = {} as string;
    isAuth = false;

    constructor() {
        makeAutoObservable(this)
    }

    setAuth(bool: boolean) {
        this.isAuth = bool;   
    }

    setUser(user: string) {
        this.user = user
    }

    async login(username:string, password: string) {
        try {
            const response = await AuthService.login(username, password);
            console.log(response)
            localStorage.setItem('token', response.data.access_token)
            this.setAuth(true)
            this.setUser(response.data.username)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async registrationAdmin(admin: CreateAdmin) {
        try {
            const response = await AuthService.registrationAdmin(admin);
            console.log(response)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async registrationParticipant(participant: CreateParticipant) {
        try {
            const response = await AuthService.registrationParticipant(participant);
            console.log(response)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async getUserInfo(id: string, event: boolean) {
        try {
            const response = await UserService.getUserInfo(id, event);
            console.log(response)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async updateUser(id: string, user: UpdateUser) {
        try {
            const response = await UserService.updateUser(id, user);
            console.log(response)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async deleteUser(id: string) {
        try {
            const response = await UserService.deleteUser(id);
            console.log(response)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async logout() {
        try {
            const response = await AuthService.logout();
            console.log(response);
            localStorage.removeItem('token');
            this.setAuth(false);
            this.setUser({} as string)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }

    async checkAuth() {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/user/refresh`,  {}, { withCredentials: true})
            console.log(response)
            localStorage.setItem('token', response.data.access_token)
            this.setAuth(true)
            this.setUser(response.data.username)
        } catch (e) {
            console.log(e.response?.data?.message)
        }
    }
}