import React, { useMemo, useState } from 'react'
import {
  Plus,
  Search,
  Calendar,
  MapPin,
  Briefcase,
  Trash2,
  Pencil,
  X,
} from 'lucide-react'
import {
  BottomSheet,
  Card,
  Chip,
  EmptyState,
  ScreenHeader,
  StatusBadge,
} from '../components/UI'
import { STATUS_OPTIONS } from '../data/seedData'

const EMPTY_FORM = {
  company: '',
  role: '',
  location: 'Remote',
  workMode: 'Remote',
  stipend: '',
  status: 'Applied',
  appliedDate: '2027-01-01',
  notes: '',
}

export function ApplicationsScreen({
  applications,
  selectedApplicationId,
  onSelectApplication,
  onAddApplication,
  onUpdateApplication,
  onDeleteApplication,
}) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  const selected = useMemo(
    () => applications.find((a) => a.id === selectedApplicationId) || null,
    [applications, selectedApplicationId]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return applications.filter((app) => {
      if (statusFilter !== 'All' && app.status !== statusFilter) return false
      if (!q) return true
      return (
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        (app.location || '').toLowerCase().includes(q)
      )
    })
  }, [applications, query, statusFilter])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setError('')
    setSheetOpen(true)
  }

  const openEdit = (app) => {
    setEditingId(app.id)
    setForm({
      company: app.company || '',
      role: app.role || '',
      location: app.location || '',
      workMode: app.workMode || 'Remote',
      stipend: app.stipend || '',
      status: app.status || 'Applied',
      appliedDate: app.appliedDate || '2027-01-01',
      notes: app.notes || '',
    })
    setError('')
    setSheetOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company name and role title are required.')
      return
    }
    if (editingId) {
      onUpdateApplication(editingId, {
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
      })
    } else {
      onAddApplication({
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
      })
    }
    setSheetOpen(false)
  }

  // Detail Screen
  if (selected) {
    return (
      <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
        <ScreenHeader
          title="Application Details"
          subtitle={selected.company}
          onBack={() => onSelectApplication(null)}
          right={
            <button
              type="button"
              onClick={() => openEdit(selected)}
              aria-label="Edit application"
              className="w-10 h-10 rounded-full bg-white card-shadow border border-[#292B68]/[0.06] flex items-center justify-center text-[#292B68] active:scale-95"
            >
              <Pencil size={17} />
            </button>
          }
        />

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8 space-y-4">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#292B68] text-white font-extrabold text-[15px] flex items-center justify-center shrink-0">
                {selected.company
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <h2 className="mt-3.5 text-[20px] font-extrabold text-[#20212B] leading-tight">
              {selected.role}
            </h2>
            <p className="text-[14px] font-semibold text-[#7457F5] mt-0.5">{selected.company}</p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-[#292B68]/[0.06] text-[12.5px] text-[#5E6175]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#7457F5]" />
                {selected.location || 'Not specified'} · {selected.workMode || 'Remote'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} className="text-[#292B68]" />
                Applied {selected.appliedDate}
              </span>
              {selected.stipend && (
                <span className="font-semibold text-[#10B981]">{selected.stipend}</span>
              )}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-[14.5px] font-bold text-[#20212B] mb-3">Update Status</h3>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((st) => (
                <Chip
                  key={st}
                  label={st}
                  active={selected.status === st}
                  onClick={() => onUpdateApplication(selected.id, { status: st })}
                />
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-[14.5px] font-bold text-[#20212B] mb-2">Notes & Next Steps</h3>
            <p className="text-[13.5px] text-[#5E6175] leading-relaxed whitespace-pre-wrap">
              {selected.notes?.trim()
                ? selected.notes
                : 'No notes added yet. Tap edit to add interview prep notes or follow-up dates.'}
            </p>
          </Card>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => openEdit(selected)}
              className="py-3.5 rounded-2xl bg-white border border-[#292B68]/[0.1] text-[#292B68] text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Pencil size={15} />
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => {
                onDeleteApplication(selected.id)
                onSelectApplication(null)
              }}
              className="py-3.5 rounded-2xl bg-[#FEF2F2] text-[#DC2626] text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        </div>

        <ApplicationFormSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          form={form}
          setForm={setForm}
          error={error}
          onSubmit={handleSave}
          isEditing={!!editingId}
        />
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-extrabold text-[#20212B] tracking-tight">
              Applications
            </h1>
            <p className="text-[12px] text-[#5E6175]">
              {applications.length} tracked ·{' '}
              {applications.filter((a) => a.status === 'Interview').length} interview
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="px-3.5 py-2 rounded-full bg-[#292B68] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
          >
            <Plus size={15} strokeWidth={2.4} />
            Add
          </button>
        </div>

        {/* Search */}
        <div className="relative mt-3.5">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E92A4]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or role..."
            className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-[#292B68]/[0.08] text-[13.5px] text-[#20212B] placeholder:text-[#8E92A4] outline-none focus:border-[#7457F5] card-shadow"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E92A4]"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 pt-3 pb-2">
          <Chip
            label="All"
            count={applications.length}
            active={statusFilter === 'All'}
            onClick={() => setStatusFilter('All')}
          />
          {STATUS_OPTIONS.map((st) => {
            const count = applications.filter((a) => a.status === st).length
            return (
              <Chip
                key={st}
                label={st}
                count={count}
                active={statusFilter === st}
                onClick={() => setStatusFilter(st)}
              />
            )
          })}
        </div>
      </div>

      {/* Application List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 pt-1 space-y-3">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No applications here"
            description="Add an internship you've applied to or adjust your status filter."
            actionLabel="Add application"
            onAction={openCreate}
          />
        ) : (
          filtered.map((app) => (
            <Card
              key={app.id}
              onClick={() => onSelectApplication(app.id)}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#292B68] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                    {app.company
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-bold text-[#20212B] truncate">{app.role}</h3>
                    <p className="text-[12.5px] text-[#5E6175] truncate">{app.company}</p>
                  </div>
                </div>
                <StatusBadge status={app.status} />
              </div>

              <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-[#292B68]/[0.05] text-[11.5px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={12} />
                  {app.appliedDate}
                </span>
                <span className="truncate">{app.workMode || 'Remote'}</span>
              </div>
            </Card>
          ))
        )}
      </div>

      <ApplicationFormSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        form={form}
        setForm={setForm}
        error={error}
        onSubmit={handleSave}
        isEditing={!!editingId}
      />
    </div>
  )
}

function ApplicationFormSheet({ open, onClose, form, setForm, error, onSubmit, isEditing }) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit Application' : 'Add Application'}
    >
      <form onSubmit={onSubmit} className="space-y-3.5">
        {error && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] text-[12px] font-medium">
            {error}
          </div>
        )}
        <div>
          <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Company *</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="e.g. Stripe"
            className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Role Title *</label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g. Product Design Intern"
            className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full px-3 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Work Mode</label>
            <select
              value={form.workMode}
              onChange={(e) => setForm({ ...form, workMode: e.target.value })}
              className="w-full px-3 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="City or Remote"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Date</label>
            <input
              type="date"
              value={form.appliedDate}
              onChange={(e) => setForm({ ...form, appliedDate: e.target.value })}
              className="w-full px-3 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13px] outline-none focus:border-[#7457F5]"
            />
          </div>
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Stipend</label>
          <input
            type="text"
            value={form.stipend}
            onChange={(e) => setForm({ ...form, stipend: e.target.value })}
            placeholder="e.g. ₹30,000/mo"
            className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-[#20212B] mb-1">Notes</label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Prep notes, recruiter name, follow-up link..."
            className="w-full px-3.5 py-3 rounded-xl bg-[#F8F8FC] border border-[#292B68]/[0.1] text-[13.5px] outline-none focus:border-[#7457F5] resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-[#292B68] text-white text-[14.5px] font-semibold shadow-md shadow-[#292B68]/20 active:scale-[0.985]"
        >
          {isEditing ? 'Save Changes' : 'Save Application'}
        </button>
      </form>
    </BottomSheet>
  )
}
