// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdN41SAnGmrFtuGij9y6otQ6efNykEHvk",
  authDomain: "react-project-ecd44.firebaseapp.com",
  projectId: "react-project-ecd44",
  storageBucket: "react-project-ecd44.firebasestorage.app",
  messagingSenderId: "459539539605",
  appId: "1:459539539605:web:75f6386dd8e14a64c2dd9c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);