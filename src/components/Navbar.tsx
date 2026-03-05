import { Link, useLocation } from 'react-router-dom';
import { Activity, Map, LayoutDashboard, Home } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Navbar() {
    const location = useLocation();

    const links = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Commuter Map', path: '/map', icon: Map },
        { name: 'Station Admin', path: '/admin', icon: LayoutDashboard },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-brand-bg/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <Activity className="w-8 h-8 text-brand-safe" />
                        <span className="text-xl font-bold bg-gradient-to-r from-brand-safe to-purple-400 bg-clip-text text-transparent">
                            CrowdFlow
                        </span>
                    </Link>
                    <div className="flex space-x-1 sm:space-x-4">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={twMerge(
                                        clsx(
                                            'flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                            isActive
                                                ? 'bg-white/10 text-white'
                                                : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                        )
                                    )}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span className="hidden sm:inline">{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </nav>
    );
}
