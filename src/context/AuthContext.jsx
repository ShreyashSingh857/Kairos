import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { const url = new URL(window.location.href); const token = url.searchParams.get('token') || localStorage.getItem(api.tokenKey); if (url.searchParams.get('token')) { localStorage.setItem(api.tokenKey, token); url.searchParams.delete('token'); window.history.replaceState({}, '', url.pathname + url.search); } if (!token) return setLoading(false); try { const data = await api.get('/auth/me'); setUser({ ...data, id: data._id }); } catch { localStorage.removeItem(api.tokenKey); } finally { setLoading(false); } })(); }, []);
  const setSession = data => { localStorage.setItem(api.tokenKey, data.token); setUser({ ...data.user, id: data.user._id }); };
  const signInWithEmail = async (email, password) => setSession(await api.post('/auth/login', { email, password }));
  const signUp = async (email, password, fullName, username) => setSession(await api.post('/auth/register', { email, password, fullName, username }));
  const signOut = async () => { localStorage.removeItem(api.tokenKey); setUser(null); };
  const signInWithGoogle = async () => { window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`; };
  return <AuthContext.Provider value={{ user, loading, signInWithEmail, signInWithGoogle, signUp, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuthContext = () => useContext(AuthContext);