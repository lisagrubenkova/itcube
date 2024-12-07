export interface UpdateStage {
    event_id: number,
    name: string,
    description: string,
    user_type: string[],
    max_participants: number,
    date_start: string
}