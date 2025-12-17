import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen flex">
            {/* Left Side - Gradient Background */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600">
                {/* Decorative Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center items-center w-full px-12 text-white">
                    <div className="text-center animate-fade-in">
                        <h1 className="text-5xl font-bold mb-4">
                            Welcome to iPo
                        </h1>
                        <p className="text-xl text-white/80 max-w-md">
                            Your modern business management platform with powerful features and beautiful design.
                        </p>
                    </div>
                    
                    {/* Abstract Shapes */}
                    <div className="mt-12 flex gap-4">
                        <div className="w-3 h-3 bg-white/40 rounded-full"></div>
                        <div className="w-3 h-3 bg-white/60 rounded-full"></div>
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                </div>
            </div>
            
            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
                <div className="w-full max-w-md animate-slide-up">
                    {/* Logo */}
                    <Link href="/" className="flex items-center justify-center mb-10">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-2xl font-bold text-gray-800">iPo</span>
                        </div>
                    </Link>
                    
                    {/* Form Card */}
                    <div className="bg-white rounded-3xl shadow-horizon p-8">
                        {children}
                    </div>
                    
                    {/* Footer */}
                    <p className="mt-8 text-center text-sm text-gray-500">
                        © 2024 iPo. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
