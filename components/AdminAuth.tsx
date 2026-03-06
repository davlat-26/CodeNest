'use client'

import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface AdminAuthProps {
  onSuccess: () => void
}

export default function AdminAuth({ onSuccess }: AdminAuthProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const correctPassword = 'CodeNest2024'

    if (password === correctPassword) {
      sessionStorage.setItem('adminAuthenticated', 'true')
      onSuccess()
      setLoading(false)
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="animate-fade-in-up bg-card border border-border rounded-2xl p-8 shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex justify-center mb-8">
          <div className="p-3 bg-primary/10 rounded-full">
            <Lock className="w-8 h-8 text-primary" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-foreground mb-2">Admin Panel</h1>
        <p className="text-center text-muted-foreground mb-8">Kirish uchun parolni kiriting</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              disabled={loading}
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-all duration-200 disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Access Admin Panel'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 p-4 bg-background rounded-lg border border-border/50">
          <p className="text-xs text-muted-foreground text-center">
          Xavfsizlik maqsadida faqat to'g'ri parol administrator paneliga kirish imkonini beradi.
          </p>
        </div>
      </div>
    </div>
  )
}
