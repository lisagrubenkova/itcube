export interface VisitList {
    participant: Participant[],
    count: number
}

export interface Participant {
    id: number,
    first_name: string,
    last_name: string,
    second_name: string,
    admin_comment: string,
    type: string,
    participant_identification_number: number,
    is_vip: boolean
}