import { STORAGE_KEY, getInitialState } from '../data/seedData'

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return getInitialState()
    const parsed = JSON.parse(raw)
    const fallback = getInitialState()
    return {
      ...fallback,
      ...parsed,
      user: { ...fallback.user, ...(parsed.user || {}) },
      applications: Array.isArray(parsed.applications) ? parsed.applications : fallback.applications,
      savedOpportunityIds: Array.isArray(parsed.savedOpportunityIds)
        ? parsed.savedOpportunityIds
        : fallback.savedOpportunityIds,
      skills: Array.isArray(parsed.skills) ? parsed.skills : fallback.skills,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : fallback.tasks,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : fallback.notifications,
    }
  } catch {
    return getInitialState()
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore storage quota errors
  }
}

export function resetAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
  return getInitialState()
}

export function computeSkillProgress(skill) {
  if (!skill.milestones || skill.milestones.length === 0) return 0
  const done = skill.milestones.filter((m) => m.completed).length
  return Math.round((done / skill.milestones.length) * 100)
}

export function computeProfileCompletion(user) {
  const fields = [
    user.fullName,
    user.email,
    user.headline,
    user.university,
    user.degree,
    user.graduationYear,
    user.location,
    user.bio,
  ]
  const filledFields = fields.filter((f) => typeof f === 'string' && f.trim().length > 0).length
  const hasSkills = Array.isArray(user.skills) && user.skills.length > 0 ? 1 : 0
  const hasInterests = Array.isArray(user.interests) && user.interests.length > 0 ? 1 : 0
  return Math.round(((filledFields + hasSkills + hasInterests) / (fields.length + 2)) * 100)
}

export function computeCareerReadiness(state) {
  const profilePct = computeProfileCompletion(state.user)
  const avgSkillPct =
    state.skills.length > 0
      ? Math.round(
          state.skills.reduce((sum, s) => sum + computeSkillProgress(s), 0) / state.skills.length
        )
      : 0
  const taskPct =
    state.tasks.length > 0
      ? Math.round((state.tasks.filter((t) => t.completed).length / state.tasks.length) * 100)
      : 0
  const appBoost = Math.min(100, state.applications.length * 22)
  return Math.min(99, Math.round(profilePct * 0.25 + avgSkillPct * 0.35 + taskPct * 0.2 + appBoost * 0.2))
}
