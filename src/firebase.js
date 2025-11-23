// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiO0CGuiGU6ypURQyHlgwG2xpbJ-qROto",
  authDomain: "guestbook-1-4382a.firebaseapp.com",
  projectId: "guestbook-1-4382a",
  storageBucket: "guestbook-1-4382a.firebasestorage.app",
  messagingSenderId: "731429848708",
  appId: "1:731429848708:web:dd8d63e2fb90dc46b764d1",
  measurementId: "G-CEC4LRR2T4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);