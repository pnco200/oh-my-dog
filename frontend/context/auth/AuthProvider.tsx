import { FC, useReducer, useEffect, useState } from 'react';
import { AuthContext, authReducer } from './';
import Cookies from 'js-cookie';
import { bigFanApi } from '../../api';
import router from 'next/router';
import axios from 'axios';

export interface AuthState {
    isLoggedIn: boolean;
}

const AUTH_INITIAL_STATE: AuthState = {
    isLoggedIn: false,
}

export const AuthProvider:FC<{children}> = ({ children }) => {
    const [state, dispatch] = useReducer( authReducer, AUTH_INITIAL_STATE );
    const [userName, setUserName] = useState<string>('');

    useEffect(() => {
        checkToken() ;
    }, [])     

    const checkToken = async() => {
        const token: any = Cookies.get("token")
        if (token == undefined) {
            Cookies.remove('token');
        } else {
            Cookies.set('token', token );
            let theUserName = Cookies.get("username");
            setUserName(theUserName as string);
            dispatch({ type: '[Auth] - Login' });
        }
    }

    const checkRole = async(): Promise <string[]> => { // Visitior: devuelve null. Sino devuelve un array con "Admin" o "User"
        const token: any = Cookies.get("token")

        if(!token){
            return null;
        }        
        try{
            const res = await bigFanApi.get("http://localhost:3000/ing/auth/userRoles/" + token);
            return res.data.roles
        }
        catch(error){
            return null
        }
    }

    const loginUser = async(email: string, password: string): Promise<boolean> => {
        try {
            const response = await axios.post("http://localhost:3000/ing/auth/login", { email, password});
            Cookies.set('token', response.data.token);

            Cookies.set('name', response.data.name);
            setUsername(response.data.name);

            dispatch({ type: '[Auth] - Login' });
            return true;
        } catch (error) {
            return false;
        }
    }

    const setUsername = (userName: string) : void => {
        Cookies.set('username', userName);
        setUserName(userName);
    }

    const registerUser = async(name: string, lastName: string, email: string, password: string) => {
        try {
            const { data } = await bigFanApi.post('/auth/register', { name, lastName, email, password });
            return {
                hasError: false,
                message: 'Registered user successfully.'
            }
        } catch (error) {
        }
    }
    const logout = () => {
        Cookies.remove('token');
        router.reload()
    }

    return (
        <AuthContext.Provider 
            value={{
                ...state,
                userName,
                // Methods
                loginUser,
                registerUser,
                logout,
                setUsername,
                checkRole
            }}
        >
            { children }
        </AuthContext.Provider>
    )
};