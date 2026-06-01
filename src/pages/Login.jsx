import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useStore } from '../lib/store'
import toast from 'react-hot-toast'

export default function Login() {
  const { login } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (!email || !password) { toast.error('Please fill in all fields'); return }
    login()
    toast.success('Welcome back! 👋')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#0B1120] flex">
      {/* Left — hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-12 bg-gradient-to-br from-[#0B1120] to-[#131D35]">
        <div className="text-center max-w-sm">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-white font-bold text-3xl tracking-tight">BuddyLift</span>
          </div>
          {/* Illustration placeholder */}
          <div className="w-64 h-48 mx-auto mb-8 bg-gradient-to-br from-[#1A2540] to-[#131D35] rounded-2xl border border-[#1E2B47] flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-3">👨‍💻</div>
              <div className="text-xs text-gray-500">Your career, elevated</div>
            </div>
          </div>
          <h2 className="text-white text-2xl font-bold mb-3">Find Jobs.<br />Get Referrals.<br />Grow Together.</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Join thousands of professionals finding the right opportunities with the power of referrals.
          </p>
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {[0,1,2,3].map(i => (
              <div key={i} className={`rounded-full transition-all ${i === 0 ? 'w-6 h-2 bg-blue-500' : 'w-2 h-2 bg-[#1E2B47]'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="w-[420px] flex items-center justify-center px-10 bg-[#0F1629] border-l border-[#1A2540]">
        <div className="w-full max-w-sm">
          <h1 className="text-white text-2xl font-bold mb-1">Welcome Back 👋</h1>
          <p className="text-gray-400 text-sm mb-8">Login to your account</p>

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#131D35] border border-[#1E2B47] text-gray-200 text-sm px-4 py-3 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600 transition-colors"
              />
            </div>
            <div className="mb-2">
              <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-[#131D35] border border-[#1E2B47] text-gray-200 text-sm px-4 py-3 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600 transition-colors pr-10"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="text-right mb-6">
              <button type="button" className="text-blue-400 text-xs hover:underline">Forgot password?</button>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 font-medium hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
