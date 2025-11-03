// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdgW8SxBDqCWg-S_xPdH8WYj1tm3aaO4Y",
  authDomain: "todo-app-d42d9.firebaseapp.com",
  projectId: "todo-app-d42d9",
  storageBucket: "todo-app-d42d9.firebasestorage.app",
  messagingSenderId: "245610736657",
  appId: "1:245610736657:web:f9577edbde2a9d5157d5b0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
