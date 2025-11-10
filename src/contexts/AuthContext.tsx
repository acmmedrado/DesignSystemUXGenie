import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  clearAuthToken,
  getStoredToken,
} from "@/services/auth-storage";
import { setHttpClientAuthToken } from "@/services/httpClient";
import {
  getCurrentUser,
  type CurrentUserResponse,
} from "@/services/user";

interface AuthContextValue {
  user: CurrentUserResponse | null;
  isAuthenticating: boolean;
  refreshUser: () => Promise<CurrentUserResponse | null>;
  logout: () => void;
  setUser: React.Dispatch<
    React.SetStateAction<CurrentUserResponse | null>
  >;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<CurrentUserResponse | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function initialize() {
      const stored = getStoredToken();

      if (!stored?.value) {
        if (isMounted) {
          setUser(null);
          setIsAuthenticating(false);
        }
        return;
      }

      setHttpClientAuthToken(stored.value);

      try {
        const currentUser = await getCurrentUser();
        if (isMounted) {
          setUser(currentUser);
        }
      } catch (error) {
        clearAuthToken();
        setHttpClientAuthToken(null);
        if (isMounted) {
          setUser(null);
        }
        console.error("Failed to fetch current user.", error);
      } finally {
        if (isMounted) {
          setIsAuthenticating(false);
        }
      }
    }

    void initialize();

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      console.error("Failed to refresh current user.", error);

      const status = (error as { response?: { status?: number } })?.response?.status;
      if (status === 401) {
        clearAuthToken();
        setHttpClientAuthToken(null);
        setUser(null);
      }

      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    setHttpClientAuthToken(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAuthenticating,
    refreshUser,
    logout,
    setUser,
  }), [user, isAuthenticating, refreshUser, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
