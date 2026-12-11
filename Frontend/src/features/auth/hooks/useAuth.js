import { useContext } from 'react';
import { authContext } from '../auth.context';
import { register, login, logout, getMe } from "../services/auth.api"

export const useAuth = () => {
    
    const context = useContext( authContext);
    const { user, setUser, loading, setLoading } = context;

}