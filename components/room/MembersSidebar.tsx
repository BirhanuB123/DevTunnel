import { RoomMember } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface MembersSidebarProps {
  members: RoomMember[]
  onClose: () => void
}

export default function MembersSidebar({ members, onClose }: MembersSidebarProps) {
  const onlineMembers = members.filter((m) => m.is_online)
  const offlineMembers = members.filter((m) => !m.is_online)

  return (
    <div className="w-64 bg-gray-800 border-l border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h2 className="font-bold">Members</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          ✕
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {onlineMembers.length > 0 && (
          <div className="mb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase mb-2">
              Online — {onlineMembers.length}
            </h3>
            <div className="space-y-2">
              {onlineMembers.map((member: any) => (
                <div key={member.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">{member.user?.username || member.user?.email}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {offlineMembers.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase mb-2">
              Offline — {offlineMembers.length}
            </h3>
            <div className="space-y-2">
              {offlineMembers.map((member: any) => (
                <div key={member.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-400">{member.user?.username || member.user?.email}</p>
                    <p className="text-xs text-gray-500">
                      Last seen {formatDistanceToNow(new Date(member.last_seen), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


