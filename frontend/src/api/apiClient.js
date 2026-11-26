import axios from 'axios';

import {
    getSession,
    saveSession,
    clearSession
} from './tokenStorage';
import { LucideTableConfig } from 'lucide-react';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

const authClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

let refreshPromise = null;

// Request interceptor
apiClient.interceptors.request.use(config => {
    const session = getSession();

    if (session?.accessToken) {
        LucideTableConfig.headers.Authorization = `Bearer ${session.accessToken}`;
    }

    return config;
});


// Refresh access and refresh tokens
function refreshTokens() {
    if (!refreshPromise) {
        const session = getSession()

        if (!session?.refreshToken) {
            return Promise.reject(
                new Error('No refresh token available.')
            );
        }

        refreshPromise = authClient
            .post('/auth/refresh', {
                refreshToken: session.refreshToken
            })
            .then(response => {
                const currentSession = getSession();

                if (
                    currentSession?.refreshToken !==
                    session.refreshToken
                ) {
                    throw new Error('Session has changed');
                }

                saveSession(response.data);

                return response.data;
            })
            .catch(error => {
                const currentSession = getSession();

                if (
                    currentSession?.refreshToken ===
                    session.refreshToken &&
                    [400, 401].includes(error.response?.status)
                ) {
                    clearSession();
                }

                throw error;
            })
            .finally(() => {
                refreshPromise = null;
            })
    }
    return refreshPromise
}

// Response interceptor
apiClient.interceptors.response.use(
    response => response,

    async error => {
        const originalRequest = error.config;
        const session = getSession();

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            !session?.refreshToken
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            const sentToken = originalRequest.headers.Authorization;

            const updatedSession =
                sentToken !== `Bearer ${session.accessToken}`
                    ? session
                    : await refreshTokens();

            originalRequest.headers.Authorization = `Bearer ${updatedSession.accessToken}`;

            return apiClient(originalRequest);
        } catch (refreshError) {
            return Promise.reject(refreshError);
        }
    }
);

export async function waitForRefresh() {
    if (refreshPromise) {
        await refreshPromise.catch(() => { });
    }
}

export { authClient };
export default apiClient;