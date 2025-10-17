import Link from 'next/link'
import { Room } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface RoomListProps {
  rooms: Room[]
}

export default function RoomList({ rooms }: RoomListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {rooms.map((room) => (
        <Link
          key={room.id}
          href={`/rooms/${room.id}`}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition-colors"
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-bold">{room.name}</h3>
            {room.is_private && (
              <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded">
                Private
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400">
            Created {formatDistanceToNow(new Date(room.created_at), { addSuffix: true })}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs text-gray-500">Code:</span>
            <code className="text-xs bg-gray-900 px-2 py-1 rounded text-blue-400">
              {room.invite_code}
            </code>
          </div>
        </Link>
      ))}
    </div>
  )
}


