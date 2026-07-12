// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeFirestore, persistentLocalCache } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsDjkjVYMPfle5Offub7WpmylqEWdM-80",
  authDomain: "aventra-7.firebaseapp.com",
  projectId: "aventra-7",
  storageBucket: "aventra-7.firebasestorage.app",
  messagingSenderId: "127236026939",
  appId: "1:127236026939:web:7f996d62110f09b6c7a21e",
  measurementId: "G-EVZ7XPJ9PH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Auth and Google Provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore with persistent cache
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache()
});