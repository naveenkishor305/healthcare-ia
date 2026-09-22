/* eslint-disable react-refresh/only-export-components -- context + hook live together by design */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ROLE_DEFS, type RoleId } from "../data/roles";

interface SessionState {
  role: RoleId | null;
}

interface SessionContextValue extends SessionState {
  /** True once a role has been selected for this browser session. */
  isAuthenticated: boolean;
  signIn: (role: RoleId) => void;
  switchRole: (role: RoleId) => void;
  signOut: () => void;
}

const STORAGE_KEY = "hospital-os.session.v1";

function readStoredRole(): RoleId | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionState;
    return parsed.role && parsed.role in ROLE_DEFS ? parsed.role : null;
  } catch {
    return null;
  }
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<RoleId | null>(() => readStoredRole());

  const persist = useCallback((next: RoleId | null) => {
    try {
      if (next) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ role: next }));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage may be unavailable (private mode); session stays in memory.
    }
  }, []);

  const signIn = useCallback(
    (next: RoleId) => {
      setRole(next);
      persist(next);
    },
    [persist],
  );

  const signOut = useCallback(() => {
    setRole(null);
    persist(null);
  }, [persist]);

  const value = useMemo<SessionContextValue>(
    () => ({
      role,
      isAuthenticated: role !== null,
      signIn,
      switchRole: signIn,
      signOut,
    }),
    [role, signIn, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
