import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import RoomList from '@/components/room/RoomList'
import CreateRoomButton from '@/components/room/CreateRoomButton'
import JoinRoomButton from '@/components/room/JoinRoomButton'
import { Room } from '@/lib/types'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user's rooms
  const { data: rooms } = await supabase
    .from('room_members')
    .select('rooms(*)')
    .eq('user_id', user.id)
    .order('joined_at', { ascending: false })

  const userRooms = (rooms?.map((rm: any) => rm.rooms).filter(Boolean) || []) as Room[]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-2">Welcome back, {user.email}</p>
          </div>
          <form action="/api/auth/signout" method="post">
            <button
              type="submit"
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>

        <div className="mb-8 flex gap-4">
          <CreateRoomButton />
          <JoinRoomButton />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Your Rooms</h2>
          {userRooms.length === 0 ? (
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 text-center">
              <p className="text-gray-400">You haven't joined any rooms yet.</p>
              <p className="text-gray-500 mt-2">Create a new room or join an existing one to get started.</p>
            </div>
          ) : (
            <RoomList rooms={userRooms} />
          )}
        </div>
      </div>
    </div>
  )
}


