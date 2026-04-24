import { db } from './config'
import { collection, getDocs, query, where } from 'firebase/firestore'

// Get all builders under an admin (by created_by email)
export async function getBuildersByAdmin(adminEmail) {
  try {
    const q = query(
      collection(db, 'builders'),
      where('created_by', '==', adminEmail)
    )
    const snapshot = await getDocs(q)
    const users = snapshot.docs.map(d => ({ docId: d.id, ...d.data() }))
    return { users, error: null }
  } catch (err) {
    return { users: [], error: err.message }
  }
}

// Get all sales managers under a builder (by created_by email)
export async function getSalesManagersByBuilder(builderEmail) {
  try {
    const q = query(
      collection(db, 'salesmanager'),
      where('created_by', '==', builderEmail)
    )
    const snapshot = await getDocs(q)
    const users = snapshot.docs.map(d => ({ docId: d.id, ...d.data() }))
    return { users, error: null }
  } catch (err) {
    return { users: [], error: err.message }
  }
}

// Get all members under a sales manager (by created_by email)
export async function getMembersBySalesManager(smEmail) {
  try {
    const q = query(
      collection(db, 'members'),
      where('created_by', '==', smEmail)
    )
    const snapshot = await getDocs(q)
    const users = snapshot.docs.map(d => ({ docId: d.id, ...d.data() }))
    return { users, error: null }
  } catch (err) {
    return { users: [], error: err.message }
  }
}

// Get full hierarchy under admin
export async function getAllUsersUnderAdmin(adminEmail) {
  try {
    // Get builders
    const buildersResult = await getBuildersByAdmin(adminEmail)
    const builders = buildersResult.users

    // Get sales managers under each builder
    let salesManagers = []
    let members = []

    for (const builder of builders) {
      const smsResult = await getSalesManagersByBuilder(builder.email)
      salesManagers = [...salesManagers, ...smsResult.users]

      // Get members under each sales manager
      for (const sm of smsResult.users) {
        const memsResult = await getMembersBySalesManager(sm.email)
        members = [...members, ...memsResult.users]
      }
    }

    return { builders, salesManagers, members, error: null }
  } catch (err) {
    return { builders: [], salesManagers: [], members: [], error: err.message }
  }
}


// Get add getPlayers collection for dashboard view 
export async function getPlayers() {
  try {
    const snapshot = await getDocs(collection(db, 'players'))
    const players = snapshot.docs.map(doc => ({
      docId: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric'
      }) || '—'
    }))
    return { players, error: null }
  } catch (err) {
    console.error('Get players error:', err)
    return { players: [], error: err.message }
  }
}