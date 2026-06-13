// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCG47oGyDMGl8JacBYfFsXP7cjwj9bMQfI",
  authDomain: "atividade-final-f1206.firebaseapp.com",
  projectId: "atividade-final-f1206",
  storageBucket: "atividade-final-f1206.firebasestorage.app",
  messagingSenderId: "639835121735",
  appId: "1:639835121735:web:b426baf9be05b38558e962",
  measurementId: "G-Y8PGR7838L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);