import { useState, useEffect } from 'react';

import AuthContext from './authContext';

import * as authApi from '../api/authApi';

import { waitForRefresh } from '../api/apiClient';

import {
    getSession,
    saveSession,
    clearSession
} from '../api/tokenStorage';

function AuthProvider({ children }) {
    const [session, setSession] = useState(getSession);

    useEffect(() => {
        function updateSession() {
            setSession(getSession());
        }

        window.addEventListener(
            'auth-change',
            updateSession
        );

        return () => {
            window.removeEventListener(
                'auth-change',
                updateSession
            );
        };
    }, []);

    async function login(email, password) {
        const data = await authApi.login(email, password);

        saveSession(data);

        return data;
    }

    async function register(email, password) {
        const data = await authApi.register(
            email,
            password
        );

        saveSession(data);

        return data;
    }

    async function logout() {
        await waitForRefresh();

        const currentSession = getSession();

        try {
            if (currentSession?.refreshToken) {
                await authApi.logout(
                    currentSession.refreshToken
                );
            }
        } finally {
            clearSession();
        }
    }

    const user = session
        ? {
            id: session.userId,
            email: session.email,
            role: session.role
        }
        : null;

    const value = {
        user,
        isAuthenticated: Boolean(session),
        isAdmin: user?.role === 'Admin',
        isMember: user?.role === 'Member',
        isGuest: user?.role === 'Guest',
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;