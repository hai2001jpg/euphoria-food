// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAMkRr-L9Hxg1dGd04L0a34TOJargWlMBs",
  authDomain: "euphoria-bistro.firebaseapp.com",
  projectId: "euphoria-bistro",
  storageBucket: "euphoria-bistro.firebasestorage.app",
  messagingSenderId: "871221019594",
  appId: "1:871221019594:web:d717cdc590569fca93c533",
  measurementId: "G-KLLRQ8E603"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {});
}
