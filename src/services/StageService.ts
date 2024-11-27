import $api from "../http";
import { CreateStage } from "../models/CreateStage";

export default class StageService {
    static async createStage(stage: CreateStage) {
        console.log(stage)
        return $api.post(`/stage/create/one`, stage)
    }

    static async createStages(stages: CreateStage[]) {
        return $api.post(`/stage/create/some`, stages)
    }

    static async updateStage(stage_id: number, stage: CreateStage[]) {
        return $api.put(`/stage/create/${stage_id}`, stage)
    }

    static async deleteStage(stage_id: number) {
        return $api.delete(`/stage/create/${stage_id}`)
    }
}