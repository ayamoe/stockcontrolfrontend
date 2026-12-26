import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [currentUser, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    // Login
    const login = (response) => {

        const { token, user } = response;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setCurrentUser(user);
    };

    // Logout
    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setCurrentUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                currentUser,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}