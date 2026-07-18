import {createContext, useContext, useEffect, useMemo, useState} from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const [accessToken, setAccessToken] = useState(
        localStorage.getItem("accessToken")
    );

    // Store User
    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // Sign in
    const login = (userData, token) => {
        setUser(userData);

        setAccessToken(token);

        localStorage.setItem("user", JSON.stringify(userData));

        localStorage.setItem("accessToken", token);
    };

    // Log out
    const logout = () => {
        setUser(null);

        setAccessToken(null);

        localStorage.removeItem("user");

        localStorage.removeItem("accessToken");
    };

    // Authentication Status
    const isAuthenticated = !!accessToken;

    const value = useMemo(() => ({user, accessToken, isAuthenticated, login, logout}), [
        user,
        accessToken,
        isAuthenticated
    ]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    return useContext(AuthContext);
};