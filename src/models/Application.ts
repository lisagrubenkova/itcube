export interface Application {
    created_at: string,
    updated_at: string,
    deleted_at: string,
    id: number,
    user_to_event_id: number,
    is_confirmed_by_admin: boolean,
    is_confirmed_by_user: boolean,
    final_confirmation: boolean,
    refusal: boolean
}