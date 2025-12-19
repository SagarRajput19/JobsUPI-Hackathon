import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCc4fvpes9XqnQqiigJ7SBSXp7yM_EHQIE",
  authDomain: "jobupi-hackathon.firebaseapp.com",
  projectId: "jobupi-hackathon",
  storageBucket: "jobupi-hackathon.firebasestorage.app",
  messagingSenderId: "336820699246",
  appId: "1:336820699246:web:f267f"
};

// Initialize Firebase only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
