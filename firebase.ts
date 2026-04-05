import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
    apiKey: "AIzaSyD1tPWH-Vbpk70UD7JqQ0LoIIijyWDoNTo",
    authDomain: "notion-clone-7d9b9.firebaseapp.com",
    projectId: "notion-clone-7d9b9",
    storageBucket: "notion-clone-7d9b9.firebasestorage.app",
    messagingSenderId: "118483424136",
    appId: "1:118483424136:web:087b48c565678b5823a03d",
    measurementId: "G-H8D4P9GMYZ"
  };

  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  const db = getFirestore(app);

  export {db};