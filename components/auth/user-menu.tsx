"use client"

import { useAuth } from "./auth-provider"
import { LogOut, User, Settings, Shield } from "lucide-react"
import { useState } from "react"

export default function UserMenu() {
  const { user, profile, signOut } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)

  if (!user || !profile) return null

  const handleSignOut = async () => {
    await signOut()
    setShowDropdown(false)
  }

  const isAdmin = profile.role === 'admin' || profile.role === 'sales_manager'

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center">
          {profile.full_name ? profile.full_name[0].toUpperCase() : 'U'}
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium">{profile.full_name || 'User'}</p>
          <p className="text-xs text-gray-500 capitalize">{profile.role}</p>
        </div>
      </button>

      {showDropdown && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="font-medium">{profile.full_name || 'User'}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
            <div className="flex items-center gap-1 mt-1">
              <Shield size={12} className="text-primary" />
              <span className="text-xs text-primary capitalize">{profile.role}</span>
            </div>
          </div>
          
          <div className="py-1">
            <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2">
              <User size={16} />
              Profile Settings
            </button>
            
            {isAdmin && (
              <a
                href="/admin"
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-primary"
                onClick={() => setShowDropdown(false)}
              >
                <Settings size={16} />
                Admin Dashboard
              </a>
            )}
            
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  )
}