import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { User, UserRole } from '../types';
import { MOCK_USERS } from '../lib/mockData';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  loginAsDemo: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('demo_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If we have a demo user, don't listen to Firebase
    if (user && user.uid.startsWith('demo_')) {
      setLoading(false);
      return;
    }

    // If Firebase is not configured, just stop loading
    if (!auth || Object.keys(auth).length === 0) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser({ ...userDoc.data(), uid: firebaseUser.uid } as User);
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.warn('Firebase Auth failed, staying in current state', err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const signOut = async () => {
    try {
      await auth.signOut();
    } catch (e) {}
    setUser(null);
    localStorage.removeItem('demo_user');
  };

  const loginAsDemo = (role: UserRole) => {
    const demoUser = MOCK_USERS.find(u => u.role === role);
    if (demoUser) {
      setUser(demoUser);
      localStorage.setItem('demo_user', JSON.stringify(demoUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut, loginAsDemo }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
