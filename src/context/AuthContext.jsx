import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Keep the signed-in user and initial loading state available app-wide.
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  // Firebase tells us when a user signs in, signs out, or reloads the app.
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

    console.log("========== AUTH STATE ==========");
    console.log(currentUser);
    console.log("================================");

    setUser(currentUser);
    setLoading(false);
  });

  return unsubscribe;
}, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  // Let screens read the shared account state without importing the context directly.
  return useContext(AuthContext);
}
