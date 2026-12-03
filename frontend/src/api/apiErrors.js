import axios from 'axios';

export function getApiError(
    error,
    fallback = 'Something went wrong.'
) {
    console.error(error);

    // JavaScript error, not an Axios error
    if (!axios.isAxiosError(error)) {
        return fallback;
    }

    // Axios error without an HTTP response
    if (!error.response) {
        return 'Unable to connect to the server. Please try again.';
    }

    const { data, status } = error.response;

    if (typeof data === 'string' && data.trim()) {
        return data;
    }

    if (data?.errors) {
        return Object.values(data.errors)
            .flat()
            .join(' ');
    }

    if (data?.message || data?.detail) {
        return data.message || data.detail;
    }

    switch (status) {
        case 400:
            return 'Invalid request. Please check your input.';

        case 401:
            return 'Your session has expired. Please sign in again.';

        case 403:
            return 'You do not have permission to perform this action.';

        case 404:
            return 'The requested resource was not found.';

        case 409:
            return 'This resource already exists or conflicts with existing data.';

        case 422:
            return 'Please check the provided values.';

        case 500:
            return 'An internal server error occurred.';

        default:
            return fallback;
    }
}