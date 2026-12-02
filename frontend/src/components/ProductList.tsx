import type { Product } from '../types/Product';

interface ProductListProps {products: Product[];onEdit: (product: Product) => void;
    onDelete: (id: number) => void;
}

const ProductList = ({products,onEdit,onDelete,}: ProductListProps) => {
    return (
        <div className="table-card">
            <h2>Product List</h2>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    No products found.
                                </td>
                            </tr>
                        ) : (
                            products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>
                                        {product.description || '-'}
                                    </td>
                                    <td>
                                        ${Number(product.price).toFixed(2)}
                                    </td>
                                    <td>{product.quantity}</td>
                                    <td>
                                        <div className="actions">
                                            <button className="edit-btn" onClick={() => onEdit(product)}>
                                                Edit
                                            </button>
                                            <button className="delete-btn" onClick={() => onDelete(product.id)}>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductList;