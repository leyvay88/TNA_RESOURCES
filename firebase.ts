// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCqcJN6GyNReDjPZX6yv9yVVrrI5tDdtMI",
  authDomain: "tna-resources.firebaseapp.com",
  projectId: "tna-resources",
  storageBucket: "tna-resources.firebasestorage.app",
  messagingSenderId: "463655363232",
  appId: "1:463655363232:web:b10f74ea78631451d51fc5",
  measurementId: "G-TRG220XPJM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
