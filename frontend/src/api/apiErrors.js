export function getApiError(error, fallback = 'Something went wrong.') {
    if (!error.response) {
        return 'Unable to connect to the server. Please try again';
    }

    const data = error.response.data;

    if (typeof data === 'string' && data.trim()) {
        return data;
    }

    if (data?.errors) {
        return Object.values(data.errors)
            .flat()
            .join(' ');
    }

    return data?.message || data?.detail || fallback;
}