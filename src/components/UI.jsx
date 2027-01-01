import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, X, CheckCircle2, AlertCircle, Info } from 'lucide-react'

export function Card({ children, className = '', onClick }) {
  const Component = onClick ? 'button' : 'div'
  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`bg-white rounded-[20px] card-shadow border border-[#292B68]/[0.05] text-left w-full ${
        onClick ? 'transition-transform duration-150 active:scale-[0.985] cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </Component>
  )
}

export function ScreenHeader({ title, subtitle, onBack, right, light = false }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 pt-3 pb-3 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-95 ${
              light
                ? 'bg-white/15 text-white hover:bg-white/25'
                : 'bg-white text-[#20212B] card-shadow border border-[#292B68]/[0.06]'
            }`}
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
        )}
        <div className="min-w-0">
          <h1
            className={`text-[20px] font-bold tracking-tight truncate ${
              light ? 'text-white' : 'text-[#20212B]'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-[12px] truncate ${
                light ? 'text-white/75' : 'text-[#5E6175]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  )
}

export function ProgressBar({ value = 0, color = '#7457F5', track = '#EFEFF7', height = 7 }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      className="w-full rounded-full overflow-hidden"
      style={{ height, backgroundColor: track }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  )
}

export function RadialScore({ value = 0, size = 76, stroke = 7, color = '#10B981', track = 'rgba(255,255,255,0.2)' }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.max(0, Math.min(100, value)) / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[18px] font-extrabold text-white">{value}</span>
        <span className="text-[9px] font-semibold uppercase tracking-wider text-white/70 mt-0.5">
          / 100
        </span>
      </div>
    </div>
  )
}

const STATUS_STYLES = {
  Saved: 'bg-[#F0EDFF] text-[#5B45D6]',
  Applied: 'bg-[#EEF2FF] text-[#292B68]',
  Assessment: 'bg-[#FFFBEB] text-[#B45309]',
  Interview: 'bg-[#F0EDFF] text-[#7457F5]',
  Offer: 'bg-[#ECFDF5] text-[#059669]',
  Rejected: 'bg-[#FEF2F2] text-[#DC2626]',
}

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-[#F8F8FC] text-[#5E6175]'
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${style}`}>
      {status}
    </span>
  )
}

export function Chip({ label, active, onClick, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all active:scale-95 inline-flex items-center gap-1.5 ${
        active
          ? 'bg-[#292B68] text-white shadow-sm shadow-[#292B68]/25'
          : 'bg-white text-[#5E6175] border border-[#292B68]/[0.08]'
      }`}
    >
      <span>{label}</span>
      {typeof count === 'number' && (
        <span
          className={`px-1.5 py-0.2 rounded-full text-[10px] ${
            active ? 'bg-white/20 text-white' : 'bg-[#F8F8FC] text-[#8E92A4]'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  )
}

export function Avatar({ name = 'Student', size = 40 }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'CN'

  return (
    <div
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      className="rounded-full bg-gradient-to-br from-[#292B68] via-[#4D46A8] to-[#7457F5] text-white font-bold inline-flex items-center justify-center shrink-0 ring-2 ring-white shadow-sm"
    >
      {initials}
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-6 bg-white rounded-[24px] border border-dashed border-[#A99BFF]/60">
      <div className="w-14 h-14 rounded-2xl bg-[#F0EDFF] text-[#7457F5] flex items-center justify-center mb-3.5">
        {Icon && <Icon size={26} strokeWidth={1.8} />}
      </div>
      <h3 className="text-[16px] font-bold text-[#20212B]">{title}</h3>
      <p className="text-[13px] text-[#5E6175] mt-1 max-w-[240px] leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-5 py-2.5 rounded-full bg-[#292B68] text-white text-[13px] font-semibold active:scale-95 transition-transform shadow-sm"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export function BottomSheet({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#20212B]/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative z-10 w-full max-w-[430px] max-h-[88dvh] bg-white rounded-t-[28px] sm:rounded-[28px] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex justify-center pt-2.5 pb-1 shrink-0 sm:hidden">
              <div className="w-10 h-1 rounded-full bg-[#292B68]/15" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#292B68]/[0.06] shrink-0">
              <h2 className="text-[17px] font-bold text-[#20212B]">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#F8F8FC] text-[#5E6175] flex items-center justify-center active:scale-95"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-4 safe-pb no-scrollbar">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function Toast({ toast }) {
  const iconMap = {
    success: <CheckCircle2 size={17} className="text-[#10B981] shrink-0" />,
    error: <AlertCircle size={17} className="text-[#EF4444] shrink-0" />,
    info: <Info size={17} className="text-[#A99BFF] shrink-0" />,
  }

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: -18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] w-[calc(100%-2.5rem)] max-w-[360px] bg-[#20212B] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-[13px] font-medium pointer-events-none"
        >
          {iconMap[toast.type] || iconMap.success}
          <span className="leading-snug">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
