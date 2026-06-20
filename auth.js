// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// TODO: Replace the following with your app's Firebase project configuration
// You can find these in your Firebase Console -> Project Settings
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBdEKHYMblxuxfYPBvACAMEHnSR-m2fF-U",
  authDomain: "parulolx.firebaseapp.com",
  projectId: "parulolx",
  storageBucket: "parulolx.firebasestorage.app",
  messagingSenderId: "392039663484",
  appId: "1:392039663484:web:15700a2a18cf42e3f986f9",
  measurementId: "G-SKKWCX5X9J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// DOM Elements
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const googleBtn = document.getElementById('googleBtn');
const loginPage = document.getElementById('loginPage');

// Make sure to remove the previous loginForm event listener from App.js if it conflicts, 
// or simply handle the UI transition here once authenticated.

// Listen for auth state changes
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in.
    console.log("User logged in:", user.email);
    hideLoginPage();
  } else {
    // User is signed out.
    console.log("User logged out");
    loginPage.style.display = 'flex';
    loginPage.style.opacity = '1';
  }
});

// Email/Password Login
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail.value;
    const password = loginPassword.value;

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log("Successfully logged in with email:", user.email);
        // showToast is from App.js
        if (window.showToast) window.showToast('✅ Logged in successfully!');
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Login Error:", errorCode, errorMessage);
        alert(`Login failed: ${errorMessage}`);
      });
  });
}

// Google Login
if (googleBtn) {
  googleBtn.addEventListener('click', () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        // The signed-in user info.
        const user = result.user;
        console.log("Successfully logged in with Google:", user.email);
        if (window.showToast) window.showToast('✅ Logged in with Google!');
      }).catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Google Login Error:", errorCode, errorMessage);
        alert(`Google login failed: ${errorMessage}`);
      });
  });
}

// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signOut(auth).then(() => {
      console.log("Successfully logged out");
      if(window.showToast) window.showToast('👋 Logged out successfully');
    }).catch((error) => {
      console.error("Logout Error:", error);
    });
  });
}

function hideLoginPage() {
  if (loginPage) {
    loginPage.style.opacity = '0';
    loginPage.style.transition = 'opacity 0.4s ease';
    setTimeout(() => {
      loginPage.style.display = 'none';
      // If we need to trigger app init, it should have been done by App.js on DOMContentLoaded.
      // But if we want to ensure everything is visible:
      document.body.style.overflow = 'auto'; // in case we locked it
    }, 400);
  }
}