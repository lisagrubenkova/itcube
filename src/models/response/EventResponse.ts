export interface EventResponse {
    updated_at: string,
    created_at: string,
    deleted_at: string,
    id: string,
    name: string,
    description: string,
    stages: Stage[],
}

interface Stage {
      updated_at: string,
      created_at: string,
      deleted_at: string,
      id: string,
      name: string,
      description: string,
      user_type: string;
      max_participants: string;
      date_start: string
  }