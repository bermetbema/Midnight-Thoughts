import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously as firebaseSignInAnonymously,
} from 'firebase/auth'
import { getAnalytics } from 'firebase/analytics'
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
const auth = getAuth(app)
const db = getFirestore(app)
const googleProvider = new GoogleAuthProvider()

// Настройка Google провайдера
googleProvider.setCustomParameters({
  prompt: 'select_account'
})

const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    return result
  } catch (error) {
    console.error('Google sign-in error:', error)
    throw error
  }
}

const signInAnonymously = async () => {
  try {
    const result = await firebaseSignInAnonymously(auth)
    return result
  } catch (error) {
    console.error('Anonymous sign-in error:', error)
    throw error
  }
}

const saveUserProfile = async (user, nickname) => {
  if (!user?.uid) return

  try {
    const profileRef = doc(db, 'users', user.uid)
    await setDoc(
      profileRef,
      {
        uid: user.uid,
        email: user.email || null,
        displayName: user.displayName || nickname || 'Night Traveler',
        nickname: nickname || user.displayName || 'Night Traveler',
        photoURL: user.photoURL || null,
        provider: user.providerData?.[0]?.providerId || 'anonymous',
        lastSeen: serverTimestamp(),
      },
      { merge: true },
    )
  } catch (error) {
    console.error('Error saving user profile:', error)
    throw error
  }
}

export { auth, db, signInWithGoogle, signInAnonymously, saveUserProfile }
export default app
