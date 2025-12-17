import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Dropdown from '@/Components/Dropdown';

// Icons
const DashboardIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

const ProfileIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const LogoutIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const UsersIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const RolesIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const ManagementIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const ChevronDownIcon = ({ isOpen }) => (
    <svg className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
);

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const permissions = auth.permissions || {};
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [managementOpen, setManagementOpen] = useState(true);

    const isActive = (routeName) => {
        return route().current(routeName);
    };

    const isManagementActive = () => {
        return route().current('users.index') || route().current('roles.index');
    };

    const hasManagementAccess = permissions.view_users || permissions.view_roles;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            
            {/* Sidebar */}
            <aside className={`
                fixed top-0 left-0 z-50 h-screen w-[280px] bg-white shadow-xl
                transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0
            `}>
                {/* Logo */}
                <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100">
                    <Link href={route('dashboard')} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-gray-800">iPo</span>
                    </Link>
                    
                    <button 
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <CloseIcon />
                    </button>
                </div>
                
                {/* Navigation */}
                <nav className="px-4 py-6">
                    <div className="space-y-1">
                        {/* Dashboard */}
                        <Link
                            href={route('dashboard')}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm
                                transition-all duration-200
                                ${isActive('dashboard') 
                                    ? 'bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-lg shadow-brand-500/30' 
                                    : 'text-gray-600 hover:bg-gray-100'
                                }
                            `}
                        >
                            <DashboardIcon />
                            Dashboard
                        </Link>

                        {/* Management Users Dropdown */}
                        {hasManagementAccess && (
                            <div>
                                <button
                                    onClick={() => setManagementOpen(!managementOpen)}
                                    className={`
                                        w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm
                                        transition-all duration-200
                                        ${isManagementActive() && !managementOpen
                                            ? 'bg-brand-50 text-brand-600' 
                                            : 'text-gray-600 hover:bg-gray-100'
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-3">
                                        <ManagementIcon />
                                        Management Users
                                    </div>
                                    <ChevronDownIcon isOpen={managementOpen} />
                                </button>
                                
                                <div className={`overflow-hidden transition-all duration-200 ${managementOpen ? 'max-h-40' : 'max-h-0'}`}>
                                    <div className="mt-1 ml-4 pl-4 border-l-2 border-gray-100 space-y-1">
                                        {permissions.view_users && (
                                            <Link
                                                href={route('users.index')}
                                                className={`
                                                    flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm
                                                    transition-all duration-200
                                                    ${isActive('users.index') 
                                                        ? 'bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-lg shadow-brand-500/30' 
                                                        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                                                    }
                                                `}
                                            >
                                                <UsersIcon />
                                                Users
                                            </Link>
                                        )}
                                        {permissions.view_roles && (
                                            <Link
                                                href={route('roles.index')}
                                                className={`
                                                    flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm
                                                    transition-all duration-200
                                                    ${isActive('roles.index') 
                                                        ? 'bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-lg shadow-brand-500/30' 
                                                        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                                                    }
                                                `}
                                            >
                                                <RolesIcon />
                                                Roles
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Profile */}
                        <Link
                            href={route('profile.edit')}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm
                                transition-all duration-200
                                ${isActive('profile.edit') 
                                    ? 'bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-lg shadow-brand-500/30' 
                                    : 'text-gray-600 hover:bg-gray-100'
                                }
                            `}
                        >
                            <ProfileIcon />
                            Profile
                        </Link>
                    </div>
                </nav>
                
                {/* User Info (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 px-4 py-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                            <p className="text-xs text-gray-500 truncate">@{user.username}</p>
                        </div>
                    </div>
                </div>
            </aside>
            
            {/* Main Content */}
            <div className="lg:ml-[280px] min-h-screen flex flex-col">
                {/* Topbar */}
                <header className="sticky top-0 z-30 h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100">
                    <div className="flex items-center justify-between h-full px-6">
                        <button 
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <MenuIcon />
                        </button>
                        
                        <div className="hidden lg:block">
                            {header && (
                                <h1 className="text-2xl font-bold text-gray-800">{header}</h1>
                            )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-colors">
                                        <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-500 rounded-full flex items-center justify-center text-white font-semibold shadow-lg shadow-brand-500/20">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="hidden md:block text-left">
                                            <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                                            <p className="text-xs text-gray-500">@{user.username}</p>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </Dropdown.Trigger>
                                
                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>
                                        <span className="flex items-center gap-2">
                                            <ProfileIcon />
                                            Profile
                                        </span>
                                    </Dropdown.Link>
                                    <Dropdown.Link href={route('logout')} method="post" as="button">
                                        <span className="flex items-center gap-2 text-red-600">
                                            <LogoutIcon />
                                            Log Out
                                        </span>
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>
                
                {header && (
                    <div className="lg:hidden px-6 py-4 bg-white border-b border-gray-100">
                        <h1 className="text-xl font-bold text-gray-800">{header}</h1>
                    </div>
                )}
                
                <main className="flex-1 p-6">
                    <div className="animate-fade-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
