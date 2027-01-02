import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
  const firebaseConfig = {
    apiKey: "AIzaSyB1I7_pahqHlpqYLJzRTpYVg-3ECJpDi1o",
  authDomain: "marvel-game-8aa5e.firebaseapp.com",
  projectId: "marvel-game-8aa5e",
  storageBucket: "marvel-game-8aa5e.firebasestorage.app",
  messagingSenderId: "578021423637",
  appId: "1:578021423637:web:4869fbdc82930c35636c1c",
  measurementId: "G-TCKRZJZ2YB"
  };
const box = document.getElementById("player");
const label = document.createElement("h2");
box.replaceWith(label);
onAuthStateChanged(getAuth(initializeApp(firebaseConfig)), user => {
  if (!user) return location.replace("index.html");
  label.textContent = user.displayName;
});
