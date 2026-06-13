import {
    createContext,
    useEffect,
    useState
} from "react";

import {
    setAccessToken,
    clearAccessToken
} from "./tokenStorage";

import {
    refreshTokenApi
} from "../api/authApi";

export const AuthContext =
    createContext(null);

export function AuthProvider({
    children
}) {

    const [
        authenticated,
        setAuthenticated
    ] = useState(false);

    const [
        initialized,
        setInitialized
    ] = useState(false);

    useEffect(() => {

        bootstrap();

    }, []);

    async function bootstrap() {

        try {

            const response =
                await refreshTokenApi();

            setAccessToken(
                response.data.accessToken
            );

            setAuthenticated(true);

        } catch {

            clearAccessToken();

            setAuthenticated(false);

        } finally {

            setInitialized(true);
        }
    }

    const login =
        token => {

            setAccessToken(token);

            setAuthenticated(true);
        };

    const logout =
        () => {

            clearAccessToken();

            setAuthenticated(false);
        };

    return (

        <AuthContext.Provider
            value={{
                authenticated,
                initialized,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}