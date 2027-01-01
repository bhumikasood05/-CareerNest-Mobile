import React from 'react'
import { Bell, Briefcase, Compass, Flame, CheckCheck } from 'lucide-react'
import { Card, EmptyState, ScreenHeader } from '../components/UI'

const TYPE_META = {
  application: { icon: Briefcase, bg: 'bg-[#EEF2FF]', color: 'text-[#292B68]' },
  internship: { icon: Compass, bg: 'bg-[#F0EDFF]', color: 'text-[#7457F5]' },
  learning: { icon: Flame, bg: 'bg-[#ECFDF5]', color: 'text-[#10B981]' },
}

export function NotificationsScreen({
  notifications,
  onBack,
  onMarkRead,
  onMarkAllRead,
}) {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
      <ScreenHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
        onBack={onBack}
        right={
          unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="px-3 py-1.5 rounded-full bg-white card-shadow border border-[#292B68]/[0.08] text-[11.5px] font-semibold text-[#7457F5] inline-flex items-center gap-1 active:scale-95"
            >
              <CheckCheck size={14} />
              Mark all
            </button>
          )
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-2.5">
        {notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications yet"
            description="Internship matches, learning reminders, and application updates will appear here."
          />
        ) : (
          notifications.map((n) => {
            const meta = TYPE_META[n.type] || TYPE_META.learning
            const Icon = meta.icon
            return (
              <Card
                key={n.id}
                onClick={() => onMarkRead(n.id)}
                className={`p-4 flex items-start gap-3 ${
                  !n.read ? 'border-[#A99BFF]/60 bg-white' : 'bg-white/75 opacity-85'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${meta.bg} ${meta.color} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13.5px] font-bold text-[#20212B] leading-snug">
                      {n.title}
                    </h3>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#7457F5] shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-[12.5px] text-[#5E6175] mt-1 leading-relaxed">{n.body}</p>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-[#8E92A4]">
                    <span>{n.time}</span>
                    {!n.read && <span className="text-[#7457F5]">· Tap to mark read</span>}
                  </div>
                </div>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
