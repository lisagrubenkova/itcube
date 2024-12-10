export interface UserInfo {
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    id: number;
    user_id: number;
    tg_id: number | null;
    is_verified: boolean;
    type: string;
    phone_number: string;
    participant_identification_number: number;
    first_name: string;
    last_name: string;
    second_name: string | null;
    place_of_study_or_work: string | null;
    is_vip: boolean;
    date_of_birth: string;
    admin_comment: string;
    tg_username: string
}