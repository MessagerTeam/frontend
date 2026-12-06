import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    useEffect, ReactNode,
} from 'react';
import { AuthStorage } from '@/util/AuthStorage';
import * as SecureStore from 'expo-secure-store';
import {
    ACCESS_TOKEN_KEY,
    AuthContextValue,
    REFRESH_TOKEN_KEY,
} from "@/types/http";
import {UserSummary} from "@/types/user";
import {API_BASE_URL} from "@/constants/api";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [user, setUser] = useState<UserSummary | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function restoreSession(){
            try{
                const storedToken = await AuthStorage.getItem(ACCESS_TOKEN_KEY);

                if(isMounted && storedToken){
                    setAccessToken(storedToken);
                }
            }finally {
                if(isMounted){
                    setIsLoading(false);
                }
            }
        }

        void restoreSession();

        return() => {
            isMounted = false;
        }
    }, [])

    const getAccessToken = useCallback(async () => {
        if(accessToken){
            return accessToken;
        }

        return AuthStorage.getItem(ACCESS_TOKEN_KEY);
    }, [accessToken]);

    const setTokens = useCallback(async (
        newAccessToken: string | null,
        newUser?: UserSummary | null
    ) => {

        await AuthStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken || "");

        setAccessToken(newAccessToken);

        if (newUser !== undefined) {
            setUser(newUser);
        }
    },[])

    const registering = useCallback(async (username: string, email: string, password: string, displayName: string) => {
        const response = await fetch(
            `${API_BASE_URL}/auth/register`,
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, email, password, displayName }),
            },
        );

        if(!response.ok){
            throw new Error('Service returned error');
        }

        const data = (await response.json()) as {
            accessToken: string;
            user: UserSummary;
        }

        await setTokens(data.accessToken, data.user);

    }, [setTokens]);

    const refresh = useCallback(async () => {
       const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
           method: 'POST',
           credentials: 'include',
       })

        if(!response.ok){
            throw new Error('Service returned error');
        }

        const data = (await response.json()) as {
            accessToken: string;
            user: UserSummary;
        }

        await setTokens(data.accessToken, data.user);
    },[setTokens])

    const signIn = useCallback(async (username: string, password: string) => {
        const response = await fetch(
            `${API_BASE_URL}/auth/login`,
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            },
        );

        if(!response.ok){
            throw new Error('Неверный username или пароль')
        }

        const data = (await response.json()) as {
            accessToken: string;
            user: UserSummary;
        }

        await setTokens(data.accessToken, data.user);

    },[setTokens]);

    const logout = useCallback(async () => {
        setAccessToken(null);
        setUser(null);

        await AuthStorage.removeItem(ACCESS_TOKEN_KEY);
        await AuthStorage.removeItem(REFRESH_TOKEN_KEY);
    }, [])

    const value = useMemo(
        () => ({
            isLoading,
            isAuthenticated: Boolean(accessToken),
            user,
            accessToken,
            setTokens,
            getAccessToken,
            logout,
            signIn,
            refresh,
            registering
        }),
        [
            isLoading,
            accessToken,
            user,
            signIn,
            refresh,
            registering,
            getAccessToken,
            setTokens,
            logout,
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

}

export function useAuthContext(): AuthContextValue{
    const context = useContext(AuthContext);

    if(!context){
        throw new Error('\'useAuthContext must be used within AuthProvider\'');
    }

    return context;
}
