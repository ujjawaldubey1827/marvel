import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, setPersistence, browserLocalPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
  const firebaseConfig = {
    apiKey: "AIzaSyB1I7_pahqHlpqYLJzRTpYVg-3ECJpDi1o",
  authDomain: "marvel-game-8aa5e.firebaseapp.com",
  projectId: "marvel-game-8aa5e",
  storageBucket: "marvel-game-8aa5e.firebasestorage.app",
  messagingSenderId: "578021423637",
  appId: "1:578021423637:web:4869fbdc82930c35636c1c",
  measurementId: "G-TCKRZJZ2YB"
  };
const auth = getAuth(initializeApp(firebaseConfig));
const find = (sel, word) => [...document.querySelectorAll(sel)].find(e => (e.value || e.textContent).trim().toLowerCase() === word);
const name = document.querySelector('input[type=text], input:not([type])');
const pass = document.querySelector('input[type=password]');
const keep = document.querySelector('input[type=checkbox]');
const button = find("button, input[type=submit], input[type=button]", "login");
const link = find("a", "signup");
const title = find("h1, h2", "login");
let signup = false, busy = false;
onAuthStateChanged(auth, user => { if (user && !busy) location.replace("home.html"); });
const label = (el, text) => { if (el) el.tagName === "INPUT" ? el.value = text : el.textContent = text; };
async function submit() {
  const user = name.value.trim(), word = pass.value;
  if (!/^[a-z0-9_]{3,20}$/i.test(user)) return alert("Username: 3 to 20 letters, numbers or _");
  if (word.length < 6) return alert("Password needs at least 6 characters.");
  const email = user.toLowerCase() + "@beyonders.example.com";
  busy = true;
  try {
    await setPersistence(auth, !keep || keep.checked ? browserLocalPersistence : browserSessionPersistence);
    if (signup) {
      const made = await createUserWithEmailAndPassword(auth, email, word);
      await updateProfile(made.user, { displayName: user });
    } else await signInWithEmailAndPassword(auth, email, word);
    location.replace("home.html");
  } catch (e) {
    busy = false;
    if (e.code === "auth/email-already-in-use") alert("This username is taken.");
    else if (e.code === "auth/invalid-credential") alert("Wrong username or password.");
    else alert(e.message);
  }
}
window.addEventListener("click", e => {
  const onButton = button && button.contains(e.target), onLink = link && link.contains(e.target);
  if (!onButton && !onLink) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (onButton) return submit();
  signup = !signup;
  label(link, signup ? "Back to login" : "Signup");
  label(button, signup ? "Create account" : "Login");
  label(title, signup ? "Signup" : "Login");
}, true);
window.addEventListener("submit", e => { e.preventDefault(); e.stopImmediatePropagation(); submit(); }, true);
