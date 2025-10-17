import Link from 'next/link'
import { Room } from '@/lib/types'

interface RoomHeaderProps {
  room: Room
  onToggleMembers: () => void
  membersCount: number
}

export default function RoomHeader({ room, onToggleMembers, membersCount }: RoomHeaderProps) {
  return (
    <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </Link>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              {room.name}
              {room.is_private && (
                <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-purple-400 rounded">
                  Private
                </span>
              )}
            </h1>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-sm text-gray-400">
                Invite code: <code className="bg-gray-900 px-2 py-0.5 rounded text-blue-400">{room.invite_code}</code>
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(room.invite_code)
                }}
                className="text-xs text-blue-400 hover:text-blue-300"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
        <button
          onClick={onToggleMembers}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          {membersCount} {membersCount === 1 ? 'Member' : 'Members'}
        </button>
      </div>
    </div>
  )
}


