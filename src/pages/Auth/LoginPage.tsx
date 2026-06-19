import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Input } from '../../components/ui/Input.tsx'
import { Button } from '../../components/ui/Button.tsx'
import { useAuthContext } from '../../context/AuthContext.tsx'
import { Link } from 'react-router-dom'
import { ArrowRight, Lock, Mail, Sparkles, User } from 'lucide-react'

const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function LoginPage() {
  const { signIn } = useAuthContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!email.trim()) errs.email = 'Email is required'
    if (!password) errs.password = 'Password is required'
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await signIn(email, password)
      toast.success('Welcome back!')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sw-accent/10 blur-3xl animate-float" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-sw-accent-gradient-end/10 blur-3xl animate-float-slow" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-sw-accent-light/5 blur-3xl" />

      <motion.div variants={itemVariants} className="w-full max-w-md relative z-10">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.1, stiffness: 300 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-3xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center mx-auto mb-4 shadow-sw-lg"
          >
            <Sparkles size={28} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold gradient-text">SpendWise</h1>
          <p className="text-sm text-sw-muted mt-1.5">Personal Finance for Filipinos</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="glass-strong rounded-3xl border border-sw-border p-8 shadow-sw-lg"
        >
          <h2 className="text-xl font-semibold text-sw-text mb-6">Welcome back</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" icon={<Mail size={16} />} />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} error={errors.password} placeholder="••••••••" icon={<Lock size={16} />} />
            <Button type="submit" className="w-full" disabled={loading} glow>
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>
          <p className="text-sm text-sw-muted text-center mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-sw-accent font-medium hover:underline">Sign up</Link>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function RegisterPage() {
  const { signUp } = useAuthContext()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!fullName.trim()) errs.fullName = 'Name is required'
    if (!email.trim()) errs.email = 'Email is required'
    if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await signUp(email, password, fullName)
      toast.success('Account created! Welcome!')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-sw-accent/10 blur-3xl animate-float" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-sw-accent-gradient-end/10 blur-3xl animate-float-slow" />

      <motion.div variants={itemVariants} className="w-full max-w-md relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.1, stiffness: 300 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-3xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center mx-auto mb-4 shadow-sw-lg"
          >
            <Sparkles size={28} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold gradient-text">SpendWise</h1>
          <p className="text-sm text-sw-muted mt-1.5">Start your financial journey</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="glass-strong rounded-3xl border border-sw-border p-8 shadow-sw-lg"
        >
          <h2 className="text-xl font-semibold text-sw-text mb-6">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} error={errors.fullName} placeholder="Juan dela Cruz" icon={<User size={16} />} />
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" icon={<Mail size={16} />} />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} error={errors.password} placeholder="••••••••" icon={<Lock size={16} />} />
            <Button type="submit" className="w-full" disabled={loading} glow>
              {loading ? 'Creating account...' : 'Sign Up'}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>
          <p className="text-sm text-sw-muted text-center mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-sw-accent font-medium hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
