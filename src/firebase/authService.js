import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from './config'

// Email + password login
export async function loginWithEmail(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password)
    return { user: result.user, error: null }
  } catch (error) {
    return { user: null, error: getFriendlyError(error.code) }
  }
}

// Logout
export async function logout() {
  try {
    await signOut(auth)
    return { error: null }
  } catch (error) {
    return { error: error.message }
  }
}

// Convert Firebase error codes to readable messages
function getFriendlyError(code) {
  switch (code) {
    case 'auth/user-not-found': return 'No account found with this email'
    case 'auth/wrong-password': return 'Incorrect password'
    case 'auth/invalid-email': return 'Invalid email address'
    case 'auth/too-many-requests': return 'Too many attempts. Try again later'
    case 'auth/invalid-credential': return 'Invalid email or password'
    default: return 'Login failed. Please try again'
  }
}

