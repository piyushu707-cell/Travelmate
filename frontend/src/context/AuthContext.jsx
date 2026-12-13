import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        () => localStorage.getItem("travelmate_token")
    );
    const [loading, setLoading] = useState(true);

    // Restore the existing login session
    useEffect(() => {
        const fetchUser = async () => {
            const savedToken = localStorage.getItem("travelmate_token");

            if (!savedToken) {
                setToken(null);
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                const response = await API.get("/users/profile");

                setToken(savedToken);
                setUser(response.data.user || response.data);
            } catch (error) {
                console.error(
                    "Session restoration failed:",
                    error.response?.data || error.message
                );

                localStorage.removeItem("travelmate_token");
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Login
    const login = async (identifier, password) => {
        const response = await API.post("/auth/login", {
            identifier,
            password
        });

        const { token: newToken, user: loggedInUser } = response.data;

        localStorage.setItem("travelmate_token", newToken);

        setToken(newToken);
        setUser(loggedInUser);

        return response.data;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("travelmate_token");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(token && user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;