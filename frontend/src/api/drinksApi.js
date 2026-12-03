import apiClient from './apiClient';

function getBasePath(brandId) {
    return `/brands/${brandId}/drinks`;
}

export async function getDrinks(
    brandId,
    page = 1,
    pageSize = 6,
    flavor = '',
    minCaffeine = ''
) {
    const response = await apiClient.get(
        getBasePath(brandId),
        {
            params: {
                page,
                pageSize,
                flavor: flavor || undefined,
                minCaffeine: minCaffeine === ''
                    ? undefined
                    : Number(minCaffeine)
            }
        }
    );

    return response.data;
}

export async function getDrink(brandId, drinkId) {
    const response = await apiClient.get(`${getBasePath(brandId)}/${drinkId}`);

    return response.data;
}

export async function createDrink(brandId, data) {
    const response = await apiClient.post(
        getBasePath(brandId),
        data
    );

    return response.data;
}

export async function updateDrink(brandId, drinkId, data) {
    await apiClient.put(
        `${getBasePath(brandId)}/${drinkId}`,
        data
    );
}

export async function deleteDrink(brandId, drinkId) {
    await apiClient.delete(
        `${getBasePath(brandId)}/${drinkId}`
    );
}