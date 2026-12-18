
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import { supabase } from "../lib/supabase";

// Create authentication context
const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    // Listen for authentication changes
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(
      (event, session) => {

        setUser(session?.user ?? null);
        setLoading(false);

      }
    );

    // Clean up subscription
    return () => {
      subscription.unsubscribe();
    };

  }, []);

  // Logout function
  const logout = async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  return useContext(AuthContext);
}
