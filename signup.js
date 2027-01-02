import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile, setPersistence, browserLocalPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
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
const row = name.parentNode.contains(pass) ? name : name.parentNode;
const mailRow = row.cloneNode(true);
const mail = mailRow.matches("input") ? mailRow : mailRow.querySelector("input");
mail.type = "email"; mail.id = "mail"; mail.name = "mail"; mail.value = ""; mail.placeholder = "Email";
mailRow.style.display = "none";
row.after(mailRow);
const forgot = document.createElement("a");
forgot.href = "#"; forgot.textContent = "Forgot password?";
forgot.style.cssText = "display:block;text-align:center;margin:10px;color:#ffd23f";
button.after(forgot);
name.placeholder = "Email or username";
onAuthStateChanged(auth, user => { if (user && !busy) location.replace("home.html"); });
const label = (el, text) => { if (el) el.tagName === "INPUT" ? el.value = text : el.textContent = text; };
async function submit() {
  const user = name.value.trim(), word = pass.value;
  if (signup && !/^[a-z0-9_]{3,20}$/i.test(user)) return alert("Username: 3 to 20 letters, numbers or _");
  if (signup && !mail.value.includes("@")) return alert("Enter your email.");
  if (word.length < 6) return alert("Password needs at least 6 characters.");
  const email = signup ? mail.value.trim() : user.includes("@") ? user : user.toLowerCase() + "@beyonders.example.com";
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
    if (e.code === "auth/email-already-in-use") alert("This email already has an account.");
    else if (e.code === "auth/invalid-credential") alert("Wrong email or password.");
    else alert(e.message);
  }
}
async function reset() {
  const email = name.value.trim();
  if (!email.includes("@")) return alert("Type your email in the first box, then tap Forgot password.");
  try {
    await sendPasswordResetEmail(auth, email);
    alert("If an account exists, a reset link has been sent. Check Spam too.");
  } catch (e) { alert(e.message); }
}
window.addEventListener("click", e => {
  if (forgot.contains(e.target)) { e.preventDefault(); return reset(); }
  const onButton = button && button.contains(e.target), onLink = link && link.contains(e.target);
  if (!onButton && !onLink) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (onButton) return submit();
  signup = !signup;
  mailRow.style.display = signup ? "" : "none";
  forgot.style.display = signup ? "none" : "block";
  name.placeholder = signup ? "Username" : "Email or username";
  label(link, signup ? "Back to login" : "Signup");
  label(button, signup ? "Create account" : "Login");
  label(title, signup ? "Signup" : "Login");
}, true);
window.addEventListener("submit", e => { e.preventDefault(); e.stopImmediatePropagation(); submit(); }, true);
