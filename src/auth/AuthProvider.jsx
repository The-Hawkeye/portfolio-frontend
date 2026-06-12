import {
    createContext,
    useEffect,
    useState
} from "react";

import {
    getAccessToken,
    setAccessToken,
    clearAccessToken
} from "./tokenStorage";

export const AuthContext =
    createContext(null);

export function AuthProvider({
    children
}) {

    const [
        authenticated,
        setAuthenticated
    ] = useState(false);

    useEffect(() => {

        const token =
            getAccessToken();

        setAuthenticated(
            !!token
        );

    }, []);

    const login = token => {

        setAccessToken(token);

        setAuthenticated(true);
    };

    const logout = () => {

        clearAccessToken();

        setAuthenticated(false);
    };

    return (

        <AuthContext.Provider
            value={{
                authenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}