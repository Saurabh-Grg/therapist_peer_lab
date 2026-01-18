import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    console.log('useAuth: Setting up auth state listener');
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('useAuth: Auth state changed', { event, session });
        setSession(session);
        setUser(session?.user ?? null);
        
        // Defer role check with setTimeout to prevent deadlock
        if (session?.user) {
          console.log('useAuth: User found in session, checking admin role for:', session.user.id);
          setTimeout(() => {
            checkAdminRole(session.user.id);
          }, 0);
        } else {
          console.log('useAuth: No user in session, setting isAdmin to false');
          setIsAdmin(false);
        }
      }
    );

    // THEN check for existing session
    console.log('useAuth: Checking for existing session');
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('useAuth: Got session', session);
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        console.log('useAuth: Existing session has user, checking admin role');
        checkAdminRole(session.user.id);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminRole = async (userId: string) => {
    try {
      console.log('=== checkAdminRole START ===');
      console.log('Checking admin role for user:', userId);
      
      const response = await supabase
        .from('user_roles')
        .select('role');
      
      console.log('Admin role query response:', response);
      const { data, error } = response;
      
      console.log('Admin role check - raw data:', data);
      console.log('Admin role check - error:', error);
      
      if (error) {
        console.error('Error checking admin role:', error);
        setIsAdmin(false);
        return;
      }
      
      if (!data) {
        console.log('No data returned from user_roles');
        setIsAdmin(false);
        return;
      }
      
      // Check if any of the roles is 'admin'
      console.log('Data is array?', Array.isArray(data), 'Length:', data?.length);
      const hasAdminRole = Array.isArray(data) && data.some((item: any) => {
        console.log('Checking item:', JSON.stringify(item), 'role value:', item.role, 'is admin?', item.role === 'admin');
        return item.role === 'admin';
      });
      console.log('Final result - Has admin role?', hasAdminRole);
      setIsAdmin(hasAdminRole);
      console.log('=== checkAdminRole END ===');
    } catch (err) {
      console.error('Exception in checkAdminRole:', err);
      setIsAdmin(false);
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const redirectUrl = `${window.location.origin}/`;
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
        },
      },
    });

    return { error: error as Error | null };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, isAdmin, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}