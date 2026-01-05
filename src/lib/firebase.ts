import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAQRHUQ46vWiVljrU2_oRTToNAgrH53ep0",
  authDomain: "sharezweb.firebaseapp.com",
  projectId: "sharezweb",
  storageBucket: "sharezweb.firebasestorage.app",
  messagingSenderId: "318432349450",
  appId: "1:318432349450:web:374f0a22f2144737023ef3",
  measurementId: "G-PVDCK61KL9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

export const authService = {
  signUp: async (email: string, password: string, fullName: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: fullName });
    return userCredential.user;
  },
  
  signIn: async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },
  
  signInWithGoogle: async () => {
    const userCredential = await signInWithPopup(auth, googleProvider);
    return userCredential.user;
  },
  
  signInWithGithub: async () => {
    const userCredential = await signInWithPopup(auth, githubProvider);
    return userCredential.user;
  },
  
  signOut: async () => {
    await signOut(auth);
  }
};