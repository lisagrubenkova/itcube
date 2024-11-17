export interface CreateParticipant {
    phone_number: string;
    date_of_birth: string;
    tg_username: string;
    type: string;
    second_name: string | null;
    first_name: string;
    last_name: string;
    is_vip: boolean | null;
    place_of_study_or_work: string;
}