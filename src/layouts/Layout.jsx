import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, Truck, Map, Calendar, CreditCard, Activity, Settings, Bell, User, Menu, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();
    const [isDarkMode, setIsDarkMode] = useState(true);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Drivers', icon: Users, path: '/drivers' },
        { name: 'Trucks', icon: Truck, path: '/trucks' },
        { name: 'Routes', icon: Map, path: '/routes' },
        { name: 'Schedule', icon: Calendar, path: '/schedule' },
        { name: 'Payroll', icon: CreditCard, path: '/payroll' },
        { name: 'Admin', icon: Settings, path: '/admin' },
    ];

    // Get the current page title based on the route
    const getPageTitle = () => {
        const currentItem = menuItems.find(item => {
            if (item.path === '/') {
                return location.pathname === '/';
            }
            return location.pathname.startsWith(item.path);
        });
        return currentItem ? currentItem.name : 'Dashboard';
    };

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-200">
            {/* Sidebar */}
            <aside className="w-64 hidden md:flex flex-col border-r bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 transition-colors duration-200">
                <div className="p-6 flex items-center gap-2">
                    <div className="bg-violet-600 text-white px-3 py-1 rounded font-bold text-sm">LOGO</div>
                </div>
                <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
                                ? 'bg-violet-100 text-violet-700 dark:bg-slate-700 dark:text-violet-400'
                                : 'text-slate-500 hover:bg-gray-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 transition-colors duration-200">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden text-slate-500">
                            <Menu size={24} />
                        </button>
                        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{getPageTitle()}</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2 rounded-full transition-colors text-slate-500 hover:bg-gray-100 dark:text-yellow-400 dark:hover:bg-slate-800"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className="p-2 rounded-full transition-colors relative text-slate-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <button className="p-1 rounded-full transition-colors text-slate-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800">
                            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white">
                                <User size={20} />
                            </div>
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
