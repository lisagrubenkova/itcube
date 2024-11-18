import { AuthResponse } from "@/models/response/AuthResponse";
import axios from "axios";

export const API_URL = `http://localhost:8000`

const $api = axios.create({
    withCredentials: true,
    baseURL: API_URL
})

$api.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
    return config
})

$api.interceptors.response.use((config) => {
    return config
}, (async error => {
    const originalRequest = error.config;
    if(error.response.status == 401 && error.config && !error.config._isRetry) {
        originalRequest._isRetry = true;
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/user/refresh`,  { withCredentials: true})
        localStorage.setItem('token', response.data.access_token) 
        return $api.request(originalRequest)
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
            console.log('Не авторизован')
        }
    }
    throw error;
})) 

export default $api