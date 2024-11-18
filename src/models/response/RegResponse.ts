export interface RegResponse {
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    id: number;
    role: string;
    username: string;
    is_admin: boolean
}