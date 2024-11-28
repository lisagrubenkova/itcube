import { AxiosResponse } from "axios"
import $api from "../http"
import { ReserveResponse } from "../models/response/ReserveResponse"

export default class ReserveService {
    static async reserveToApp(id: number[]) {
        return $api.post(`/reserve/to_application/`, id)
    }

    static async getReserve(event_id?: string):Promise<AxiosResponse<ReserveResponse[]>> {
        return $api.get(`/reserve/list/`, {
            params: {
                event_id: event_id,
            }
        })
    }
}
