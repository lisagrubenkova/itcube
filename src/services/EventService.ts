import $api from "../http";
import { CreateEvent } from "../models/CreateEvent";

export default class EventService {
    static async createEvent(event: CreateEvent) {
        return $api.post(`/event/create`, event)
    }

    static async getEvent(id: string,  include_users: boolean, stage?: string) {
        return $api.get(`/event/${id}`, {params: {
            stage: stage,
            include_users: include_users
        }})
    }

    static async updateEvent(event: CreateEvent, id: string) {
        return $api.put(`/event/update/${id}`, event)
    }

    static async closeEvent(id: string) {
        return $api.put(`/event/close/${id}`)
    }

    static async getEvents(deleted?: boolean, sort_by_date?: boolean, sort_by_date_deleted_at?: boolean, date_start?: string, date_end?: string, limit?: number, page?: number) {
        return $api.get(`/event/list`, {params: {
            deleted: deleted,
            sort_by_date: sort_by_date,
            sort_by_date_deleted_at: sort_by_date_deleted_at,
            date_start: date_start,
            date_end: date_end,
            limit: limit,
            page: page
        }})
    }

    static async sendEventMessage(event_id: number, message: string, stage_id: number) {
        return $api.post(`/event/send_message_to_bot`, {
            params: {
                event_id: event_id,
                message: message,
                stage_id: stage_id
            }
        })
    }
}