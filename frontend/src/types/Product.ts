export interface Product {
    id: number;
    name: string;
    description: string | null;
    price: string | number;
    quantity: number;
    created_at: string;
    updated_at: string;
}

export interface ProductInput {
    name: string;
    description: string;
    price: number;
    quantity: number;
}