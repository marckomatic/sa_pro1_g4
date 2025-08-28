import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);
    const [accessToken, setAccessToken] = useState(() => localStorage.getItem("accessToken") || null);
    const [profileId, setProfileId] = useState(null);
    const [profiles, setProfiles] = useState([]);

    const login = (userData, token) => {
        setUser(userData);
        setAccessToken(token);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("accessToken", token)
    };

    const logout = () => {
        setUser(null);
        setAccessToken(null);
        setProfiles([]);
        setProfileId(null);
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
    };

    return (
        <AuthContext.Provider 
            value={{ 
                user, 
                accessToken, 
                profileId, 
                setProfileId,
                profiles,
                setProfiles, 
                login, 
                logout 
            }}>
            {children}
        </AuthContext.Provider>
    )
}