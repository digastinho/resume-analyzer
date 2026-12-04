import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCB1huuL-SZ2wYzJC51DBqm0lrmKecRBKg",
  authDomain: "project-resume-analyzer.firebaseapp.com",
  projectId: "project-resume-analyzer",
  storageBucket: "project-resume-analyzer.firebasestorage.app",
  messagingSenderId: "405258776744",
  appId: "1:405258776744:web:d75ea291eb4cc40500129d",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
