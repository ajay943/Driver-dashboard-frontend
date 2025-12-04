import React from 'react';
import { Search, User, Lock, FileText, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const navigate = useNavigate();

    const adminCards = [
        { id: 1, icon: User, title: 'User Management', path: '/admin/user-management' },
        { id: 2, icon: Lock, title: 'Permissions', path: '/admin/permissions' },
        { id: 3, icon: FileText, title: 'Activity Logs', path: '/admin/activity-logs' },
        { id: 4, icon: Settings, title: 'System Settings', path: '/admin/system-settings' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin</h1>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial sm:min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-gray-400 dark:placeholder:text-slate-500"
                        />
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="text-white" size={20} />
                    </div>
                </div>
            </div>

            {/* Admin Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {adminCards.map((card) => {
                    const IconComponent = card.icon;
                    return (
                        <div
                            key={card.id}
                            onClick={() => card.path && navigate(card.path)}
                            className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm p-8 flex flex-col items-center justify-center hover:shadow-md hover:border-primary hover:ring-1 hover:ring-primary transition-all cursor-pointer group"
                        >
                            <div className="mb-4">
                                <IconComponent className="text-primary group-hover:scale-110 transition-transform duration-300" size={48} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center">
                                {card.title}
                            </h3>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Admin;

