import { createContext } from 'react';

interface ContextProps {
    isLoggedIn: boolean;
    userName: string;
    loginUser: (email: string, password: string) => Promise<boolean>;
    registerUser: (name: string, lastName: string, email: string, password: string) => Promise<{ hasError: boolean; message: string; } | undefined>;
    logout: () => void;
    setUsername: (username: string) => void;
    checkRole: () => Promise<string[]>;
}

export const AuthContext = createContext({} as ContextProps );