import { UpdateStage } from "@/models/UpdateStage";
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

    static async updateStage(stage_id: number, stage: UpdateStage) {
        return $api.put(`/stage/update/${stage_id}`, stage)
    }

    static async deleteStage(stage_id: number) {
        return $api.delete(`/stage/soft_delete/${stage_id}`)
    }
}