'use client'

import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Room, Message, RoomMember } from '@/lib/types'
import MessageList from './MessageList'
import MessageComposer from './MessageComposer'
import RoomHeader from './RoomHeader'
import MembersSidebar from './MembersSidebar'
import { User } from '@supabase/supabase-js'

interface RoomChatProps {
  room: Room
  initialMessages: Message[]
  members: RoomMember[]
  currentUser: User
}

export default function RoomChat({ room, initialMessages, members: initialMembers, currentUser }: RoomChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [members, setMembers] = useState<RoomMember[]>(initialMembers)
  const [showMembers, setShowMembers] = useState(false)
  const supabase = createClient()
  const channelRef = useRef<any>(null)

  useEffect(() => {
    // Set up realtime subscription for new messages
    const channel = supabase
      .channel(`room:${room.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `room_id=eq.${room.id}`,
        },
        async (payload) => {
          // Fetch the author details for the new message
          const { data: author } = await supabase
            .from('users')
            .select('*')
            .eq('id', payload.new.author_id)
            .single()

          const newMessage = {
            ...payload.new,
            author,
          } as Message

          setMessages((prev) => [...prev, newMessage])
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'room_members',
          filter: `room_id=eq.${room.id}`,
        },
        async () => {
          // Refresh members when presence changes
          const { data } = await supabase
            .from('room_members')
            .select(`
              *,
              user:users(*)
            `)
            .eq('room_id', room.id)

          if (data) {
            setMembers(data)
          }
        }
      )
      .subscribe()

    channelRef.current = channel

    // Update presence
    updatePresence(true)

    // Update presence on visibility change
    const handleVisibilityChange = () => {
      if (document.hidden) {
        updatePresence(false)
      } else {
        updatePresence(true)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup
    return () => {
      updatePresence(false)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
      }
    }
  }, [room.id, supabase])

  const updatePresence = async (isOnline: boolean) => {
    await supabase.rpc('update_user_presence', {
      p_room_id: room.id,
      p_is_online: isOnline,
    })
  }

  const handleSendMessage = async (content: string, contentType: 'text' | 'code', language?: string) => {
    const { error } = await supabase.from('messages').insert({
      room_id: room.id,
      author_id: currentUser.id,
      content,
      content_type: contentType,
      language,
    })

    if (error) {
      console.error('Error sending message:', error)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">
      <RoomHeader 
        room={room} 
        onToggleMembers={() => setShowMembers(!showMembers)}
        membersCount={members.length}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} currentUserId={currentUser.id} />
          <MessageComposer onSendMessage={handleSendMessage} />
        </div>
        
        {showMembers && (
          <MembersSidebar members={members} onClose={() => setShowMembers(false)} />
        )}
      </div>
    </div>
  )
}


