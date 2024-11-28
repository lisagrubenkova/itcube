export interface ReserveResponse {
    reserve_id: number,
    participant_id: number,
    first_name: string,
    last_name: string,
    tg_id: number,
    phone_number: string,
    event: {
      created_at: string,
      updated_at: string,
      deleted_at: string,
      id: number,
      name: string,
      description: string,
      stages: [
        {
          created_at: string,
          updated_at: string,
          deleted_at: string,
          id: number,
          name: string,
          description: string,
          user_type: string,
          max_participants: 0,
          date_start: string,
        }
      ]
    }
  }