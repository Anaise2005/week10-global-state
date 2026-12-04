import { createContext, useContext, useMemo, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { sessionEnded } from "../app/sessionActions";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();
  const login = useCallback((name, email) => setUser({ name, email }), []);
  const logout = useCallback(() => { setUser(null); dispatch(sessionEnded()); }, [dispatch]);
  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
