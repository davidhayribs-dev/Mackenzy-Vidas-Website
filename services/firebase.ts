// Fix: Removed leading blank lines and ensured standard v9 modular named export for initializeApp
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJWMZ3cUc_gAEK0RsoFPLCr_7JGu0ysxc",
  authDomain: "mackenzy-vida-31d39.firebaseapp.com",
  projectId: "mackenzy-vida-31d39",
  storageBucket: "mackenzy-vida-31d39.firebasestorage.app",
  messagingSenderId: "903202996036",
  appId: "1:903202996036:web:21068660dda93db720a111",
  measurementId: "G-8Q2SPYVVEH"
};

// Initialize Firebase instance using the modular initializeApp function
const app = initializeApp(firebaseConfig);

// Initialize and export services for use throughout the application
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;