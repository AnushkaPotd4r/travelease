export const STORAGE_KEYS = {
  USERS: "travelease_users",
  CURRENT_USER: "travelease_current_user",
  REMEMBER_EMAIL: "travelease_remember_email",
  BOOKINGS: "travelease_bookings",
  INQUIRIES: "travelease_inquiries",
};

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted environments
  }
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function generateBookingId() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `TE-${year}-${randomDigits}`;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
}

export function isValidMobile(mobile) {
  const digits = String(mobile || "").replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(digits) || /^\d{10}$/.test(digits);
}
