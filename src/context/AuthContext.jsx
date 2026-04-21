import { createContext, useContext, useState, useEffect } from 'react'
import { getSession } from '../firebase/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for existing session
    const session = getSession()
    if (session) {
      setProfile(session)
      setRole(session.role)
    }
    setLoading(false)
  }, [])

  function login(userData) {
    setProfile(userData)
    setRole(userData.role)
  }

  function logoutUser() {
    setProfile(null)
    setRole(null)
  }

  return (
    <AuthContext.Provider value={{ profile, role, loading, login, logoutUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}