import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { OnboardingIllustration, BrandMark } from '../components/BrandMark'

const SLIDES = [
  {
    title: 'Organize Your Career.',
    subtitle: 'Track every application, deadline, and interview note in one calm, thumb-friendly timeline.',
    accent: 'Applications · Deadlines · Clarity',
  },
  {
    title: 'Discover Opportunities.',
    subtitle: 'Explore curated sample internships tailored to your skills, location, and preferred work mode.',
    accent: 'Filter · Match · Save',
  },
  {
    title: 'Build Your Future.',
    subtitle: 'Level up with milestone-based skills, daily learning goals, and a live readiness score.',
    accent: 'Skills · Habits · Placements',
  },
]

export function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0)
  const slide = SLIDES[step]
  const isLast = step === SLIDES.length - 1

  const handleNext = () => {
    if (isLast) {
      onComplete()
    } else {
      setStep((s) => s + 1)
    }
  }

  return (
    <div className="h-full w-full bg-[#F8F8FC] flex flex-col justify-between px-6 pt-5 pb-8 select-none overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrandMark size={32} variant="dark" />
          <span className="text-[15px] font-bold text-[#292B68] tracking-tight">CareerNest</span>
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="text-[13px] font-semibold text-[#5E6175] px-3 py-1.5 rounded-full hover:bg-white transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main Animated Slide */}
      <div className="flex-1 flex flex-col items-center justify-center my-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex flex-col items-center text-center"
          >
            <OnboardingIllustration step={step} />

            <span className="mt-7 px-3 py-1 rounded-full bg-[#F0EDFF] text-[#7457F5] text-[11px] font-semibold tracking-wide">
              {slide.accent}
            </span>

            <h1 className="mt-4 text-[28px] font-extrabold text-[#20212B] tracking-tight leading-tight max-w-[300px]">
              {slide.title}
            </h1>

            <p className="mt-3 text-[14.5px] text-[#5E6175] leading-relaxed max-w-[310px]">
              {slide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress & Controls */}
      <div className="space-y-5">
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-[#292B68]' : 'w-2 bg-[#A99BFF]/45'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="w-full py-4 rounded-2xl bg-[#292B68] text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#292B68]/20 active:scale-[0.985] transition-transform"
        >
          <span>{isLast ? 'Get Started' : 'Continue'}</span>
          <ArrowRight size={18} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  )
}
