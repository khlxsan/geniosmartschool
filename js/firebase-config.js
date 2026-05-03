// =============================================
// GENIO SMART SCHOOL - Firebase Configuration
// =============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJdw66tSt23MEEiav0KNBqK2YehFam8x0",
  authDomain: "genioweb.firebaseapp.com",
  projectId: "genioweb",
  storageBucket: "genioweb.firebasestorage.app",
  messagingSenderId: "790295953193",
  appId: "1:790295953193:web:a9d8684e84b64a1aeec138",
  measurementId: "G-TY1Y9B1DLL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
