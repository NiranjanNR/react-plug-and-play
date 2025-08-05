import { useState } from 'react';
import { loginService } from '../services/authService';
import { useAuthStore } from '../../../stores/authStore';

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const login = useAuthStore((state) => state.login);

    const handleLogin = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await loginService(email, password);
            login(data.user, data.token);
            return true;
        } catch (err) {
            setError(err.message || 'Login failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { handleLogin, loading, error };
};
