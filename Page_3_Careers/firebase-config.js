
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-analytics.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyC_Laf0YNTUqMe6e6vfmmydIxOrYPjpkps",
  authDomain: "hackathon-hotel.firebaseapp.com",
  projectId: "hackathon-hotel",
  storageBucket: "hackathon-hotel.firebasestorage.app",
  messagingSenderId: "626037636006",
  appId: "1:626037636006:web:d4ddd69a3bc85145faed67",
  measurementId: "G-LNPSNW4Z04"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, collection, addDoc, serverTimestamp };

