import React, { useMemo, useState } from 'react'
import {
  Plus,
  CheckCircle2,
  Circle,
  Trophy,
  Clock,
  ChevronRight,
  CalendarDays,
  BookOpen,
} from 'lucide-react'
import { BottomSheet, Card, EmptyState, ProgressBar, ScreenHeader } from '../components/UI'
import { SKILL_CATEGORIES, getWeekDays } from '../data/seedData'
import { computeSkillProgress } from '../utils/storage'

export function LearningScreen({
  skills,
  tasks,
  subTab,
  onChangeSubTab,
  selectedSkillId,
  onSelectSkill,
  onAddSkill,
  onToggleMilestone,
  onAddMilestone,
  onToggleTask,
  onAddTask,
}) {
  const weekDays = useMemo(() => getWeekDays(), [])
  const [selectedDay, setSelectedDay] = useState('Fri')
  const [skillSheetOpen, setSkillSheetOpen] = useState(false)
  const [taskSheetOpen, setTaskSheetOpen] = useState(false)

  const [newSkill, setNewSkill] = useState({
    name: '',
    category: 'Technical',
    targetLevel: 'Intermediate',
    description: '',
    firstMilestone: '',
  })
  const [newMilestoneText, setNewMilestoneText] = useState('')
  const [newTask, setNewTask] = useState({
    title: '',
    category: 'Technical',
    day: 'Fri',
    duration: '30 min',
  })

  const selectedSkill = useMemo(
    () => skills.find((s) => s.id === selectedSkillId) || null,
    [skills, selectedSkillId]
  )

  const completedSkills = skills.filter((s) => computeSkillProgress(s) === 100)
  const inProgressSkills = skills.filter((s) => computeSkillProgress(s) < 100)

  const dayTasks = tasks.filter((t) => t.day === selectedDay)
  const dayDone = dayTasks.filter((t) => t.completed).length
  const dayPct = dayTasks.length > 0 ? Math.round((dayDone / dayTasks.length) * 100) : 0

  const overallTaskDone = tasks.filter((t) => t.completed).length
  const overallTaskPct = tasks.length > 0 ? Math.round((overallTaskDone / tasks.length) * 100) : 0

  // Skill Detail Screen
  if (selectedSkill) {
    const pct = computeSkillProgress(selectedSkill)
    const doneCount = selectedSkill.milestones.filter((m) => m.completed).length

    return (
      <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
        <ScreenHeader
          title={selectedSkill.name}
          subtitle={`${selectedSkill.category} · ${selectedSkill.targetLevel}`}
          onBack={() => onSelectSkill(null)}
        />

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8 space-y-4">
          <div className="hero-gradient rounded-[24px] p-5 text-white card-shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
                {pct === 100 ? 'Completed Skill' : 'In Progress'}
              </span>
              <span className="text-[24px] font-extrabold">{pct}%</span>
            </div>
            <p className="text-[13px] text-white/80 leading-relaxed mb-3.5">
              {selectedSkill.description}
            </p>
            <ProgressBar value={pct} color="#10B981" track="rgba(255,255,255,0.22)" height={8} />
            <div className="mt-2 text-[11.5px] text-white/75 font-medium">
              {doneCount} of {selectedSkill.milestones.length} milestones completed
            </div>
          </div>

          <Card className="p-4">
            <h3 className="text-[15px] font-bold text-[#20212B] mb-3">Learning Milestones</h3>
            <div className="divide-y divide-[#292B68]/[0.05]">
              {selectedSkill.milestones.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onToggleMilestone(selectedSkill.id, m.id)}
                  className="w-full py-3 first:pt-1 last:pb-1 flex items-center gap-3 text-left"
                >
                  {m.completed ? (
                    <CheckCircle2 size={21} className="text-[#10B981] shrink-0" />
                  ) : (
                    <Circle size={21} className="text-[#A99BFF] shrink-0" />
                  )}
                  <span
                    className={`text-[13.5px] font-medium leading-snug ${
                      m.completed ? 'line-through text-[#8E92A4]' : 'text-[#20212B]'
                    }`}
                  >
                    {m.title}
                  </span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!newMilestoneText.trim()) return
                onAddMilestone(selectedSkill.id, newMilestoneText.trim())
                setNewMilestoneText('')
              }}
              className="mt-4 pt-3 border-t border-[#292B68]/[0.06] flex gap-2"
            >
              <input
                type="text"
                value={newMilestoneText}
                onChange={(e) => setNewMilestoneText(e.target.value)}
                placeholder="Add a milestone..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.08] text-[13px] outline-none focus:border-[#7457F5]"
              />
              <button
                type="submit"
                className="px-3.5 py-2.5 rounded-xl bg-[#292B68] text-white text-[13px] font-semibold active:scale-95"
              >
                Add
              </button>
            </form>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-extrabold text-[#20212B] tracking-tight">Learning</h1>
            <p className="text-[12px] text-[#5E6175]">Build skills & complete weekly goals</p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (subTab === 'skills') {
                setSkillSheetOpen(true)
              } else {
                setNewTask((t) => ({ ...t, day: selectedDay }))
                setTaskSheetOpen(true)
              }
            }}
            className="px-3.5 py-2 rounded-full bg-[#292B68] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Plus size={15} strokeWidth={2.4} />
            {subTab === 'skills' ? 'Skill' : 'Goal'}
          </button>
        </div>

        {/* Segmented Control */}
        <div className="mt-3.5 p-1 rounded-2xl bg-[#EFEFF7] grid grid-cols-2 gap-1">
          {[
            { id: 'skills', label: 'Skills', icon: BookOpen },
            { id: 'planner', label: 'Weekly Planner', icon: CalendarDays },
          ].map((tab) => {
            const active = subTab === tab.id
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeSubTab(tab.id)}
                className={`py-2.5 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  active
                    ? 'bg-white text-[#292B68] shadow-sm'
                    : 'text-[#5E6175]'
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 pt-2 space-y-4">
        {subTab === 'skills' ? (
          <>
            {/* Summary Strip */}
            <div className="grid grid-cols-2 gap-2.5">
              <Card className="p-3.5">
                <div className="text-[11px] font-medium text-[#8E92A4]">In Progress</div>
                <div className="text-[22px] font-extrabold text-[#292B68] mt-0.5">
                  {inProgressSkills.length}
                </div>
              </Card>
              <Card className="p-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-medium text-[#8E92A4]">Completed</div>
                  <Trophy size={15} className="text-[#10B981]" />
                </div>
                <div className="text-[22px] font-extrabold text-[#10B981] mt-0.5">
                  {completedSkills.length}
                </div>
              </Card>
            </div>

            {/* Active Skills */}
            <section className="space-y-2.5">
              <h2 className="text-[14.5px] font-bold text-[#20212B]">Active Skill Tracks</h2>
              {inProgressSkills.map((skill) => {
                const pct = computeSkillProgress(skill)
                const done = skill.milestones.filter((m) => m.completed).length
                return (
                  <Card
                    key={skill.id}
                    onClick={() => onSelectSkill(skill.id)}
                    className="p-4"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="px-2 py-0.5 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[10.5px] font-semibold">
                          {skill.category}
                        </span>
                        <h3 className="text-[15px] font-bold text-[#20212B] mt-1.5">{skill.name}</h3>
                      </div>
                      <div className="flex items-center gap-1 text-[13px] font-bold text-[#292B68]">
                        {pct}%
                        <ChevronRight size={15} className="text-[#8E92A4]" />
                      </div>
                    </div>
                    <ProgressBar value={pct} color="#7457F5" height={7} />
                    <div className="mt-2 text-[11.5px] text-[#8E92A4]">
                      {done}/{skill.milestones.length} milestones · Target: {skill.targetLevel}
                    </div>
                  </Card>
                )
              })}
            </section>

            {/* Completed Skills */}
            {completedSkills.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-[14.5px] font-bold text-[#20212B]">Completed Skills</h2>
                {completedSkills.map((skill) => (
                  <Card
                    key={skill.id}
                    onClick={() => onSelectSkill(skill.id)}
                    className="p-4 border-[#10B981]/25 bg-[#ECFDF5]/40"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                          <Trophy size={19} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[14.5px] font-bold text-[#20212B] truncate">
                            {skill.name}
                          </h3>
                          <p className="text-[11.5px] text-[#059669] font-medium">
                            100% mastered · {skill.milestones.length} milestones
                          </p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-[#10B981] shrink-0" />
                    </div>
                  </Card>
                ))}
              </section>
            )}
          </>
        ) : (
          <>
            {/* Weekly Overall Card */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[12px] font-semibold text-[#5E6175]">This Week’s Progress</div>
                  <div className="text-[18px] font-extrabold text-[#20212B]">
                    {overallTaskDone} of {tasks.length} goals done
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[12px] font-bold">
                  {overallTaskPct}%
                </span>
              </div>
              <ProgressBar value={overallTaskPct} color="#10B981" height={7} />
            </Card>

            {/* 7-day Calendar Strip */}
            <div className="grid grid-cols-7 gap-1.5">
              {weekDays.map((d) => {
                const active = selectedDay === d.key
                const count = tasks.filter((t) => t.day === d.key).length
                const allDone =
                  count > 0 && tasks.filter((t) => t.day === d.key).every((t) => t.completed)
                return (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setSelectedDay(d.key)}
                    className={`py-2.5 rounded-2xl flex flex-col items-center gap-1 transition-all active:scale-95 ${
                      active
                        ? 'bg-[#292B68] text-white shadow-md shadow-[#292B68]/20'
                        : 'bg-white text-[#5E6175] border border-[#292B68]/[0.06]'
                    }`}
                  >
                    <span className="text-[10px] font-semibold opacity-75">{d.label}</span>
                    <span className="text-[14px] font-bold">{d.dateNum}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        allDone
                          ? 'bg-[#10B981]'
                          : count > 0
                          ? active
                            ? 'bg-[#A99BFF]'
                            : 'bg-[#7457F5]'
                          : 'bg-transparent'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* Selected Day Goals */}
            <div className="flex items-center justify-between pt-1">
              <h2 className="text-[15px] font-bold text-[#20212B]">{selectedDay}’s Learning Goals</h2>
              <span className="text-[12px] font-semibold text-[#7457F5]">
                {dayDone}/{dayTasks.length} ({dayPct}%)
              </span>
            </div>

            {dayTasks.length === 0 ? (
              <EmptyState
                icon={CalendarDays}
                title={`No goals for ${selectedDay}`}
                description="Add a short study session or interview prep task to keep your streak alive."
                actionLabel="Add learning goal"
                onAction={() => {
                  setNewTask((t) => ({ ...t, day: selectedDay }))
                  setTaskSheetOpen(true)
                }}
              />
            ) : (
              <div className="space-y-2.5">
                {dayTasks.map((task) => (
                  <Card
                    key={task.id}
                    onClick={() => onToggleTask(task.id)}
                    className={`p-3.5 flex items-center gap-3 ${
                      task.completed ? 'opacity-80 bg-[#ECFDF5]/35 border-[#10B981]/20' : ''
                    }`}
                  >
                    {task.completed ? (
                      <CheckCircle2 size={22} className="text-[#10B981] shrink-0" />
                    ) : (
                      <Circle size={22} className="text-[#A99BFF] shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[14px] font-semibold leading-snug ${
                          task.completed ? 'line-through text-[#8E92A4]' : 'text-[#20212B]'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11.5px] text-[#8E92A4]">
                        <span className="px-2 py-0.5 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[10px] font-semibold">
                          {task.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={11} />
                          {task.duration}
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Skill Sheet */}
      <BottomSheet
        open={skillSheetOpen}
        onClose={() => setSkillSheetOpen(false)}
        title="Add New Skill"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!newSkill.name.trim()) return
            onAddSkill(newSkill)
            setNewSkill({
              name: '',
              category: 'Technical',
              targetLevel: 'Intermediate',
              description: '',
              firstMilestone: '',
            })
            setSkillSheetOpen(false)
          }}
          className="space-y-3.5"
        >
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
              Skill Name *
            </label>
            <input
              type="text"
              required
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              placeholder="e.g. System Design Basics"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Category</label>
              <select
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                className="w-full px-3 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
              >
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
                Target Level
              </label>
              <input
                type="text"
                value={newSkill.targetLevel}
                onChange={(e) => setNewSkill({ ...newSkill, targetLevel: e.target.value })}
                placeholder="Job-Ready"
                className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
              First Milestone
            </label>
            <input
              type="text"
              value={newSkill.firstMilestone}
              onChange={(e) => setNewSkill({ ...newSkill, firstMilestone: e.target.value })}
              placeholder="e.g. Complete intro guide & notes"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#292B68] text-white text-[14.5px] font-semibold active:scale-[0.985]"
          >
            Add Skill Track
          </button>
        </form>
      </BottomSheet>

      {/* Add Task Sheet */}
      <BottomSheet
        open={taskSheetOpen}
        onClose={() => setTaskSheetOpen(false)}
        title="Add Learning Goal"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!newTask.title.trim()) return
            onAddTask(newTask)
            setNewTask({
              title: '',
              category: 'Technical',
              day: selectedDay,
              duration: '30 min',
            })
            setTaskSheetOpen(false)
          }}
          className="space-y-3.5"
        >
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
              Goal Title *
            </label>
            <input
              type="text"
              required
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="e.g. Review React hooks flashcards"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Day</label>
              <select
                value={newTask.day}
                onChange={(e) => setNewTask({ ...newTask, day: e.target.value })}
                className="w-full px-2.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px]"
              >
                {weekDays.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.key}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Duration</label>
              <input
                type="text"
                value={newTask.duration}
                onChange={(e) => setNewTask({ ...newTask, duration: e.target.value })}
                placeholder="30 min"
                className="w-full px-2.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Focus</label>
              <input
                type="text"
                value={newTask.category}
                onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                placeholder="Design"
                className="w-full px-2.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px]"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#292B68] text-white text-[14.5px] font-semibold active:scale-[0.985]"
          >
            Add to Planner
          </button>
        </form>
      </BottomSheet>
    </div>
  )
}
