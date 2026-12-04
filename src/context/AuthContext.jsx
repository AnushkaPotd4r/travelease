import { createContext, useContext, useState } from "react";
import { STORAGE_KEYS, readStorage, writeStorage } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(STORAGE_KEYS.CURRENT_USER, null)
  );

  const register = ({ fullName, email, mobile, password, gender }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStorage(STORAGE_KEYS.USERS, []);

    const alreadyExists = users.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (alreadyExists) {
      return {
        ok: false,
        error: "An account with this email address already exists. Please log in.",
      };
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      mobile: mobile.replace(/\D/g, "").slice(-10),
      password,
      gender,
      createdAt: new Date().toISOString(),
    };

    writeStorage(STORAGE_KEYS.USERS, [...users, newUser]);
    return { ok: true, user: newUser };
  };

  const login = ({ email, password, rememberMe }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!matched) {
      return {
        ok: false,
        error: "No account found with this email address. Please create an account first.",
      };
    }

    if (matched.password !== password) {
      return {
        ok: false,
        error: "Incorrect password. Please check your password and try again.",
      };
    }

    const sessionUser = {
      id: matched.id,
      fullName: matched.fullName,
      email: matched.email,
      mobile: matched.mobile,
      gender: matched.gender,
    };

    setCurrentUser(sessionUser);
    writeStorage(STORAGE_KEYS.CURRENT_USER, sessionUser);

    if (rememberMe) {
      writeStorage(STORAGE_KEYS.REMEMBER_EMAIL, matched.email);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEYS.REMEMBER_EMAIL);
      } catch {
        // Ignore storage error
      }
    }

    return { ok: true, user: sessionUser };
  };

  const resetPassword = ({ email, newPassword }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail);

    if (idx === -1) {
      return {
        ok: false,
        error: "No registered account matches this email address.",
      };
    }

    const updated = [...users];
    updated[idx] = { ...updated[idx], password: newPassword };
    writeStorage(STORAGE_KEYS.USERS, updated);
    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch {
      // Ignore storage error
    }
  };

  const getRememberedEmail = () =>
    readStorage(STORAGE_KEYS.REMEMBER_EMAIL, "") || "";

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: Boolean(currentUser),
        register,
        login,
        resetPassword,
        logout,
        getRememberedEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
