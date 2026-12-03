import apiClient from './apiClient';

export async function getBrands(
    page = 1,
    pageSize = 6,
    country = ''
) {
    const response = await apiClient.get('/brands', {
        params: {
            page,
            pageSize,
            country: country || undefined
        }
    });

    return response.data;
}

export async function getBrand(brandId) {
    const response = await apiClient.get(
        `/brands/${brandId}`
    );

    return response.data;
}

export async function createBrand(data) {
    const response = await apiClient.post('/brands', data);

    return response.data;
}

export async function updateBrand(brandId, data) {
    await apiClient.put(`/brands/${brandId}`, data);
}

export async function deleteBrand(brandId) {
    await apiClient.delete(`/brands/${brandId}`);
}