import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAvPDGNzQypes8n4r5sAaYwPAuuFfk6kCU",
    authDomain: "sample-5372b.firebaseapp.com",
    projectId: "sample-5372b",
    storageBucket: "sample-5372b.firebasestorage.app",
    messagingSenderId: "645102797602",
    appId: "1:645102797602:web:03c88082f42f6b3db95b7b",
    measurementId: "G-8FR1ZPN0H7"
  
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
