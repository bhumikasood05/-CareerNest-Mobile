import React from 'react'
import { motion } from 'framer-motion'
import {
  Bell,
  ChevronRight,
  Flame,
  Briefcase,
  Bookmark,
  CheckCircle2,
  Circle,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { Avatar, Card, ProgressBar, RadialScore, StatusBadge } from '../components/UI'
import { computeCareerReadiness, computeSkillProgress } from '../utils/storage'
import { WEEKLY_ACTIVITY } from '../data/seedData'

export function HomeScreen({
  state,
  opportunities,
  unreadNotifications,
  onOpenNotifications,
  onNavigate,
  onOpenOpportunity,
  onToggleSave,
  onToggleTask,
  onOpenApplication,
}) {
  const firstName = (state.user.fullName || 'Student').trim().split(' ')[0]
  const readiness = computeCareerReadiness(state)
  const activeApps = state.applications.filter((a) => a.status !== 'Rejected')
  const todayTasks = state.tasks.filter((t) => t.day === 'Fri')
  const completedToday = todayTasks.filter((t) => t.completed).length
  const totalSkillsCompleted = state.skills.filter((s) => computeSkillProgress(s) === 100).length
  const recommended = opportunities.slice(0, 3)

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F8F8FC] pb-6">
      {/* Top Personalized Header */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="flex items-center gap-3 text-left min-w-0 active:scale-[0.98] transition-transform"
        >
          <Avatar name={state.user.fullName} size={42} />
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[#5E6175]">Good afternoon,</div>
            <h1 className="text-[19px] font-extrabold text-[#20212B] tracking-tight truncate">
              {firstName} 👋
            </h1>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <div className="px-2.5 py-1.5 rounded-full bg-[#FFFBEB] border border-[#F59E0B]/20 flex items-center gap-1 text-[12px] font-bold text-[#B45309]">
            <Flame size={14} className="text-[#F59E0B] fill-[#F59E0B]" />
            {state.streakDays}d
          </div>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Open notifications"
            className="relative w-10 h-10 rounded-full bg-white card-shadow border border-[#292B68]/[0.06] flex items-center justify-center text-[#20212B] active:scale-95 transition-transform"
          >
            <Bell size={19} />
            {unreadNotifications > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#EF4444] ring-2 ring-white" />
            )}
          </button>
        </div>
      </div>

      <div className="px-5 space-y-5 mt-1">
        {/* Hero Career Readiness Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="hero-gradient rounded-[26px] p-5 text-white card-shadow-lg relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-8 w-40 h-40 rounded-full bg-[#A99BFF]/25 blur-2xl" />
          <div className="flex items-center justify-between gap-4 relative z-10">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10.5px] font-semibold uppercase tracking-wide">
                <Sparkles size={11} />
                Career Readiness
              </div>
              <h2 className="mt-2.5 text-[20px] font-extrabold leading-tight">
                {readiness >= 80
                  ? 'Placement ready!'
                  : readiness >= 60
                  ? 'Strong momentum'
                  : 'Getting started'}
              </h2>
              <p className="mt-1 text-[12.5px] text-white/75 leading-snug">
                {activeApps.length} active applications · {totalSkillsCompleted} skills mastered
              </p>
              <button
                type="button"
                onClick={() => onNavigate('learning', { subTab: 'skills' })}
                className="mt-3.5 inline-flex items-center gap-1 text-[12px] font-semibold text-white bg-white/15 hover:bg-white/25 px-3.5 py-1.5 rounded-full transition-colors"
              >
                Boost score
                <ChevronRight size={14} />
              </button>
            </div>
            <RadialScore value={readiness} size={82} stroke={7} color="#10B981" />
          </div>
        </motion.div>

        {/* Quick Stats Strip */}
        <div className="grid grid-cols-3 gap-2.5">
          <Card onClick={() => onNavigate('applications')} className="p-3.5">
            <div className="w-7 h-7 rounded-xl bg-[#F0EDFF] text-[#7457F5] flex items-center justify-center mb-2">
              <Briefcase size={15} />
            </div>
            <div className="text-[20px] font-extrabold text-[#20212B] leading-none">
              {activeApps.length}
            </div>
            <div className="text-[11px] font-medium text-[#5E6175] mt-1">Active Apps</div>
          </Card>

          <Card onClick={() => onNavigate('explore', { onlySaved: true })} className="p-3.5">
            <div className="w-7 h-7 rounded-xl bg-[#EEF2FF] text-[#292B68] flex items-center justify-center mb-2">
              <Bookmark size={15} />
            </div>
            <div className="text-[20px] font-extrabold text-[#20212B] leading-none">
              {state.savedOpportunityIds.length}
            </div>
            <div className="text-[11px] font-medium text-[#5E6175] mt-1">Saved Roles</div>
          </Card>

          <Card onClick={() => onNavigate('learning', { subTab: 'planner' })} className="p-3.5">
            <div className="w-7 h-7 rounded-xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center mb-2">
              <TrendingUp size={15} />
            </div>
            <div className="text-[20px] font-extrabold text-[#20212B] leading-none">
              {completedToday}/{todayTasks.length || 1}
            </div>
            <div className="text-[11px] font-medium text-[#5E6175] mt-1">Today’s Goals</div>
          </Card>
        </div>

        {/* Active Applications */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15.5px] font-bold text-[#20212B]">Active Applications</h2>
            <button
              type="button"
              onClick={() => onNavigate('applications')}
              className="text-[12.5px] font-semibold text-[#7457F5] flex items-center gap-0.5"
            >
              See all <ChevronRight size={15} />
            </button>
          </div>
          <div className="space-y-2.5">
            {activeApps.slice(0, 2).map((app) => (
              <Card
                key={app.id}
                onClick={() => onOpenApplication(app.id)}
                className="p-3.5 flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#292B68] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                  {app.company
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-[#20212B] truncate">{app.role}</div>
                  <div className="text-[12px] text-[#5E6175] truncate">{app.company}</div>
                </div>
                <StatusBadge status={app.status} />
              </Card>
            ))}
          </div>
        </section>

        {/* Upcoming Learning Goals */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15.5px] font-bold text-[#20212B]">Today’s Learning Goals</h2>
            <button
              type="button"
              onClick={() => onNavigate('learning', { subTab: 'planner' })}
              className="text-[12.5px] font-semibold text-[#7457F5] flex items-center gap-0.5"
            >
              Planner <ChevronRight size={15} />
            </button>
          </div>
          <Card className="p-3.5 divide-y divide-[#292B68]/[0.05]">
            {todayTasks.slice(0, 3).map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onToggleTask(task.id)}
                className="w-full py-2.5 first:pt-0.5 last:pb-0.5 flex items-center gap-3 text-left"
              >
                {task.completed ? (
                  <CheckCircle2 size={20} className="text-[#10B981] shrink-0" />
                ) : (
                  <Circle size={20} className="text-[#A99BFF] shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[13.5px] font-semibold truncate ${
                      task.completed ? 'line-through text-[#8E92A4]' : 'text-[#20212B]'
                    }`}
                  >
                    {task.title}
                  </div>
                  <div className="text-[11px] text-[#8E92A4]">
                    {task.category} · {task.duration}
                  </div>
                </div>
              </button>
            ))}
          </Card>
        </section>

        {/* Skill Development Progress */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15.5px] font-bold text-[#20212B]">Skill Progress</h2>
            <button
              type="button"
              onClick={() => onNavigate('learning', { subTab: 'skills' })}
              className="text-[12.5px] font-semibold text-[#7457F5] flex items-center gap-0.5"
            >
              All skills <ChevronRight size={15} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {state.skills.slice(0, 2).map((skill) => {
              const pct = computeSkillProgress(skill)
              return (
                <Card
                  key={skill.id}
                  onClick={() => onNavigate('learning', { subTab: 'skills', skillId: skill.id })}
                  className="p-3.5"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10.5px] font-semibold text-[#7457F5] bg-[#F0EDFF] px-2 py-0.5 rounded-full">
                      {skill.category}
                    </span>
                    <span className="text-[12px] font-bold text-[#20212B]">{pct}%</span>
                  </div>
                  <div className="text-[13px] font-bold text-[#20212B] line-clamp-1 mb-2.5">
                    {skill.name}
                  </div>
                  <ProgressBar
                    value={pct}
                    color={pct === 100 ? '#10B981' : '#7457F5'}
                    height={6}
                  />
                </Card>
              )
            })}
          </div>
        </section>

        {/* Weekly Progress Summary */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[14.5px] font-bold text-[#20212B]">Weekly Activity</h3>
              <p className="text-[11.5px] text-[#5E6175]">Consistency score · +14% vs last week</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold">
              On Track
            </span>
          </div>
          <div className="flex items-end justify-between gap-2 h-20 pt-1">
            {WEEKLY_ACTIVITY.map((bar, i) => {
              const isToday = i === 4
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full">
                  <div className="w-full flex-1 rounded-full bg-[#F0EDFF] flex items-end overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.score}%` }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={`w-full rounded-full ${
                        isToday ? 'bg-[#10B981]' : bar.score >= 70 ? 'bg-[#7457F5]' : 'bg-[#A99BFF]'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[10.5px] font-semibold ${
                      isToday ? 'text-[#292B68]' : 'text-[#8E92A4]'
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Recommended Opportunities */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#20212B]">Recommended for You</h2>
              <p className="text-[11px] text-[#8E92A4]">Sample internships for prototype</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="text-[12.5px] font-semibold text-[#7457F5] flex items-center gap-0.5"
            >
              Explore <ChevronRight size={15} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
            {recommended.map((opp) => {
              const saved = state.savedOpportunityIds.includes(opp.id)
              return (
                <div
                  key={opp.id}
                  onClick={() => onOpenOpportunity(opp.id)}
                  className="w-[248px] shrink-0 bg-white rounded-[22px] p-4 card-shadow border border-[#292B68]/[0.05] cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-10 h-10 rounded-xl text-white font-bold text-[12px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: opp.brandColor }}
                    >
                      {opp.companyInitials}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleSave(opp.id)
                      }}
                      aria-label={saved ? 'Remove bookmark' : 'Save internship'}
                      className="w-8 h-8 rounded-full bg-[#F8F8FC] flex items-center justify-center text-[#292B68]"
                    >
                      <Bookmark
                        size={16}
                        className={saved ? 'fill-[#7457F5] text-[#7457F5]' : 'text-[#8E92A4]'}
                      />
                    </button>
                  </div>
                  <div className="mt-3 text-[14.5px] font-bold text-[#20212B] truncate">
                    {opp.role}
                  </div>
                  <div className="text-[12px] text-[#5E6175] truncate">{opp.company}</div>
                  <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                      {opp.matchScore}% match
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F8F8FC] text-[#5E6175] text-[10px] font-medium">
                      {opp.workMode}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[10px] font-semibold">
                      Sample
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
