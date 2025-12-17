import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { useFlashMessages } from '@/Hooks/useFlashMessages';
import { confirmDelete } from '@/Utils/swal';
import { toast } from 'sonner';

// Modal Component
function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="fixed inset-0 bg-gray-900/50 transition-opacity" onClick={onClose} />
                <div className="relative w-full max-w-lg transform rounded-2xl bg-white p-6 shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                        <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}

// Role Badge Component
function RoleBadge({ role, isSelected, onClick }) {
    return (
        <button
            type="button"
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

export default function UsersIndex({ users, roles, can }) {
    useFlashMessages();
    
    const [editingUser, setEditingUser] = useState(null);
    const [selectedRoles, setSelectedRoles] = useState([]);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        username: '',
        password: '',
        password_confirmation: '',
        roles: [],
    });

    const openCreateModal = () => {
        reset();
        setIsCreateModalOpen(true);
    };

    const closeCreateModal = () => {
        setIsCreateModalOpen(false);
        reset();
    };

    const handleCreate = (e) => {
        e.preventDefault();
        post(route('users.store'), {
            onSuccess: () => {
                closeCreateModal();
                toast.success('User created successfully');
            },
        });
    };

    const toggleCreateRole = (role) => {
        const current = data.roles;
        if (current.includes(role)) {
            setData('roles', current.filter(r => r !== role));
        } else {
            setData('roles', [...current, role]);
        }
    };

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
                toast.success('User roles updated successfully');
            },
        });
    };

    const handleDelete = async (user) => {
        const confirmed = await confirmDelete(user.name);
        if (confirmed) {
            router.delete(route('users.destroy', user.id), {
                onSuccess: () => toast.success('User deleted successfully'),
            });
        }
    };

    return (
        <AuthenticatedLayout header="User Management">
            <Head title="Users" />

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Users</h1>
                    <p className="text-gray-500">Manage users and their roles</p>
                </div>
                {can.create && (
                    <button onClick={openCreateModal} className="btn-brand">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        New User
                    </button>
                )}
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
                            {can.delete && (
                                <button
                                    onClick={() => handleDelete(user)}
                                    className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            )}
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
                            {can.edit && (
                                editingUser?.id === user.id ? (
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
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Create User Modal */}
            <Modal isOpen={isCreateModalOpen} onClose={closeCreateModal} title="Create New User">
                <form onSubmit={handleCreate}>
                    <div className="space-y-4">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="input-horizon"
                                placeholder="Enter full name"
                            />
                            {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
                        </div>

                        {/* Username */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData('username', e.target.value)}
                                className="input-horizon"
                                placeholder="Enter username"
                            />
                            {errors.username && <p className="mt-2 text-sm text-red-500">{errors.username}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="input-horizon"
                                placeholder="Enter password"
                            />
                            {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="input-horizon"
                                placeholder="Confirm password"
                            />
                        </div>

                        {/* Roles */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Assign Roles</label>
                            <div className="flex flex-wrap gap-2">
                                {roles.map((role) => (
                                    <RoleBadge
                                        key={role}
                                        role={role}
                                        isSelected={data.roles.includes(role)}
                                        onClick={() => toggleCreateRole(role)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={closeCreateModal} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={processing} className="btn-brand">
                            {processing ? 'Creating...' : 'Create User'}
                        </button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
