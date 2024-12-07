export interface StageResponse {
    created_at: string,
    updated_at: string,
    deleted_at: string | null,
    id: number,
    name: string,
    description: string,
    user_type: string[],
    max_participants: number,
    date_start: string
}