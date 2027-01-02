import React from 'react'

export function BrandMark({ size = 44, variant = 'light' }) {
  const isLight = variant === 'light'
  return (
    <div
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-2xl shrink-0 ${
        isLight
          ? 'bg-white/15 backdrop-blur-md border border-white/25'
          : 'bg-[#292B68] shadow-md shadow-[#292B68]/20'
      }`}
    >
      <svg
        width={Math.round(size * 0.6)}
        height={Math.round(size * 0.6)}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 19.5C6 13.701 10.701 9 16.5 9C19.86 9 22.852 10.579 24.775 13.035"
          stroke={isLight ? '#FFFFFF' : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M8.5 23C10.42 25.05 13.28 26.3 16.5 26.3C22.299 26.3 27 21.599 27 15.8"
          stroke="#A99BFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="24.5" cy="8.5" r="3.5" fill="#10B981" />
        <path
          d="M12.5 18.2L15.4 21L21 15"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export function OnboardingIllustration({ step }) {
  if (step === 0) {
    return (
      <div className="relative w-full max-w-[280px] h-[230px] mx-auto flex items-center justify-center">
        <div className="absolute w-48 h-48 rounded-full bg-[#A99BFF]/20 blur-2xl" />
        {/* Layered mobile career organizer cards */}
        <div className="relative w-[220px] h-[190px]">
          <div className="absolute top-5 right-0 w-[160px] rounded-2xl bg-white p-3.5 card-shadow-lg rotate-6 border border-[#292B68]/5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-lg bg-[#ECFDF5] flex items-center justify-center text-[#10B981] text-xs font-bold">
                ✓
              </span>
              <span className="h-2.5 w-20 rounded-full bg-[#292B68]/15" />
            </div>
            <div className="h-2 w-full rounded-full bg-[#F0EDFF] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-[#10B981]" />
            </div>
          </div>

          <div className="absolute bottom-2 left-0 w-[196px] rounded-3xl bg-white p-4 card-shadow-lg -rotate-2 border border-[#292B68]/5 animate-float">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#292B68] flex items-center justify-center text-white text-[11px] font-bold">
                  AT
                </div>
                <div>
                  <div className="h-2.5 w-20 rounded-full bg-[#20212B]/80 mb-1.5" />
                  <div className="h-2 w-14 rounded-full bg-[#8E92A4]/50" />
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[10px] font-semibold">
                Interview
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-1.5 rounded-full bg-[#7457F5]" />
              <div className="h-1.5 rounded-full bg-[#7457F5]" />
              <div className="h-1.5 rounded-full bg-[#A99BFF]/35" />
            </div>
          </div>

          <div className="absolute -top-2 left-0 px-3 py-1.5 rounded-2xl bg-[#292B68] text-white text-[11px] font-semibold shadow-lg flex items-center gap-1.5 z-10">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            3 Active Roles
          </div>
        </div>
      </div>
    )
  }

  if (step === 1) {
    return (
      <div className="relative w-full max-w-[280px] h-[230px] mx-auto flex items-center justify-center">
        <div className="absolute w-48 h-48 rounded-full bg-[#7457F5]/18 blur-2xl" />
        <div className="relative w-[225px] h-[195px]">
          <div className="absolute top-1 left-1 right-1 rounded-2xl bg-white px-3.5 py-2.5 card-shadow flex items-center gap-2 border border-[#292B68]/5">
            <div className="w-4 h-4 rounded-full border-2 border-[#7457F5]" />
            <div className="h-2.5 w-28 rounded-full bg-[#292B68]/15" />
            <div className="ml-auto w-6 h-6 rounded-lg bg-[#F0EDFF] flex items-center justify-center text-[#7457F5] text-[10px] font-bold">
              ⌘
            </div>
          </div>

          <div className="absolute top-[56px] left-0 w-[205px] rounded-3xl bg-white p-4 card-shadow-lg border border-[#292B68]/5 animate-float">
            <div className="flex items-center justify-between mb-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#292B68] to-[#7457F5] flex items-center justify-center text-white text-xs font-bold">
                NL
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#10B981] text-[10px] font-bold">
                94% match
              </span>
            </div>
            <div className="text-[13px] font-bold text-[#20212B]">Product Design Intern</div>
            <div className="text-[11px] text-[#8E92A4] mt-0.5">Hybrid · Sample Role</div>
            <div className="flex gap-1.5 mt-3">
              <span className="px-2 py-0.5 rounded-md bg-[#F8F8FC] text-[#5E6175] text-[10px] font-medium">
                Figma
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#F8F8FC] text-[#5E6175] text-[10px] font-medium">
                Mobile UX
              </span>
            </div>
          </div>

          <div className="absolute bottom-1 right-0 px-3 py-1.5 rounded-2xl bg-[#7457F5] text-white text-[11px] font-semibold shadow-lg">
            Saved to list ★
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full max-w-[280px] h-[230px] mx-auto flex items-center justify-center">
      <div className="absolute w-48 h-48 rounded-full bg-[#10B981]/15 blur-2xl" />
      <div className="relative w-[225px] h-[195px]">
        <div className="absolute inset-x-2 top-3 rounded-3xl bg-white p-4 card-shadow-lg border border-[#292B68]/5 animate-float">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[11px] font-medium text-[#8E92A4]">Readiness Score</div>
              <div className="text-2xl font-extrabold text-[#292B68]">86%</div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] flex items-center justify-center">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 17L9.5 11.5L13.5 15.5L20 8"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 8H20V13"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="flex items-end gap-2 h-14 pt-2">
            {[42, 60, 52, 74, 68, 88, 96].map((h, i) => (
              <div key={i} className="flex-1 rounded-full bg-[#F0EDFF] h-full flex items-end overflow-hidden">
                <div
                  className={`w-full rounded-full ${
                    i === 6 ? 'bg-[#10B981]' : i >= 4 ? 'bg-[#7457F5]' : 'bg-[#A99BFF]'
                  }`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 right-1 px-3 py-1.5 rounded-2xl bg-[#292B68] text-white text-[11px] font-semibold shadow-lg">
          🔥 5-day streak
        </div>
      </div>
    </div>
  )
}
