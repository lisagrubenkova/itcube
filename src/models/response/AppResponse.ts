export interface AppResponse {
created_at: string,
updated_at: string,
deleted_at: string | null,
id: number,
user_to_event_id: number,
is_confirmed_by_admin: boolean,
is_confirmed_by_user: boolean,
final_confirmation: boolean,
refusal: boolean,
participant: {
       id: number,
        first_name: string,
        last_name: string,
        second_name: string,
        admin_comment: string
    },
event: {
    id: number,
    name: 'string',
    stage: {
        id: number,
        name: string,
        description: string
    }
}
}