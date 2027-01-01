import React, { useMemo, useState } from 'react'
import {
  Search,
  Bookmark,
  MapPin,
  Clock,
  Wallet,
  Sparkles,
  CheckCircle2,
  X,
  Compass,
} from 'lucide-react'
import { Card, Chip, EmptyState, ScreenHeader } from '../components/UI'
import { OPPORTUNITY_CATEGORIES } from '../data/seedData'

export function ExploreScreen({
  opportunities,
  savedIds,
  appliedOpportunityIds,
  initialOnlySaved = false,
  selectedOpportunityId,
  onSelectOpportunity,
  onToggleSave,
  onApply,
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [onlySaved, setOnlySaved] = useState(initialOnlySaved)

  const selected = useMemo(
    () => opportunities.find((o) => o.id === selectedOpportunityId) || null,
    [opportunities, selectedOpportunityId]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return opportunities.filter((opp) => {
      if (onlySaved && !savedIds.includes(opp.id)) return false
      if (category !== 'All' && opp.category !== category) return false
      if (!q) return true
      return (
        opp.role.toLowerCase().includes(q) ||
        opp.company.toLowerCase().includes(q) ||
        opp.location.toLowerCase().includes(q) ||
        opp.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [opportunities, query, category, onlySaved, savedIds])

  // Detail View
  if (selected) {
    const isSaved = savedIds.includes(selected.id)
    const isApplied = appliedOpportunityIds.includes(selected.id)

    return (
      <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
        <ScreenHeader
          title="Opportunity Details"
          subtitle="Sample Listing"
          onBack={() => onSelectOpportunity(null)}
          right={
            <button
              type="button"
              onClick={() => onToggleSave(selected.id)}
              aria-label={isSaved ? 'Unsave internship' : 'Save internship'}
              className="w-10 h-10 rounded-full bg-white card-shadow border border-[#292B68]/[0.06] flex items-center justify-center active:scale-95 transition-transform"
            >
              <Bookmark
                size={19}
                className={isSaved ? 'fill-[#7457F5] text-[#7457F5]' : 'text-[#5E6175]'}
              />
            </button>
          }
        />

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28 space-y-4">
          {/* Disclaimer Banner */}
          <div className="px-3.5 py-2.5 rounded-2xl bg-[#F0EDFF] border border-[#A99BFF]/40 text-[11.5px] text-[#292B68] font-medium flex items-center gap-2">
            <Sparkles size={14} className="text-[#7457F5] shrink-0" />
            Sample opportunity for prototype demonstration — not a live opening.
          </div>

          {/* Main Role Header Card */}
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div
                className="w-14 h-14 rounded-2xl text-white font-extrabold text-[17px] flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: selected.brandColor }}
              >
                {selected.companyInitials}
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11.5px] font-bold">
                {selected.matchScore}% Match
              </span>
            </div>

            <h2 className="mt-4 text-[21px] font-extrabold text-[#20212B] leading-tight">
              {selected.role}
            </h2>
            <p className="text-[14px] font-semibold text-[#7457F5] mt-0.5">{selected.company}</p>

            <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t border-[#292B68]/[0.06]">
              <div className="flex items-center gap-2 text-[12.5px] text-[#5E6175]">
                <MapPin size={15} className="text-[#7457F5] shrink-0" />
                <span className="truncate">{selected.location}</span>
              </div>
              <div className="flex items-center gap-2 text-[12.5px] text-[#5E6175]">
                <Wallet size={15} className="text-[#10B981] shrink-0" />
                <span className="truncate">{selected.stipend}</span>
              </div>
              <div className="flex items-center gap-2 text-[12.5px] text-[#5E6175]">
                <Clock size={15} className="text-[#292B68] shrink-0" />
                <span>{selected.duration}</span>
              </div>
              <div className="text-[12.5px] font-semibold text-[#292B68]">
                {selected.workMode} · {selected.postedAgo}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-[#F8F8FC] border border-[#292B68]/[0.07] text-[11.5px] font-medium text-[#5E6175]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-[15px] font-bold text-[#20212B]">About the Role</h3>
            <p className="text-[13.5px] text-[#5E6175] leading-relaxed">{selected.summary}</p>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-[15px] font-bold text-[#20212B]">Key Responsibilities</h3>
            <ul className="space-y-2.5">
              {selected.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#5E6175]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7457F5] mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-[15px] font-bold text-[#20212B]">What You’ll Bring</h3>
            <ul className="space-y-2.5">
              {selected.requirements.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#5E6175]">
                  <CheckCircle2 size={16} className="text-[#10B981] mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Sticky Apply Footer */}
        <div className="shrink-0 px-5 py-3.5 bg-white/95 backdrop-blur-md border-t border-[#292B68]/[0.06] flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleSave(selected.id)}
            className={`px-4 py-3.5 rounded-2xl border text-[13.5px] font-semibold flex items-center gap-1.5 active:scale-95 transition-transform ${
              isSaved
                ? 'bg-[#F0EDFF] border-[#A99BFF] text-[#7457F5]'
                : 'bg-white border-[#292B68]/[0.12] text-[#292B68]'
            }`}
          >
            <Bookmark size={16} className={isSaved ? 'fill-[#7457F5]' : ''} />
            {isSaved ? 'Saved' : 'Save'}
          </button>

          <button
            type="button"
            onClick={() => onApply(selected)}
            disabled={isApplied}
            className={`flex-1 py-3.5 rounded-2xl text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.985] shadow-md ${
              isApplied
                ? 'bg-[#ECFDF5] text-[#059669] shadow-none cursor-default'
                : 'bg-[#292B68] text-white shadow-[#292B68]/20'
            }`}
          >
            {isApplied ? (
              <>
                <CheckCircle2 size={18} />
                Added to Tracker
              </>
            ) : (
              'Apply Now (Sample)'
            )}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F8F8FC] overflow-hidden">
      <div className="px-5 pt-4 pb-2 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-extrabold text-[#20212B] tracking-tight">Explore</h1>
            <p className="text-[12px] text-[#5E6175]">Sample internships curated for students</p>
          </div>
          <button
            type="button"
            onClick={() => setOnlySaved((s) => !s)}
            className={`px-3 py-1.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all active:scale-95 ${
              onlySaved
                ? 'bg-[#7457F5] text-white shadow-sm'
                : 'bg-white text-[#292B68] border border-[#292B68]/[0.1]'
            }`}
          >
            <Bookmark size={13} className={onlySaved ? 'fill-white' : ''} />
            Saved ({savedIds.length})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mt-3.5">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E92A4]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, or skill..."
            className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-[#292B68]/[0.08] text-[13.5px] text-[#20212B] placeholder:text-[#8E92A4] outline-none focus:border-[#7457F5] card-shadow"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E92A4] hover:text-[#20212B]"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 pt-3 pb-2">
          {OPPORTUNITY_CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
            />
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 pt-1 space-y-3">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Compass}
            title="No matching roles"
            description="Try adjusting your search or clearing the saved filter to browse all sample opportunities."
            actionLabel="Reset filters"
            onAction={() => {
              setQuery('')
              setCategory('All')
              setOnlySaved(false)
            }}
          />
        ) : (
          filtered.map((opp) => {
            const isSaved = savedIds.includes(opp.id)
            const isApplied = appliedOpportunityIds.includes(opp.id)
            return (
              <Card
                key={opp.id}
                onClick={() => onSelectOpportunity(opp.id)}
                className="p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-11 h-11 rounded-2xl text-white font-bold text-[13px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: opp.brandColor }}
                    >
                      {opp.companyInitials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-bold text-[#20212B] truncate">
                        {opp.role}
                      </h3>
                      <p className="text-[12.5px] text-[#5E6175] truncate">{opp.company}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleSave(opp.id)
                    }}
                    aria-label={isSaved ? 'Remove bookmark' : 'Save internship'}
                    className="w-8 h-8 rounded-full bg-[#F8F8FC] flex items-center justify-center shrink-0 active:scale-90 transition-transform"
                  >
                    <Bookmark
                      size={16}
                      className={isSaved ? 'fill-[#7457F5] text-[#7457F5]' : 'text-[#8E92A4]'}
                    />
                  </button>
                </div>

                <div className="flex items-center gap-3 mt-3 text-[12px] text-[#5E6175]">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin size={13} className="text-[#8E92A4] shrink-0" />
                    {opp.location}
                  </span>
                  <span className="font-semibold text-[#292B68] shrink-0">{opp.stipend}</span>
                </div>

                <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-[#292B68]/[0.05]">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[10.5px] font-bold">
                      Sample Opportunity
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F8F8FC] text-[#5E6175] text-[10.5px] font-medium">
                      {opp.workMode}
                    </span>
                    {isApplied && (
                      <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-bold">
                        Applied
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-[#10B981] shrink-0">
                    {opp.matchScore}% match
                  </span>
                </div>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
