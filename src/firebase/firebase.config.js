// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbaElQAPaEIOTAIRBjiAbhJUkTALKjM8M",
  authDomain: "dragon-news-c483c.firebaseapp.com",
  projectId: "dragon-news-c483c",
  storageBucket: "dragon-news-c483c.firebasestorage.app",
  messagingSenderId: "770008533411",
  appId: "1:770008533411:web:a2247cc8c34864580cf216",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
