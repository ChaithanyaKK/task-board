
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAEg28aBD1T7UJG05EojK4wg4zLTtfbCe4",
  authDomain: "taskboard-1162e.firebaseapp.com",
  projectId: "taskboard-1162e",
  storageBucket: "taskboard-1162e.firebasestorage.app",
  messagingSenderId: "796301961722",
  appId: "1:796301961722:web:389d1ec112a77714585c43",
  measurementId: "G-3ZG2YFSSV4"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
