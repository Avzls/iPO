import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

// Role Badge Component
function RoleBadge({ role, isSelected, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                isSelected
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
        >
            {role}
        </button>
    );
}

export default function UsersIndex({ users, roles }) {
    const [editingUser, setEditingUser] = useState(null);
    const [selectedRoles, setSelectedRoles] = useState([]);

    const startEditRoles = (user) => {
        setEditingUser(user);
        setSelectedRoles([...user.roles]);
    };

    const cancelEdit = () => {
        setEditingUser(null);
        setSelectedRoles([]);
    };

    const toggleRole = (role) => {
        if (selectedRoles.includes(role)) {
            setSelectedRoles(selectedRoles.filter(r => r !== role));
        } else {
            setSelectedRoles([...selectedRoles, role]);
        }
    };

    const saveRoles = () => {
        router.put(route('users.updateRole', editingUser.id), {
            roles: selectedRoles,
        }, {
            onSuccess: () => {
                setEditingUser(null);
                setSelectedRoles([]);
            },
        });
    };

    const handleDelete = (user) => {
        if (confirm(`Are you sure you want to delete "${user.name}"?`)) {
            router.delete(route('users.destroy', user.id));
        }
    };

    return (
        <AuthenticatedLayout header="User Management">
            <Head title="Users" />

            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Users</h1>
                <p className="text-gray-500">Manage users and their roles</p>
            </div>

            {/* Users Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user) => (
                    <div key={user.id} className="card-horizon">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-500 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-lg shadow-brand-500/20">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">{user.name}</h3>
                                    <p className="text-sm text-gray-500">@{user.username}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(user)}
                                className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>

                        {user.email && (
                            <p className="text-sm text-gray-500 mb-4">{user.email}</p>
                        )}

                        <div className="mb-4">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Roles</p>
                            {editingUser?.id === user.id ? (
                                <div className="flex flex-wrap gap-2">
                                    {roles.map((role) => (
                                        <RoleBadge
                                            key={role}
                                            role={role}
                                            isSelected={selectedRoles.includes(role)}
                                            onClick={() => toggleRole(role)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {user.roles.length > 0 ? (
                                        user.roles.map((role) => (
                                            <span key={role} className="px-3 py-1 text-xs font-medium bg-brand-50 text-brand-600 rounded-full">
                                                {role}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-sm text-gray-400 italic">No roles assigned</span>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <span className="text-xs text-gray-400">Joined {user.created_at}</span>
                            {editingUser?.id === user.id ? (
                                <div className="flex gap-2">
                                    <button onClick={cancelEdit} className="px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                        Cancel
                                    </button>
                                    <button onClick={saveRoles} className="px-3 py-1 text-sm font-medium bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors">
                                        Save
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => startEditRoles(user)}
                                    className="px-3 py-1 text-sm font-medium text-brand-500 hover:bg-brand-50 rounded-lg transition-colors"
                                >
                                    Edit Roles
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
