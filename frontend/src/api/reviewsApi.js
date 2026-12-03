import apiClient from './apiClient';

function getBasePath(brandId, drinkId) {
    return `/brands/${brandId}/drinks/${drinkId}/reviews`;
}

export async function getReviews(
    brandId,
    drinkId,
    page = 1,
    pageSize = 6,
    rating = '',
    userId = ''
) {
    const response = await apiClient.get(
        getBasePath(brandId, drinkId),
        {
            params: {
                page,
                pageSize,
                rating: rating === ''
                    ? undefined
                    : Number(rating),
                userId: userId === ''
                    ? undefined
                    : Number(userId)
            }
        }
    );

    return response.data;
}

export async function getReview(brandId, drinkId, reviewId) {
    const response = await apiClient.get(
        `${getBasePath(brandId, drinkId)}/${reviewId}`
    );

    return response.data;
}

export async function createReview(brandId, drinkId, data) {
    const response = await apiClient.post(
        getBasePath(brandId, drinkId),
        data
    );

    return response.data;
}

export async function updateReview(
    brandId,
    drinkId,
    reviewId,
    data
) {
    await apiClient.put(
        `${getBasePath(brandId, drinkId)}/${reviewId}`,
        data
    );
}

export async function deleteReview(brandId, drinkId, reviewId) {
    await apiClient.delete(
        `${getBasePath(brandId, drinkId)}/${reviewId}`
    );
}