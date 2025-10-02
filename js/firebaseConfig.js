import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAWzATizDkMg3Z-fUucAH9Vd147Y8o7zVg",
  authDomain: "feirinha-62b0d.firebaseapp.com",
  projectId: "feirinha-62b0d",
  storageBucket: "feirinha-62b0d.firebasestorage.app",
  messagingSenderId: "814318923279",
  appId: "1:814318923279:web:efbe588214eeda9cb57d7a",
  measurementId: "G-SPG16MN24F"
}

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, app };