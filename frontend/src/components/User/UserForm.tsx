
import { useEffect, useState } from 'react';

import type { User, UserInput } from '../../types/User/User';

interface UserFormProps {
    user: User | null;
    onSubmit: (data: UserInput) => Promise<void>;
    onCancel: () => void;
    submitting: boolean;
}

const UserForm = ({
    user,
    onSubmit,
    onCancel,
    submitting,
}: UserFormProps) => {

    const [form, setForm] = useState<UserInput>({
        name: '',
        email: '',
        password: '',
    });

    useEffect(() => {
        if (user) {
            setForm({
                name: user.name,
                email: user.email,
                password: '',
            });
        } else {
            setForm({
                name: '',
                email: '',
                password: '',
            });
        }
    }, [user]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        await onSubmit({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password.trim(),
        });
    };

    return (
        <div className="form-card">

            <h2>
                {user ? 'Edit User' : 'Add User'}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required={!user}
                    />
                </div>

                <div className="form-actions">

                    <button
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Saving...'
                            : user
                                ? 'Update User'
                                : 'Create User'}
                    </button>

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                        disabled={submitting}
                    >
                        Cancel
                    </button>

                </div>

            </form>
        </div>
    );
};

export default UserForm;
