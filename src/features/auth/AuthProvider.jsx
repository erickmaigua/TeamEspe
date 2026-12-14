import { useState, useEffect, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, getDoc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebase/client';
import { AuthContext } from './authContext';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isJuez, setIsJuez] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const tokenResult = await firebaseUser.getIdTokenResult();
        let userRoleFetched = 'player';
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            userRoleFetched = userDoc.data().role || 'player';
          }
        } catch (e) {
          console.error('Error loading user role', e);
        }

        const isAdminUser =
          !!tokenResult.claims.admin ||
          firebaseUser.email === 'admin@teamespe.com' ||
          userRoleFetched === 'admin';

        setIsAdmin(isAdminUser);
        setIsJuez(userRoleFetched === 'juez');
        setUser(firebaseUser);
      } else {
        setUser(null);
        setIsAdmin(false);
        setIsJuez(false);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = useCallback(async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }, []);

  const register = useCallback(async (email, password, displayName, universityId) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    try {
      const batch = writeBatch(db);

      batch.set(doc(db, 'users', credential.user.uid), {
        uid: credential.user.uid,
        displayName,
        email,
        universityId: universityId || '',
        nick: '',
        teamName: '',
        roleVisible: 'player',
        role: 'player',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      if (universityId) {
        batch.set(doc(db, 'universityIds', universityId), {
          uid: credential.user.uid,
          createdAt: serverTimestamp(),
        });
      }

      await batch.commit();
      return credential;
    } catch (error) {
      if (auth.currentUser) {
        await auth.currentUser.delete();
      }
      if (error.code === 'permission-denied') {
        const customError = new Error('El ID de la universidad ya está registrado en otra cuenta.');
        customError.code = 'custom/university-id-already-in-use';
        throw customError;
      }
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    return signOut(auth);
  }, []);

  const resetPassword = useCallback(async (email) => {
    return sendPasswordResetEmail(auth, email);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, isJuez, login, register, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}
