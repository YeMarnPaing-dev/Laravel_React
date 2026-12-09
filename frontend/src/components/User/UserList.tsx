import type { User } from '../../types/User/User';

interface UserListProps {users : User[]; onEdit : (user: User) => void; onDelete : (id: number) => void;}

const UserList = ({users,onEdit,onDelete,} : UserListProps) => {
return (
    <div className="table-card">
            <h2>User List</h2>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan={4}>
                                    No users found.
                                </td>
                            </tr>
                        ) : (
                            users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>
                                        {user.email || '-'}
                                    </td>
                                    <td>
                                        <div className="actions">
                                            <button className="edit-btn" onClick={() => onEdit(user)}>
                                                Edit
                                            </button>
                                            <button className="delete-btn" onClick={() => onDelete(user.id)}>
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

export default UserList;