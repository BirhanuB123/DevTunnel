import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import RoomChat from '@/components/room/RoomChat'
import { Room } from '@/lib/types'

export default async function RoomPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch room details
  const { data: room, error: roomError } = await supabase
    .from('rooms')
    .select('*')
    .eq('id', params.id)
    .single()

  if (roomError || !room) {
    redirect('/dashboard')
  }

  // Check if user is a member
  const { data: membership } = await supabase
    .from('room_members')
    .select('id')
    .eq('room_id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!membership) {
    redirect('/dashboard')
  }

  // Fetch initial messages
  const { data: messages } = await supabase
    .from('messages')
    .select(`
      *,
      author:users(*)
    `)
    .eq('room_id', params.id)
    .order('created_at', { ascending: true })
    .limit(50)

  // Fetch room members
  const { data: members } = await supabase
    .from('room_members')
    .select(`
      *,
      user:users(*)
    `)
    .eq('room_id', params.id)

  return (
    <RoomChat 
      room={room as Room} 
      initialMessages={messages || []} 
      members={members || []}
      currentUser={user}
    />
  )
}


