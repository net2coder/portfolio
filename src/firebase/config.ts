
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyClUPgrEqIlOUGgTyGr6NoH8sV8-d_UK1c",
  authDomain: "my-portfolio-da908.firebaseapp.com",
  projectId: "my-portfolio-da908",
  storageBucket: "my-portfolio-da908.firebasestorage.app",
  messagingSenderId: "329563808263",
  appId: "1:329563808263:web:af4ec812b7f5bc32c300a2",
  measurementId: "G-Z09Q95SY1B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, db, storage };
