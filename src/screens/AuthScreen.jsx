import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, ChevronLeft, Mail, Lock, User, Sparkles } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'

function SocialButtons({ onSocial }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onSocial('Google')}
        className="py-3 px-4 rounded-2xl bg-white border border-[#292B68]/[0.09] text-[13px] font-semibold text-[#20212B] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform card-shadow"
      >
        <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#4285F4] via-[#34A853] to-[#EA4335] inline-block" />
        Google
      </button>
      <button
        type="button"
        onClick={() => onSocial('LinkedIn')}
        className="py-3 px-4 rounded-2xl bg-white border border-[#292B68]/[0.09] text-[13px] font-semibold text-[#20212B] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform card-shadow"
      >
        <span className="w-4 h-4 rounded-[4px] bg-[#0A66C2] text-white text-[10px] font-extrabold inline-flex items-center justify-center">
          in
        </span>
        LinkedIn
      </button>
    </div>
  )
}

export function AuthScreen({ defaultName, defaultEmail, onAuthSuccess, onNotify }) {
  const [mode, setMode] = useState('welcome') // 'welcome' | 'login' | 'signup'
  const [fullName, setFullName] = useState(defaultName || '')
  const [email, setEmail] = useState(defaultEmail || '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const next = {}
    if (mode === 'signup' && fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      onAuthSuccess({
        fullName: mode === 'signup' ? fullName.trim() : defaultName || 'Ananya Sharma',
        email: email.trim(),
        isNewUser: mode === 'signup',
      })
    }, 550)
  }

  const handleSocial = (provider) => {
    onNotify(`${provider} login is a visual prototype — signing you in with demo profile.`, 'info')
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      onAuthSuccess({
        fullName: defaultName || 'Ananya Sharma',
        email: defaultEmail || 'ananya.sharma@university.edu',
        isNewUser: false,
      })
    }, 450)
  }

  return (
    <div className="h-full w-full bg-[#F8F8FC] flex flex-col overflow-y-auto no-scrollbar">
      <AnimatePresence mode="wait">
        {mode === 'welcome' ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="flex-1 flex flex-col justify-between p-6 pt-12 pb-8"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <BrandMark size={42} variant="dark" />
                <div>
                  <div className="text-[18px] font-extrabold text-[#292B68] leading-tight">
                    CareerNest
                  </div>
                  <div className="text-[11px] font-medium text-[#7457F5]">Student Companion</div>
                </div>
              </div>

              <div className="mt-10 hero-gradient rounded-[28px] p-6 text-white relative overflow-hidden card-shadow-lg">
                <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#A99BFF]/25 blur-2xl" />
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold mb-4">
                  <Sparkles size={12} />
                  Placement Season Ready
                </div>
                <h1 className="text-[26px] font-extrabold leading-[1.15] tracking-tight">
                  Your next internship starts with clarity.
                </h1>
                <p className="mt-3 text-[13.5px] text-white/80 leading-relaxed">
                  Save sample opportunities, stay on top of applications, and build job-ready habits every week.
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-8">
              <button
                type="button"
                onClick={() => {
                  setErrors({})
                  setMode('signup')
                }}
                className="w-full py-4 rounded-2xl bg-[#292B68] text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#292B68]/20 active:scale-[0.985] transition-transform"
              >
                Create Student Account
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setErrors({})
                  setMode('login')
                }}
                className="w-full py-3.5 rounded-2xl bg-white border border-[#292B68]/[0.1] text-[#292B68] text-[15px] font-semibold active:scale-[0.985] transition-transform card-shadow"
              >
                I already have an account
              </button>

              <div className="pt-2 flex items-center gap-3">
                <div className="flex-1 h-px bg-[#292B68]/[0.08]" />
                <span className="text-[11px] font-medium text-[#8E92A4]">or continue with</span>
                <div className="flex-1 h-px bg-[#292B68]/[0.08]" />
              </div>

              <SocialButtons onSocial={handleSocial} />

              <p className="text-center text-[11px] text-[#8E92A4] pt-1">
                Prototype mode · Data is stored locally in your browser.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col p-6 pt-5 pb-8"
          >
            <button
              type="button"
              onClick={() => setMode('welcome')}
              className="w-10 h-10 rounded-full bg-white card-shadow border border-[#292B68]/[0.06] flex items-center justify-center text-[#20212B] active:scale-95 transition-transform"
              aria-label="Back to welcome"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="mt-6">
              <h1 className="text-[26px] font-extrabold text-[#20212B] tracking-tight">
                {mode === 'signup' ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="mt-1.5 text-[14px] text-[#5E6175]">
                {mode === 'signup'
                  ? 'Set up your student profile to start tracking goals.'
                  : 'Sign in to continue your placement journey.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {mode === 'signup' && (
                <div>
                  <label className="block text-[12px] font-semibold text-[#20212B] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E92A4]"
                    />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value)
                        if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }))
                      }}
                      placeholder="e.g. Ananya Sharma"
                      className={`w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white border text-[14px] text-[#20212B] placeholder:text-[#8E92A4] outline-none transition-colors ${
                        errors.fullName
                          ? 'border-[#EF4444] focus:border-[#EF4444]'
                          : 'border-[#292B68]/[0.1] focus:border-[#7457F5]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-[11.5px] text-[#EF4444] font-medium">{errors.fullName}</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-[12px] font-semibold text-[#20212B] mb-1.5">
                  University Email
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E92A4]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors((er) => ({ ...er, email: undefined }))
                    }}
                    placeholder="you@university.edu"
                    className={`w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white border text-[14px] text-[#20212B] placeholder:text-[#8E92A4] outline-none transition-colors ${
                      errors.email
                        ? 'border-[#EF4444] focus:border-[#EF4444]'
                        : 'border-[#292B68]/[0.1] focus:border-[#7457F5]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-[11.5px] text-[#EF4444] font-medium">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#20212B] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E92A4]"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((er) => ({ ...er, password: undefined }))
                    }}
                    placeholder="Minimum 6 characters"
                    className={`w-full pl-10 pr-11 py-3.5 rounded-2xl bg-white border text-[14px] text-[#20212B] placeholder:text-[#8E92A4] outline-none transition-colors ${
                      errors.password
                        ? 'border-[#EF4444] focus:border-[#EF4444]'
                        : 'border-[#292B68]/[0.1] focus:border-[#7457F5]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8E92A4] hover:text-[#292B68]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[11.5px] text-[#EF4444] font-medium">{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 mt-2 rounded-2xl bg-[#292B68] text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#292B68]/20 active:scale-[0.985] transition-transform disabled:opacity-70"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    {mode === 'signup' ? 'Creating account...' : 'Signing in...'}
                  </span>
                ) : (
                  <>
                    {mode === 'signup' ? 'Create Account' : 'Sign In'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="flex-1 h-px bg-[#292B68]/[0.08]" />
              <span className="text-[11px] font-medium text-[#8E92A4]">or continue with</span>
              <div className="flex-1 h-px bg-[#292B68]/[0.08]" />
            </div>

            <SocialButtons onSocial={handleSocial} />

            <p className="mt-auto pt-6 text-center text-[13px] text-[#5E6175]">
              {mode === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                onClick={() => {
                  setErrors({})
                  setMode(mode === 'signup' ? 'login' : 'signup')
                }}
                className="font-bold text-[#7457F5]"
              >
                {mode === 'signup' ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
