import { db } from './config'
import { collection, getDocs } from 'firebase/firestore'

// Find which role this email belongs to
// We check each collection since existing structure uses separate collections
export async function getUserRole(email) {
  const collections = ['admins', 'builders', 'sales manager', 'members']
  
  for (const col of collections) {
    try {
      const accessRef = collection(db, col)
      const snapshot = await getDocs(accessRef)
      
      for (const doc of snapshot.docs) {
        const data = doc.data()
        // Check inside users array
        if (data.users && Array.isArray(data.users)) {
          const found = data.users.find(u => u.username === email)
          if (found) {
            return {
              role: normalizeRole(col),
              userData: found,
              collection: col,
              docId: doc.id,
              error: null
            }
          }
        }
      }
    } catch (err) {
      console.error(`Error checking ${col}:`, err)
    }
  }
  
  return { role: null, userData: null, error: 'User role not found' }
}

// Normalize collection name to our role format
function normalizeRole(col) {
  switch (col) {
    case 'admins': return 'admin'
    case 'builders': return 'builder'
    case 'sales manager': return 'sales_manager'
    case 'members': return 'member'
    default: return null
  }
}