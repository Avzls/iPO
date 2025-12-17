import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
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

// Permission categories for organized display
const permissionCategories = {
    'Users': ['view users', 'create users', 'edit users', 'delete users'],
    'Roles': ['view roles', 'create roles', 'edit roles', 'delete roles'],
    'Permissions': ['view permissions'],
};

export default function RolesIndex({ roles, permissions, can }) {
    useFlashMessages();
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRole, setEditingRole] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        permissions: [],
    });

    const openCreateModal = () => {
        reset();
        setEditingRole(null);
        setIsModalOpen(true);
    };

    const openEditModal = (role) => {
        setData({
            name: role.name,
            permissions: role.permissions || [],
        });
        setEditingRole(role);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingRole(null);
        reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingRole) {
            put(route('roles.update', editingRole.id), {
                onSuccess: () => {
                    closeModal();
                    toast.success('Role updated successfully');
                },
            });
        } else {
            post(route('roles.store'), {
                onSuccess: () => {
                    closeModal();
                    toast.success('Role created successfully');
                },
            });
        }
    };

    const handleDelete = async (role) => {
        const confirmed = await confirmDelete(role.name);
        if (confirmed) {
            router.delete(route('roles.destroy', role.id), {
                onSuccess: () => toast.success('Role deleted successfully'),
            });
        }
    };

    const togglePermission = (permission) => {
        const current = data.permissions;
        if (current.includes(permission)) {
            setData('permissions', current.filter(p => p !== permission));
        } else {
            setData('permissions', [...current, permission]);
        }
    };

    const toggleAllInCategory = (categoryPermissions) => {
        const allSelected = categoryPermissions.every(p => data.permissions.includes(p));
        if (allSelected) {
            setData('permissions', data.permissions.filter(p => !categoryPermissions.includes(p)));
        } else {
            const newPermissions = [...new Set([...data.permissions, ...categoryPermissions])];
            setData('permissions', newPermissions);
        }
    };

    return (
        <AuthenticatedLayout header="Role Management">
            <Head title="Roles" />

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Roles</h1>
                    <p className="text-gray-500">Manage user roles and permissions</p>
                </div>
                {can.create && (
                    <button onClick={openCreateModal} className="btn-brand">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        New Role
                    </button>
                )}
            </div>

            {/* Roles Table */}
            <div className="card-horizon overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Role Name</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Permissions</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Users</th>
                            {(can.edit || can.delete) && (
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {roles.map((role) => (
                            <tr key={role.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-500 rounded-xl flex items-center justify-center">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        </div>
                                        <span className="font-semibold text-gray-800">{role.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {role.permissions.slice(0, 3).map((perm) => (
                                            <span key={perm} className="px-2 py-1 text-xs font-medium bg-brand-50 text-brand-600 rounded-lg">
                                                {perm}
                                            </span>
                                        ))}
                                        {role.permissions.length > 3 && (
                                            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg">
                                                +{role.permissions.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 rounded-full">
                                        {role.users_count} users
                                    </span>
                                </td>
                                {(can.edit || can.delete) && (
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            {can.edit && (
                                                <button 
                                                    onClick={() => openEditModal(role)}
                                                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-brand-500 transition-colors"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                            )}
                                            {can.delete && role.name !== 'Super Admin' && (
                                                <button 
                                                    onClick={() => handleDelete(role)}
                                                    className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingRole ? 'Edit Role' : 'Create Role'}>
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="input-horizon"
                            placeholder="Enter role name"
                            disabled={editingRole?.name === 'Super Admin'}
                        />
                        {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
                        <div className="max-h-72 overflow-y-auto space-y-4">
                            {Object.entries(permissionCategories).map(([category, categoryPermissions]) => {
                                const availablePermissions = categoryPermissions.filter(p => permissions.includes(p));
                                if (availablePermissions.length === 0) return null;
                                
                                const allSelected = availablePermissions.every(p => data.permissions.includes(p));
                                const someSelected = availablePermissions.some(p => data.permissions.includes(p));
                                
                                return (
                                    <div key={category} className="bg-gray-50 rounded-xl p-4">
                                        {/* Category Header */}
                                        <div className="flex items-center justify-between mb-3">
                                            <h4 className="font-semibold text-gray-800">{category}</h4>
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={allSelected}
                                                    ref={(el) => {
                                                        if (el) el.indeterminate = someSelected && !allSelected;
                                                    }}
                                                    onChange={() => toggleAllInCategory(availablePermissions)}
                                                    className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-400"
                                                />
                                                <span className="text-xs text-gray-500">Select All</span>
                                            </label>
                                        </div>
                                        {/* Permissions Grid */}
                                        <div className="grid grid-cols-2 gap-2">
                                            {availablePermissions.map((permission) => {
                                                const permName = permission.replace(` ${category.toLowerCase()}`, '').replace(category.toLowerCase(), '');
                                                return (
                                                    <label 
                                                        key={permission} 
                                                        className="flex items-center gap-2 p-2 rounded-lg bg-white hover:bg-gray-100 cursor-pointer transition-colors"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={data.permissions.includes(permission)}
                                                            onChange={() => togglePermission(permission)}
                                                            className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-400"
                                                        />
                                                        <span className="text-sm text-gray-700 capitalize">{permName.trim()}</span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={processing} className="btn-brand">
                            {processing ? 'Saving...' : (editingRole ? 'Update Role' : 'Create Role')}
                        </button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
