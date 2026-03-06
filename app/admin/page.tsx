'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogOut, Home, MessageSquare, Trash2, Check } from 'lucide-react'
import AdminAuth from '@/components/AdminAuth'

interface Message {
  id: number
  name: string
  email: string
  message: string
  timestamp: string
  read: boolean
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const router = useRouter()

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuthenticated')
    if (auth === 'true') {
      setIsAuthenticated(true)
      loadMessages()
    }
    setLoading(false)
  }, [])

  const loadMessages = () => {
    try {
      const stored = localStorage.getItem('portfolioMessages')
      if (stored) {
        setMessages(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Error loading messages:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Yuklanmoqda...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AdminAuth onSuccess={() => {
      setIsAuthenticated(true)
      loadMessages()
    }} />
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated')
    setIsAuthenticated(false)
    router.push('/')
  }

  const markAsRead = (id: number) => {
    const updated = messages.map(msg =>
      msg.id === id ? { ...msg, read: true } : msg
    )
    setMessages(updated)
    localStorage.setItem('portfolioMessages', JSON.stringify(updated))
  }

  const deleteMessage = (id: number) => {
    const updated = messages.filter(msg => msg.id !== id)
    setMessages(updated)
    localStorage.setItem('portfolioMessages', JSON.stringify(updated))
  }

  const unreadCount = messages.filter(msg => !msg.read).length

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <MessageSquare className="text-lg text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="w-5 h-5" />
            Chiqish
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Xabarlar</h2>
          <p className="text-muted-foreground">Saytga yuborilgan barcha xabarlar</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-card border border-border p-6 rounded-lg">
            <p className="text-muted-foreground text-sm mb-2">Jami Xabarlar</p>
            <p className="text-4xl font-bold text-primary">{messages.length}</p>
          </div>
          <div className="bg-card border border-border p-6 rounded-lg">
            <p className="text-muted-foreground text-sm mb-2">O'qilmagan</p>
            <p className="text-4xl font-bold text-accent">{unreadCount}</p>
          </div>
        </div>

        {/* Messages Section */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {messages.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Hozircha xabarlar yo'q</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-6 hover:bg-background/50 transition-colors ${!msg.read ? 'bg-primary/5' : ''}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">{msg.name}</h4>
                        {!msg.read && (
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{msg.email}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(msg.timestamp).toLocaleString('uz-UZ')}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {!msg.read && (
                        <button
                          onClick={() => markAsRead(msg.id)}
                          className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-primary"
                          title="O'qilgan deb belgilash"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-destructive"
                        title="O'chirish"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-foreground mt-4 leading-relaxed text-sm">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back to Portfolio */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors mt-8"
        >
          <Home className="w-5 h-5" />
          Portfolio'ga qaytish
        </Link>
      </main>
    </div>
  )
}
