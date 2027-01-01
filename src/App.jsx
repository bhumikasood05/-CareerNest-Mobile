import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Smartphone } from 'lucide-react'
import { SAMPLE_OPPORTUNITIES } from './data/seedData'
import { loadAppState, resetAppState, saveAppState } from './utils/storage'
import { BottomNav } from './components/BottomNav'
import { Toast } from './components/UI'
import { SplashScreen } from './screens/SplashScreen'
import { OnboardingScreen } from './screens/OnboardingScreen'
import { AuthScreen } from './screens/AuthScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ExploreScreen } from './screens/ExploreScreen'
import { ApplicationsScreen } from './screens/ApplicationsScreen'
import { LearningScreen } from './screens/LearningScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { NotificationsScreen } from './screens/NotificationsScreen'

const VIEWPORT_OPTIONS = [375, 390, 430]

export default function App() {
  const [state, setState] = useState(() => loadAppState())
  const [phase, setPhase] = useState('splash') // 'splash' | 'onboarding' | 'auth' | 'app'
  const [activeTab, setActiveTab] = useState('home')
  const [showNotifications, setShowNotifications] = useState(false)
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(null)
  const [selectedApplicationId, setSelectedApplicationId] = useState(null)
  const [selectedSkillId, setSelectedSkillId] = useState(null)
  const [learningSubTab, setLearningSubTab] = useState('skills')
  const [exploreOnlySaved, setExploreOnlySaved] = useState(false)
  const [toast, setToast] = useState(null)
  const [previewWidth, setPreviewWidth] = useState(390)
  const toastTimer = useRef(null)

  useEffect(() => {
    saveAppState(state)
  }, [state])

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), message, type })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const pushNotification = useCallback((title, body, type = 'application') => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `notif-${Date.now()}`,
          type,
          title,
          body,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }))
  }, [])

  const handleSplashFinish = useCallback(() => {
    if (!state.hasOnboarded) {
      setPhase('onboarding')
    } else if (!state.isAuthenticated) {
      setPhase('auth')
    } else {
      setPhase('app')
    }
  }, [state.hasOnboarded, state.isAuthenticated])

  const handleOnboardingComplete = () => {
    setState((prev) => ({ ...prev, hasOnboarded: true }))
    setPhase(state.isAuthenticated ? 'app' : 'auth')
  }

  const handleAuthSuccess = ({ fullName, email, isNewUser }) => {
    setState((prev) => ({
      ...prev,
      hasOnboarded: true,
      isAuthenticated: true,
      user: {
        ...prev.user,
        fullName: fullName || prev.user.fullName,
        email: email || prev.user.email,
      },
    }))
    setActiveTab('home')
    setPhase('app')
    showToast(isNewUser ? `Welcome to CareerNest, ${fullName.split(' ')[0]}!` : 'Welcome back!')
  }

  const handleNavigate = (tab, opts = {}) => {
    setShowNotifications(false)
    setActiveTab(tab)
    if (tab !== 'explore') {
      setSelectedOpportunityId(null)
      setExploreOnlySaved(false)
    } else {
      setExploreOnlySaved(!!opts.onlySaved)
    }
    if (tab !== 'applications') setSelectedApplicationId(null)
    if (tab === 'learning') {
      if (opts.subTab) setLearningSubTab(opts.subTab)
      if (opts.skillId) setSelectedSkillId(opts.skillId)
      else setSelectedSkillId(null)
    } else {
      setSelectedSkillId(null)
    }
  }

  const handleToggleSave = (oppId) => {
    const opp = SAMPLE_OPPORTUNITIES.find((o) => o.id === oppId)
    setState((prev) => {
      const exists = prev.savedOpportunityIds.includes(oppId)
      const next = exists
        ? prev.savedOpportunityIds.filter((id) => id !== oppId)
        : [oppId, ...prev.savedOpportunityIds]
      return { ...prev, savedOpportunityIds: next }
    })
    const wasSaved = state.savedOpportunityIds.includes(oppId)
    showToast(
      wasSaved
        ? `Removed ${opp?.company || 'role'} from saved`
        : `Saved ${opp?.role || 'internship'}!`,
      wasSaved ? 'info' : 'success'
    )
  }

  const handleApplyOpportunity = (opp) => {
    if (state.applications.some((a) => a.opportunityId === opp.id)) {
      showToast('Already tracked in your Applications list.', 'info')
      return
    }
    const newApp = {
      id: `app-${Date.now()}`,
      opportunityId: opp.id,
      company: opp.company,
      role: opp.role,
      location: opp.location,
      workMode: opp.workMode,
      stipend: opp.stipend,
      status: 'Applied',
      appliedDate: '2027-01-01',
      notes: 'Applied from CareerNest Explore (sample opportunity).',
    }
    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
    }))
    pushNotification(
      'Application added',
      `${opp.role} at ${opp.company} is now tracked as Applied.`,
      'application'
    )
    showToast(`Added ${opp.company} to Applications!`)
  }

  const handleAddApplication = (payload) => {
    const newApp = {
      id: `app-${Date.now()}`,
      opportunityId: null,
      ...payload,
    }
    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
    }))
    pushNotification(
      'New application tracked',
      `${payload.role} at ${payload.company} (${payload.status}).`,
      'application'
    )
    showToast('Application added to tracker!')
  }

  const handleUpdateApplication = (id, updates) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }))
    if (updates.status) {
      showToast(`Status updated to ${updates.status}`)
    } else {
      showToast('Application updated!')
    }
  }

  const handleDeleteApplication = (id) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((a) => a.id !== id),
    }))
    showToast('Application deleted', 'info')
  }

  const handleAddSkill = (payload) => {
    const newSkill = {
      id: `skill-${Date.now()}`,
      name: payload.name.trim(),
      category: payload.category,
      targetLevel: payload.targetLevel || 'Intermediate',
      description: `Focused learning track for ${payload.name.trim()}.`,
      milestones: [
        {
          id: `m-${Date.now()}`,
          title: payload.firstMilestone?.trim() || 'Learn core concepts & fundamentals',
          completed: false,
        },
        {
          id: `m-${Date.now() + 1}`,
          title: 'Build a small hands-on practice project',
          completed: false,
        },
      ],
    }
    setState((prev) => ({ ...prev, skills: [newSkill, ...prev.skills] }))
    showToast(`Added "${newSkill.name}" skill track!`)
  }

  const handleToggleMilestone = (skillId, milestoneId) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id !== skillId
          ? s
          : {
              ...s,
              milestones: s.milestones.map((m) =>
                m.id === milestoneId ? { ...m, completed: !m.completed } : m
              ),
            }
      ),
    }))
    showToast('Skill progress updated!')
  }

  const handleAddMilestone = (skillId, title) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id !== skillId
          ? s
          : {
              ...s,
              milestones: [
                ...s.milestones,
                { id: `m-${Date.now()}`, title, completed: false },
              ],
            }
      ),
    }))
    showToast('Milestone added!')
  }

  const handleToggleTask = (taskId) => {
    let completedNow = false
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== taskId) return t
        completedNow = !t.completed
        return { ...t, completed: !t.completed }
      }),
    }))
    showToast(completedNow ? 'Goal completed! Nice momentum.' : 'Goal marked active', completedNow ? 'success' : 'info')
  }

  const handleAddTask = (payload) => {
    const task = {
      id: `task-${Date.now()}`,
      title: payload.title.trim(),
      category: payload.category || 'Learning',
      day: payload.day || 'Fri',
      duration: payload.duration || '30 min',
      completed: false,
    }
    setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }))
    showToast(`Goal added for ${task.day}!`)
  }

  const handleSaveProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, ...updates },
    }))
    showToast('Profile saved!')
  }

  const handleMarkNotifRead = (id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }))
  }

  const handleMarkAllNotifsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
    showToast('All notifications marked read', 'info')
  }

  const handleResetDemo = () => {
    const fresh = resetAppState()
    setState({ ...fresh, hasOnboarded: true, isAuthenticated: true })
    setActiveTab('home')
    setSelectedOpportunityId(null)
    setSelectedApplicationId(null)
    setSelectedSkillId(null)
    showToast('Sample prototype data reset!')
  }

  const unreadNotifications = state.notifications.filter((n) => !n.read).length
  const appliedOpportunityIds = state.applications
    .map((a) => a.opportunityId)
    .filter(Boolean)

  const hideBottomNav =
    phase !== 'app' ||
    showNotifications ||
    !!selectedOpportunityId ||
    !!selectedApplicationId ||
    !!selectedSkillId

  const renderAppBody = () => {
    if (showNotifications) {
      return (
        <NotificationsScreen
          notifications={state.notifications}
          onBack={() => setShowNotifications(false)}
          onMarkRead={handleMarkNotifRead}
          onMarkAllRead={handleMarkAllNotifsRead}
        />
      )
    }

    if (activeTab === 'home') {
      return (
        <HomeScreen
          state={state}
          opportunities={SAMPLE_OPPORTUNITIES}
          unreadNotifications={unreadNotifications}
          onOpenNotifications={() => setShowNotifications(true)}
          onNavigate={handleNavigate}
          onOpenOpportunity={(id) => {
            setSelectedOpportunityId(id)
            setActiveTab('explore')
          }}
          onToggleSave={handleToggleSave}
          onToggleTask={handleToggleTask}
          onOpenApplication={(id) => {
            setSelectedApplicationId(id)
            setActiveTab('applications')
          }}
        />
      )
    }

    if (activeTab === 'explore') {
      return (
        <ExploreScreen
          key={exploreOnlySaved ? 'saved' : 'all'}
          opportunities={SAMPLE_OPPORTUNITIES}
          savedIds={state.savedOpportunityIds}
          appliedOpportunityIds={appliedOpportunityIds}
          initialOnlySaved={exploreOnlySaved}
          selectedOpportunityId={selectedOpportunityId}
          onSelectOpportunity={setSelectedOpportunityId}
          onToggleSave={handleToggleSave}
          onApply={handleApplyOpportunity}
        />
      )
    }

    if (activeTab === 'applications') {
      return (
        <ApplicationsScreen
          applications={state.applications}
          selectedApplicationId={selectedApplicationId}
          onSelectApplication={setSelectedApplicationId}
          onAddApplication={handleAddApplication}
          onUpdateApplication={handleUpdateApplication}
          onDeleteApplication={handleDeleteApplication}
        />
      )
    }

    if (activeTab === 'learning') {
      return (
        <LearningScreen
          skills={state.skills}
          tasks={state.tasks}
          subTab={learningSubTab}
          onChangeSubTab={setLearningSubTab}
          selectedSkillId={selectedSkillId}
          onSelectSkill={setSelectedSkillId}
          onAddSkill={handleAddSkill}
          onToggleMilestone={handleToggleMilestone}
          onAddMilestone={handleAddMilestone}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
        />
      )
    }

    return (
      <ProfileScreen
        user={state.user}
        onSaveProfile={handleSaveProfile}
        onReplayOnboarding={() => {
          setShowNotifications(false)
          setPhase('onboarding')
        }}
        onResetDemo={handleResetDemo}
        onSignOut={() => {
          setState((prev) => ({ ...prev, isAuthenticated: false }))
          setPhase('auth')
          showToast('Signed out', 'info')
        }}
      />
    )
  }

  return (
    <div className="min-h-dvh w-full studio-backdrop flex flex-col items-center justify-center sm:py-6 sm:px-4">
      <Toast toast={toast} />

      {/* Desktop Preview Toolbar (hidden on real mobile screens) */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[430px] mb-3 px-1">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-[#292B68]">
          <Smartphone size={14} className="text-[#7457F5]" />
          <span>CareerNest Mobile Prototype</span>
        </div>
        <div className="flex items-center gap-1 bg-white/80 backdrop-blur rounded-full p-1 border border-[#292B68]/[0.08] shadow-sm">
          {VIEWPORT_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setPreviewWidth(w)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                previewWidth === w
                  ? 'bg-[#292B68] text-white'
                  : 'text-[#5E6175] hover:text-[#292B68]'
              }`}
            >
              {w}px
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Device Frame on Desktop / Edge-to-edge on Mobile */}
      <div
        style={{ '--preview-w': `${previewWidth}px` }}
        className="w-full h-dvh sm:w-[var(--preview-w)] sm:h-[820px] sm:max-h-[calc(100dvh-5.5rem)] bg-[#F8F8FC] sm:rounded-[40px] sm:border-[8px] sm:border-[#20212B] sm:shadow-[0_28px_70px_rgba(41,43,104,0.22)] overflow-hidden flex flex-col relative transition-all duration-300"
      >
        <AnimatePresence mode="wait">
          {phase === 'splash' && (
            <motion.div
              key="splash"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <SplashScreen onFinish={handleSplashFinish} />
            </motion.div>
          )}

          {phase === 'onboarding' && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <OnboardingScreen onComplete={handleOnboardingComplete} />
            </motion.div>
          )}

          {phase === 'auth' && (
            <motion.div
              key="auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <AuthScreen
                defaultName={state.user.fullName}
                defaultEmail={state.user.email}
                onAuthSuccess={handleAuthSuccess}
                onNotify={showToast}
              />
            </motion.div>
          )}

          {phase === 'app' && (
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <div className="flex-1 flex flex-col overflow-hidden">{renderAppBody()}</div>
              {!hideBottomNav && (
                <BottomNav
                  activeTab={activeTab}
                  onChange={(tab) => handleNavigate(tab)}
                  unreadAppsCount={state.applications.filter((a) => a.status === 'Interview').length}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
