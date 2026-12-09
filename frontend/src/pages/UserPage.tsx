
import { useEffect, useState } from 'react';

import UserForm from '../components/User/UserForm';
import UserList from '../components/User/UserList';

import type { User, UserInput } from '../types/User/User';

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from '../services/User/UserService';

function UserPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Load all users
    const loadUsers = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await getUsers();
            setUsers(data);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load users'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // Add user
    const handleAdd = () => {
        setEditingUser(null);
        setShowForm(true);
        setError('');
    };

    // Edit user
    const handleEdit = (user: User) => {
        setEditingUser(user);
        setShowForm(true);
        setError('');
    };

    // Create and update user
    const handleSubmit = async (data: UserInput) => {
        try {
            setSubmitting(true);
            setError('');

            if (editingUser) {
                await updateUser(editingUser.id, data);
            } else {
                await createUser(data);
            }

            // IMPORTANT: Reload users after create/update
            await loadUsers();

            // Close form after successful save
            setShowForm(false);
            setEditingUser(null);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to submit user'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete user
    const handleDelete = async (id: number) => {
        try {
            setError('');

            await deleteUser(id);

            setUsers(prev =>
                prev.filter(user => user.id !== id)
            );

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to delete user'
            );
        }
    };

    return (
        <div className="container">

            <header className="header">
                <div>
                    <h1>User Management</h1>
                    <p>Manage your users easily.</p>
                </div>

                {!showForm && (
                    <button onClick={handleAdd}>
                        + Add User
                    </button>
                )}
            </header>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {showForm && (
                <UserForm
                    user={editingUser}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingUser(null);
                        setError('');
                    }}
                    submitting={submitting}
                />
            )}

            {loading ? (
                <p>Loading users...</p>
            ) : (
                <UserList
                    users={users}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

        </div>
    );
}

export default UserPage;
