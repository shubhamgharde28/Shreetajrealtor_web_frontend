"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface Profile {
  id: string
  role: string
  full_name?: string
  phone?: string
  avatar_url?: string
  created_at?: string
  updated_at?: string
}

interface User {
  id: string
  email: string
  username?: string
}

interface AuthContextType {
  user: User | null
  profile: Profile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: Error | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For now no backend auth is implemented; app operates as anonymous or stubbed user
    const localUser = localStorage.getItem('auth_user')
    const localProfile = localStorage.getItem('auth_profile')
    if (localUser) {
      setUser(JSON.parse(localUser))
      setProfile(localProfile ? JSON.parse(localProfile) : null)
    }
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    const user: User = { id: 'anonymous', email }
    const profile: Profile = { id: 'anonymous', role: 'user', full_name: email }
    localStorage.setItem('auth_user', JSON.stringify(user))
    localStorage.setItem('auth_profile', JSON.stringify(profile))
    setUser(user)
    setProfile(profile)
    return { error: null }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    const user: User = { id: 'anonymous', email }
    const profile: Profile = { id: 'anonymous', role: 'user', full_name: fullName }
    localStorage.setItem('auth_user', JSON.stringify(user))
    localStorage.setItem('auth_profile', JSON.stringify(profile))
    setUser(user)
    setProfile(profile)
    return { error: null }
  }

  const signOut = async () => {
    localStorage.removeItem('auth_user')
    localStorage.removeItem('auth_profile')
    setUser(null)
    setProfile(null)
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('Not authenticated') }
    const mergedProfile = { ...profile, ...updates } as Profile
    setProfile(mergedProfile)
    localStorage.setItem('auth_profile', JSON.stringify(mergedProfile))
    return { error: null }
  }

  const value: AuthContextType = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}