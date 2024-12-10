export interface UpdateUser {
    phone_number: string;
    date_of_birth: string;
    type: string;
    second_name: string | null;
    first_name: string;
    last_name: string;
    place_of_study_or_work: string | null;
    admin_comment: string;
    is_vip: boolean;
    tg_username: string
}