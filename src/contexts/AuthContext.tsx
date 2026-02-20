import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

type AppRole = "admin" | "quimico" | "recepcionista";

interface AuthContextType {
  user: User | null;
  role: AppRole | null;
  mustChangePassword: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async (userId: string) => {
    const [{ data: roleData }, { data: profileData }] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", userId).single(),
      supabase.from("profiles").select("must_change_password").eq("user_id", userId).single(),
    ]);
    setRole((roleData?.role as AppRole) || null);
    setMustChangePassword(profileData?.must_change_password || false);
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user);
          // Defer data fetch to avoid Supabase auth deadlock
          setTimeout(async () => {
            try {
              await fetchUserData(session.user.id);
            } catch (e) {
              console.error("Failed to fetch user data", e);
            }
            setLoading(false);
          }, 0);
        } else {
          setUser(null);
          setRole(null);
          setMustChangePassword(false);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const updatePassword = async (newPassword: string) => {
    if (user) {
      // Update profile BEFORE changing password to avoid race condition
      // with onAuthStateChange re-fetching must_change_password
      await supabase
        .from("profiles")
        .update({ must_change_password: false })
        .eq("user_id", user.id);
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      // Revert profile change if password update fails
      if (user) {
        await supabase
          .from("profiles")
          .update({ must_change_password: true })
          .eq("user_id", user.id);
      }
      // If session is invalid, sign out
      if (error.message?.includes("session") || error.message?.includes("Session") || error.status === 403) {
        await supabase.auth.signOut();
      }
      return { error: error.message };
    }

    setMustChangePassword(false);
    return { error: null };
  };

  return (
    <AuthContext.Provider
      value={{ user, role, mustChangePassword, loading, signIn, signOut, updatePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
