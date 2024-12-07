import { UserInfo } from "./UserInfo";

export interface VisitResponse {
    participant: UserInfo,
    is_came: boolean,
    is_merch: boolean
}