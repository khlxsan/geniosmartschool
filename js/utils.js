// =============================================
// GENIO SMART SCHOOL - Utility Functions
// =============================================

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - 'success' | 'error' | 'info' | 'warning'
 */
export function showToast(message, type = 'info') {
  // Remove existing toast
  const existing = document.getElementById('gs-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'gs-toast';
  toast.className = `gs-toast gs-toast--${type}`;
  toast.innerHTML = `
    <div class="gs-toast__icon">${getToastIcon(type)}</div>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('gs-toast--show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('gs-toast--show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function getToastIcon(type) {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };
  return icons[type] || 'ℹ';
}

/**
 * Format tanggal Indonesia
 */
export function formatDate(date) {
  if (!date) return '-';
  const d = date.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Format tanggal pendek
 */
export function formatDateShort(date) {
  if (!date) return '-';
  const d = date.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Buat loading spinner HTML
 */
export function loadingSpinner(message = 'Memuat...') {
  return `
    <div class="gs-loading">
      <div class="gs-spinner"></div>
      <p>${message}</p>
    </div>
  `;
}

/**
 * Truncate text
 */
export function truncate(text, length = 50) {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
}

/**
 * Validate email format
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Generate random ID
 */
export function generateId(prefix = '') {
  return prefix + Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Get color for score
 */
export function getScoreColor(score) {
  if (score >= 80) return '#22c55e';
  if (score >= 60) return '#f59e0b';
  return '#ef4444';
}

/**
 * Get label for score
 */
export function getScoreLabel(score) {
  if (score >= 80) return 'Sangat Baik';
  if (score >= 60) return 'Cukup';
  return 'Perlu Bimbingan';
}

/**
 * Debounce function
 */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
