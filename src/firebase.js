// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBuyLAbRo1PhQzPEHXFSMOHgfo62Omokds",
  authDomain: "water-appeals-e2105.firebaseapp.com",
  projectId: "water-appeals-e2105",
  storageBucket: "water-appeals-e2105.firebasestorage.app",
  messagingSenderId: "1022212501411",
  appId: "1:1022212501411:web:a95c4d201650b01a97f416",
  measurementId: "G-94THEXZ82T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)