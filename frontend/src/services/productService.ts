import type { Product, ProductInput } from '../types/Product';

const API_URL = '/api/products';

async function request<T>(
    url: string,
    options?: RequestInit
): Promise<T> {

    const response = await fetch(url, {
        ...options,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
        const validationErrors = result.errors
            ? Object.values(result.errors).flat().join(', ')
            : '';

        throw new Error(
            validationErrors || result.message || 'Request failed'
        );
    }
    return result as T;
}

// Get all products
export const getProducts = (): Promise<Product[]> => {
    return request<Product[]>(API_URL);
};

// Get single product
export const getProduct = (id: number): Promise<Product> => {
    return request<Product>(`${API_URL}/${id}`);
};

// Create product
export const createProduct = (
    data: ProductInput
) => {
    return request<{ message: string; data: Product }>(
        API_URL,
        {
            method: 'POST',
            body: JSON.stringify(data),
        }
    );
};

// Update product
export const updateProduct = (
    id: number,
    data: ProductInput
) => {
    return request<{ message: string; data: Product }>(
        `${API_URL}/${id}`,
        {
            method: 'PUT',
            body: JSON.stringify(data),
        }
    );
};

// Delete product
export const deleteProduct = (id: number) => {
    return request<{ message: string }>(
        `${API_URL}/${id}`,
        {
            method: 'DELETE',
        }
    );
};