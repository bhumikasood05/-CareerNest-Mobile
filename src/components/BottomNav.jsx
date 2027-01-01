import React from 'react'
import { motion } from 'framer-motion'
import { Home, Compass, Briefcase, GraduationCap, User } from 'lucide-react'

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'applications', label: 'Apps', fullLabel: 'Applications', icon: Briefcase },
  { id: 'learning', label: 'Learning', icon: GraduationCap },
  { id: 'profile', label: 'Profile', icon: User },
]

export function BottomNav({ activeTab, onChange, unreadAppsCount = 0 }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#292B68]/[0.06] nav-shadow px-2 pt-2 safe-pb z-30"
    >
      <div className="grid grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-label={tab.fullLabel || tab.label}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center py-1 gap-1 transition-transform active:scale-95"
            >
              <div className="relative flex items-center justify-center w-11 h-7">
                {isActive && (
                  <motion.span
                    layoutId="bottomNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F0EDFF]"
                  />
                )}
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 1.9}
                  className={`relative z-10 transition-colors ${
                    isActive ? 'text-[#7457F5]' : 'text-[#8E92A4]'
                  }`}
                />
                {tab.id === 'applications' && unreadAppsCount > 0 && (
                  <span className="absolute -top-0.5 right-1 z-20 min-w-[16px] h-4 px-1 rounded-full bg-[#292B68] text-white text-[9px] font-bold flex items-center justify-center">
                    {unreadAppsCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10.5px] leading-none transition-colors ${
                  isActive ? 'font-bold text-[#292B68]' : 'font-medium text-[#8E92A4]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
