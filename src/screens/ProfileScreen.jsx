import React, { useState } from 'react'
import {
  Pencil,
  GraduationCap,
  MapPin,
  Sparkles,
  RotateCcw,
  LogOut,
  RefreshCw,
} from 'lucide-react'
import { Avatar, BottomSheet, Card, ProgressBar } from '../components/UI'
import { computeProfileCompletion } from '../utils/storage'

export function ProfileScreen({
  user,
  onSaveProfile,
  onReplayOnboarding,
  onResetDemo,
  onSignOut,
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [form, setForm] = useState({
    fullName: user.fullName || '',
    headline: user.headline || '',
    university: user.university || '',
    degree: user.degree || '',
    graduationYear: user.graduationYear || '',
    location: user.location || '',
    bio: user.bio || '',
    skillsText: (user.skills || []).join(', '),
    interestsText: (user.interests || []).join(', '),
  })

  const completion = computeProfileCompletion(user)

  const openEditor = () => {
    setForm({
      fullName: user.fullName || '',
      headline: user.headline || '',
      university: user.university || '',
      degree: user.degree || '',
      graduationYear: user.graduationYear || '',
      location: user.location || '',
      bio: user.bio || '',
      skillsText: (user.skills || []).join(', '),
      interestsText: (user.interests || []).join(', '),
    })
    setEditOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.fullName.trim()) return
    onSaveProfile({
      fullName: form.fullName.trim(),
      headline: form.headline.trim(),
      university: form.university.trim(),
      degree: form.degree.trim(),
      graduationYear: form.graduationYear.trim(),
      location: form.location.trim(),
      bio: form.bio.trim(),
      skills: form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      interests: form.interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    })
    setEditOpen(false)
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F8F8FC] pb-6">
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <h1 className="text-[22px] font-extrabold text-[#20212B] tracking-tight">Profile</h1>
        <button
          type="button"
          onClick={openEditor}
          className="px-3.5 py-2 rounded-full bg-white card-shadow border border-[#292B68]/[0.08] text-[#292B68] text-[12.5px] font-semibold inline-flex items-center gap-1.5 active:scale-95"
        >
          <Pencil size={14} />
          Edit
        </button>
      </div>

      <div className="px-5 space-y-4 mt-2">
        {/* Identity Card */}
        <Card className="p-5 flex flex-col items-center text-center">
          <Avatar name={user.fullName} size={74} />
          <h2 className="mt-3 text-[20px] font-extrabold text-[#20212B]">{user.fullName}</h2>
          <p className="text-[12.5px] text-[#7457F5] font-semibold mt-0.5">{user.headline}</p>
          <div className="inline-flex items-center gap-1 text-[12px] text-[#8E92A4] mt-1.5">
            <MapPin size={13} />
            {user.location}
          </div>
          {user.bio && (
            <p className="mt-3 text-[13px] text-[#5E6175] leading-relaxed">{user.bio}</p>
          )}
        </Card>

        {/* Profile Completion Card */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13.5px] font-bold text-[#20212B]">Profile Completion</span>
            <span
              className={`text-[13px] font-extrabold ${
                completion === 100 ? 'text-[#10B981]' : 'text-[#7457F5]'
              }`}
            >
              {completion}%
            </span>
          </div>
          <ProgressBar
            value={completion}
            color={completion === 100 ? '#10B981' : '#7457F5'}
            height={7}
          />
          <p className="mt-2 text-[11.5px] text-[#8E92A4]">
            {completion === 100
              ? 'All key student profile sections are complete.'
              : 'Complete missing details to strengthen your placement profile.'}
          </p>
        </Card>

        {/* Education */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F0EDFF] text-[#7457F5] flex items-center justify-center">
              <GraduationCap size={17} />
            </div>
            <h3 className="text-[14.5px] font-bold text-[#20212B]">Education</h3>
          </div>
          <div className="text-[14px] font-semibold text-[#20212B]">{user.university}</div>
          <div className="text-[12.5px] text-[#5E6175] mt-0.5">
            {user.degree} · Class of {user.graduationYear}
          </div>
        </Card>

        {/* Skills */}
        <Card className="p-4">
          <h3 className="text-[14.5px] font-bold text-[#20212B] mb-2.5">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {(user.skills || []).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full bg-[#F0EDFF] text-[#292B68] text-[12px] font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>

        {/* Career Interests */}
        <Card className="p-4">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Sparkles size={15} className="text-[#7457F5]" />
            <h3 className="text-[14.5px] font-bold text-[#20212B]">Career Interests</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(user.interests || []).map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[12px] font-semibold"
              >
                {interest}
              </span>
            ))}
          </div>
        </Card>

        {/* Prototype Controls */}
        <Card className="p-2 divide-y divide-[#292B68]/[0.05]">
          <button
            type="button"
            onClick={onReplayOnboarding}
            className="w-full px-3 py-3 flex items-center gap-3 text-left text-[13.5px] font-semibold text-[#20212B]"
          >
            <RotateCcw size={16} className="text-[#7457F5]" />
            Replay Onboarding
          </button>
          <button
            type="button"
            onClick={onResetDemo}
            className="w-full px-3 py-3 flex items-center gap-3 text-left text-[13.5px] font-semibold text-[#20212B]"
          >
            <RefreshCw size={16} className="text-[#10B981]" />
            Reset Prototype Sample Data
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full px-3 py-3 flex items-center gap-3 text-left text-[13.5px] font-semibold text-[#DC2626]"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </Card>
      </div>

      {/* Edit Profile Sheet */}
      <BottomSheet open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Headline</label>
            <input
              type="text"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">University</label>
            <input
              type="text"
              value={form.university}
              onChange={(e) => setForm({ ...form, university: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Degree</label>
              <input
                type="text"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
                Grad Year
              </label>
              <input
                type="text"
                value={form.graduationYear}
                onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
              Skills (comma-separated)
            </label>
            <input
              type="text"
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">
              Interests (comma-separated)
            </label>
            <input
              type="text"
              value={form.interestsText}
              onChange={(e) => setForm({ ...form, interestsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5] resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#292B68] text-white text-[14.5px] font-semibold active:scale-[0.985]"
          >
            Save Changes
          </button>
        </form>
      </BottomSheet>
    </div>
  )
}
