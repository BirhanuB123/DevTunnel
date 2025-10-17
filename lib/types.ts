export type User = {
  id: string
  email: string
  username: string
  display_name?: string
  avatar_url?: string
  created_at: string
}

export type Room = {
  id: string
  name: string
  is_private: boolean
  creator_id: string
  invite_code: string
  created_at: string
}

export type Message = {
  id: string
  room_id: string
  author_id: string
  content: string
  content_type: 'text' | 'code'
  language?: string
  created_at: string
  edited_at?: string
  author?: User
}

export type RoomMember = {
  id: string
  room_id: string
  user_id: string
  joined_at: string
  is_online: boolean
  last_seen: string
}

export type Presence = {
  user_id: string
  room_id: string
  online_at: string
}

