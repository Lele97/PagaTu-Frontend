const USER_KEY = 'user';
const TOKEN_KEY = 'authToken';

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export const isSignedIn = () => Boolean(getStoredUser()?.username || getStoredUser()?.email);

export const setSessionUser = (userData) => {
    localStorage.removeItem(TOKEN_KEY);
    if (userData) {
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
    }
};

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
};

export const readCsrfToken = () => {
    if (typeof document === 'undefined') return '';
    const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : '';
};
