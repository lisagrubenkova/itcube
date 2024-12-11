import { AxiosResponse } from "axios"
import $api from "../http"
import { Application } from "../models/Application"

export default class ApplicationService {
    static async createApplication(event_id: number, participant_id: number): Promise<AxiosResponse<Application>> {
        return $api.post(`/application/create/`, {
            params: {
                event_id: event_id,
                participant_id: participant_id
            }
        })
    }

    static async confirmApplication(id: number[]):Promise<AxiosResponse<Application>> {
        return $api.post(`/application/confirm/`, id)
    }

    static async appToReserve(id: number) {
        return $api.delete(`/application/${id}/move_to_reserve/`)
    }

    static async getApplications(event_id?: string, participant_id?: number, sort_by_date?: boolean, sort_by_date_deleted_at?: boolean, date_start?: string, date_end?: string, limit?: number, page?: number) {
        return $api.get(`/application/list/`, {
            params: {
                event_id: event_id,
                participant_id: participant_id,
                sort_by_date: sort_by_date,
                sort_by_date_deleted_at: sort_by_date_deleted_at,
                date_start: date_start,
                date_end: date_end,
                limit: limit,
                page: page
            }
        })
    }


}
