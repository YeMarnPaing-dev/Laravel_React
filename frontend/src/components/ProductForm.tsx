import { useEffect, useState } from 'react';

import type {Product,ProductInput} from '../types/Product';

interface ProductFormProps {
    product: Product | null;
    onSubmit: (data: ProductInput) => Promise<void>;
    onCancel: () => void;
    submitting: boolean;
}

const ProductForm = ({product,onSubmit,onCancel,submitting,}: ProductFormProps) => {

    const [form, setForm] = useState({name: '',description: '',price: '',quantity: '',});

    useEffect(() => {
        if (product) {
            setForm({
                name: product.name,
                description: product.description ?? '',
                price: String(product.price),
                quantity: String(product.quantity),
            });
        } else {
            setForm({
                name: '',
                description: '',
                price: '',
                quantity: '',
            });
        }
    }, [product]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({...prev,[name]: value,}));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        await onSubmit({
            name: form.name.trim(),
            description: form.description.trim(),
            price: Number(form.price),
            quantity: Number(form.quantity),
        });
    };

    return (
        <div className="form-card">
            <h2>
                {product ? 'Edit Product' : 'Add Product'}
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        required
                        maxLength={255}
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                    />
                </div>
                <div className="form-group">
                    <label>Price</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="Enter price"
                        min="0"
                        step="0.01"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Quantity</label>
                    <input
                        type="number"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="Enter quantity"
                        min="0"
                        step="1"
                        required
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Saving...': product ? 'Update Product' : 'Create Product'}
                    </button>
                    <button type="button" className="cancel-btn" onClick={onCancel} disabled={submitting}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;