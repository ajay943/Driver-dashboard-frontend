import React from 'react';
import { Search, User, Plus } from 'lucide-react';

const UserManagement = () => {
    // Dummy data
    const users = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Admin' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Dispatcher' },
        { id: 3, name: 'Mike Johnson', email: 'mike.johnson@example.com', role: 'Driver' },
        { id: 4, name: 'Sarah Williams', email: 'sarah.williams@example.com', role: 'Manager' },
        { id: 5, name: 'David Brown', email: 'david.brown@example.com', role: 'Driver' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-white">User Management</h1>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial sm:min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-slate-800 border border-slate-700 text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-500"
                        />
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="text-white" size={20} />
                    </div>
                </div>
            </div>

            {/* User Management Table Card */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-md overflow-hidden">
                {/* Add Button */}
                <div className="flex justify-end p-4 border-b border-slate-700">
                    <button className="w-10 h-10 bg-primary text-white rounded flex items-center justify-center hover:bg-blue-600 transition-colors shadow-sm">
                        <Plus size={20} />
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-900/50 text-slate-200 border-b border-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-left">Name</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Email</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-right">Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-slate-200 font-medium">
                                        {user.name}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-400 text-center">
                                        {user.email}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-400 text-right">
                                        {user.role}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;

