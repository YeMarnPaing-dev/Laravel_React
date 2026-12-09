import { useEffect, useState } from 'react';

import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';

import type {Product,ProductInput} from '../types/Product';
import {getProducts,createProduct,updateProduct,deleteProduct} from '../services/productService';

function ProductPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    // Load products
    const loadProducts = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await getProducts();

            setProducts(data);

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load products'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // Open create form
    const handleAdd = () => {
        setEditingProduct(null);
        setShowForm(true);
        setError('');
    };

    // Open edit form
    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setShowForm(true);
        setError('');
    };

    // Create or update product
    const handleSubmit = async (data: ProductInput) => {
        try {
            setSubmitting(true);
            setError('');
            if (editingProduct) {
                await updateProduct(
                    editingProduct.id,
                    data
                );
            } else {
                await createProduct(data);
            }

            setShowForm(false);
            setEditingProduct(null);
            await loadProducts();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete product
    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this product?'
        );
        if (!confirmed) return;
        try {
            setError('');
            await deleteProduct(id);
            setProducts(prev =>
                prev.filter(product => product.id !== id)
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to delete product'
            );
        }
    };
    return (
        <div className="container">
            <header className="header">
                <div>
                    <h1>Product Management</h1>
                    <p>Manage your products easily.</p>
                </div>
                {!showForm && (
                    <button onClick={handleAdd}>
                        + Add Product
                    </button>
                )}
            </header>
            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}
            {showForm && (
                <ProductForm
                    product={editingProduct}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingProduct(null);
                    }}
                    submitting={submitting}
                />
            )}
            {loading ? (
                <p>Loading products...</p>
            ) : (
                <ProductList
                    products={products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}
export default ProductPage;