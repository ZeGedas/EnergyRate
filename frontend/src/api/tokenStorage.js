const STORAGE_KEY = 'energyrate_session';

export function getSession() {
    const session = sessionStorage.getItem(STORAGE_KEY)
    return session ? JSON.parse(session) : null;
}

export function saveSession(session) {
    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(session)
    );

    window.dispatchEvent(new Event('auth-change'));
}

export function clearSession() {
    sessionStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('auth-change'));
}