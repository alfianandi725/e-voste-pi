// /lib/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {

  apiKey: "AIzaSyDk7jZrT7eArI4FD2emfRuiduJfqxHPuZA",

  authDomain: "evoste1.firebaseapp.com",

  projectId: "evoste1",

  storageBucket: "evoste1.firebasestorage.app",

  messagingSenderId: "760732382908",

  appId: "1:760732382908:web:36f5abfa090488511c02b9",

  measurementId: "G-068Y13YSNY"

};


const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const db = getFirestore(app);

export { db, analytics };
