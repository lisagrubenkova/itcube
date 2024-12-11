import $api from "../http";
import { AxiosResponse } from "axios";
import { VisitResponse } from "@/models/response/VisitResponse";
import { VisitMarks } from "../models/VisitMarks";
import { VisitList } from "@/models/response/VisitList";

export default class VisitService {
    static async getVisit(participant_id: string, event_id: string):Promise<AxiosResponse<VisitResponse>> {
        return $api.get(`/visit/${participant_id}`, {
            params: {
                event_id: event_id,
            }
        })
    }

    static async updateVisit(visitMarks: VisitMarks) {
        return $api.post(`/visit/marks`, visitMarks)
    }

    static async getVisits(event_id: string, is_came?: boolean):Promise<AxiosResponse<VisitList>> {
        return $api.get(`/visit/participants/`, {
            params: {
                event_id: event_id,
                is_came: is_came
            }
        })
    }
}