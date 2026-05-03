// =============================================
// GENIO SMART SCHOOL - Authentication & Routing
// =============================================

import { auth, db } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { showToast } from './utils.js';

// =============================================
// Role-based redirects
// =============================================
const ROLE_REDIRECTS = {
  admin: 'pages/admin/dashboard.html',
  guru: 'pages/guru/dashboard.html',
  siswa: 'pages/siswa/dashboard.html',
  tentor: 'pages/tentor/dashboard.html'
};


/**
 * Login user
 */
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (!userDoc.exists()) {
      throw new Error('Data pengguna tidak ditemukan.');
    }

    const userData = userDoc.data();
    showToast(`Selamat datang, ${userData.name}!`, 'success');
    return { success: true, user, userData };
  } catch (error) {
    const msg = getFirebaseErrorMessage(error.code) || error.message;
    showToast(msg, 'error');
    return { success: false, error: msg };
  }
}

/**
 * Logout user
 */
export async function logoutUser() {
  try {
    await signOut(auth);
    localStorage.removeItem('gs_user');
    showToast('Berhasil keluar dari sistem.', 'info');
    window.location.href = '../../login.html';
  } catch (error) {
    showToast('Gagal keluar dari sistem.', 'error');
  }
}

/**
 * Get current user data
 */
export async function getCurrentUserData() {
  const user = auth.currentUser;
  if (!user) return null;

  const userDoc = await getDoc(doc(db, 'users', user.uid));
  if (!userDoc.exists()) return null;

  return { uid: user.uid, ...userDoc.data() };
}

/**
 * Protect page - check auth and role
 * Call this at the top of each dashboard page
 */
export function protectPage(requiredRole) {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();

      if (!user) {
        window.location.href = '../../login.html';
        reject('Not authenticated');
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (!userDoc.exists()) {
          window.location.href = '../../login.html';
          reject('No user data');
          return;
        }

        const userData = { uid: user.uid, ...userDoc.data() };

        if (requiredRole && userData.role !== requiredRole) {
          // Redirect to correct role dashboard
          const redirect = ROLE_REDIRECTS[userData.role];
          if (redirect) {
            window.location.href = '../../' + redirect;
          } else {
            window.location.href = '../../login.html';
          }
          reject('Wrong role');
          return;
        }

        resolve(userData);
      } catch (error) {
        window.location.href = '../../login.html';
        reject(error);
      }
    });
  });
}

/**
 * Redirect after login based on role
 */
export function redirectByRole(role) {
  const redirect = ROLE_REDIRECTS[role];
  if (redirect) {
    // If we are currently in login.html, we just need to go to 'pages/...'
    const isRoot = !window.location.pathname.includes('/pages/');
    window.location.href = isRoot ? redirect : '../../' + redirect;
  } else {
    window.location.href = 'login.html';
  }
}

/**
 * Firebase error messages in Indonesian
 */
function getFirebaseErrorMessage(code) {
  const messages = {
    'auth/email-already-in-use': 'Email sudah terdaftar. Silakan login.',
    'auth/weak-password': 'Password minimal 6 karakter.',
    'auth/user-not-found': 'Email tidak ditemukan.',
    'auth/wrong-password': 'Password salah.',
    'auth/invalid-email': 'Format email tidak valid.',
    'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi nanti.',
    'auth/network-request-failed': 'Koneksi internet bermasalah.',
    'auth/invalid-credential': 'Email atau password salah.'
  };
  return messages[code];
}
