import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { BrandMark } from '../components/BrandMark'

export function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish()
    }, 1850)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div
      onClick={onFinish}
      className="h-full w-full hero-gradient flex flex-col items-center justify-between px-8 py-14 text-white cursor-pointer select-none relative overflow-hidden"
    >
      {/* Subtle ambient glow circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#A99BFF]/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#10B981]/15 blur-3xl" />

      <div className="h-6" />

      <motion.div
        initial={{ opacity: 0, scale: 0.86, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center relative z-10"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BrandMark size={76} variant="light" />
        </motion.div>
        <h1 className="mt-6 text-[32px] font-extrabold tracking-tight leading-none">
          CareerNest
        </h1>
        <p className="mt-2.5 text-[14px] text-white/80 max-w-[230px] leading-relaxed">
          Your calm, focused companion for internships, skills & placements.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="flex flex-col items-center gap-3 relative z-10"
      >
        <div className="w-28 h-1 rounded-full bg-white/20 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#A99BFF] to-[#10B981]"
          />
        </div>
        <span className="text-[11px] font-medium tracking-wider uppercase text-white/60">
          Auspify Technologies · Task 3
        </span>
      </motion.div>
    </div>
  )
}
