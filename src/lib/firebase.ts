import { initializeApp, getApps, FirebaseApp } from 'firebase/app'
import { getFirestore, Firestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyDk9gSoazaMMooxesnBesw7hUA4DDvkses',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'calorie-caculator-ee53f.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'calorie-caculator-ee53f',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'calorie-caculator-ee53f.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '412814525286',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:412814525286:web:a500d75c37e3f2f02a7ea7',
}

// Initialize Firebase
let app: FirebaseApp
let db: Firestore

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}

db = getFirestore(app)

export { app, db }
