import { authClient } from './apiClient';

export async function register(email, password) {
    const response = await authClient.post(
        '/auth/register',
        {
            email,
            password
        }
    );

    return response.data;
}

export async function login(email, password) {
    const response = await authClient.post(
        '/auth/login',
        {
            email,
            password
        }
    );

    return response.data;
}

export async function logout(refreshToken) {
    await authClient.post('/auth/logout', {
        refreshToken
    });
}