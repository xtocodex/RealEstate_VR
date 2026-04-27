import { db } from './config'
import { collection, getDocs, query, where } from 'firebase/firestore'

function getCreatedByCandidates(value) {
  const candidates = []

  if (typeof value === 'string') {
    candidates.push(value)
    if (value.includes('|')) {
      candidates.push(value.split('|')[0].trim())
    }
  } else if (value?.email) {
    candidates.push(value.email)
    if (value.company_name) {
      candidates.push(`${value.email} | ${value.company_name}`)
    }
  }

  return [...new Set(candidates.filter(Boolean))]
}

async function getUsersByCreatedBy(collectionName, createdBy) {
  const candidates = getCreatedByCandidates(createdBy)
  if (candidates.length === 0) return []

  const snapshots = await Promise.all(
    candidates.map(candidate => {
      const q = query(
        collection(db, collectionName),
        where('created_by', '==', candidate)
      )
      return getDocs(q)
    })
  )

  const usersById = new Map()
  snapshots.forEach(snapshot => {
    snapshot.docs.forEach(d => {
      usersById.set(d.id, { docId: d.id, ...d.data() })
    })
  })

  return [...usersById.values()]
}

// Get all builders under an admin (by created_by email)
export async function getBuildersByAdmin(adminEmail) {
  try {
    const users = await getUsersByCreatedBy('builders', adminEmail)
    return { users, error: null }
  } catch (err) {
    return { users: [], error: err.message }
  }
}

// Get all sales managers under a builder (by created_by email)
export async function getSalesManagersByBuilder(builderEmail) {
  try {
    const users = await getUsersByCreatedBy('salesmanager', builderEmail)
    return { users, error: null }
  } catch (err) {
    return { users: [], error: err.message }
  }
}

// Get all members under a sales manager (by created_by email)
export async function getMembersBySalesManager(smEmail) {
  try {
    const users = await getUsersByCreatedBy('members', smEmail)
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

    // Fetch child records in parallel so the dashboard does not wait on nested serial queries.
    const salesManagerGroups = await Promise.all(
      builders.map(builder => getUsersByCreatedBy('salesmanager', builder))
    )
    const salesManagers = salesManagerGroups.flat()

    const memberGroups = await Promise.all(
      salesManagers.map(sm => getUsersByCreatedBy('members', sm))
    )
    const members = memberGroups.flat()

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
