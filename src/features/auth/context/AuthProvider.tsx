import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/authType";
import AuthContext from "./AuthContext";



const STORAGE_KEY = "nadin_auth_weather";

type AuthProviderProps = {
  children: ReactNode;
};

// Validate User
function isValidUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.trim().length > 0
  );
}

// Get User
function getUser(): User | null {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    if (!storedUser) {
      return null;
    }

    const parsedUser: unknown = JSON.parse(storedUser);
    if (!isValidUser(parsedUser)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      id: parsedUser.id,
      name: parsedUser.name.trim(),
    };
  } catch {
    return null;
  }
}

// Save User
function saveUser(user: User) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (error) {
    console.warn("Saving User is Failed:", error);
  }
}

// Remove User
function removeUser() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Removing USer is Failed:", error);
  }
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(getUser);

  const login = (name: string) => {
    const trimName = name.trim();

    if (!trimName) return;

    const newUser: User = {
      id: uuidv4(),
      name: trimName,
    };

    setUser(newUser);
    saveUser(newUser);
  };

  const logout = () => {
    setUser(null);
    removeUser();
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
