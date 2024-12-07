import $api from "../http";
import { AxiosResponse } from "axios";
import { VisitResponse } from "@/models/response/VisitResponse";
import { VisitMarks } from "../models/VisitMarks";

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
}