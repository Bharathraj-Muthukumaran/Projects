
import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA9MLMGATp1CvLBZInXCOdpORKxfRuB3Uc",
  authDomain: "e-store-68991.firebaseapp.com",
  projectId: "e-store-68991",
  storageBucket: "e-store-68991.firebasestorage.app",
  messagingSenderId: "282630366519",
  appId: "1:282630366519:web:b2c226d21cfc6523e926b2",
  measurementId: "G-5D9RPK9QYS"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
export { auth, googleProvider, signInWithPopup, signOut };