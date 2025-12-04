import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const Permissions = () => {
    const [selectedRole, setSelectedRole] = useState('Admin');
    const [selectedCategory, setSelectedCategory] = useState('Users');

    const categories = ['Users', 'Drivers', 'Vehicles', 'Routes', 'Schedules', 'Payroll', 'Admin'];
    const actions = ['View', 'Create', 'Edit', 'Delete', 'Export'];

    // Initial permissions state - View and Create checked for Users, Drivers, Routes, Schedules, Payroll
    const [permissions, setPermissions] = useState({
        Users: { View: true, Create: true, Edit: false, Delete: false, Export: false },
        Drivers: { View: true, Create: true, Edit: false, Delete: false, Export: false },
        Vehicles: { View: false, Create: false, Edit: false, Delete: false, Export: false },
        Routes: { View: true, Create: true, Edit: false, Delete: false, Export: false },
        Schedules: { View: true, Create: true, Edit: false, Delete: false, Export: false },
        Payroll: { View: true, Create: true, Edit: false, Delete: false, Export: false },
        Admin: { View: false, Create: false, Edit: false, Delete: false, Export: false },
    });

    const handlePermissionChange = (category, action) => {
        setPermissions(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [action]: !prev[category][action]
            }
        }));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-white">Permissions</h1>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full sm:w-auto">
                    <div className="flex items-center gap-2">
                        <label className="text-sm font-medium text-slate-300 whitespace-nowrap">Role:</label>
                        <div className="relative">
                            <select
                                value={selectedRole}
                                onChange={(e) => setSelectedRole(e.target.value)}
                                className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none pr-8 min-w-[150px]"
                            >
                                <option>Admin</option>
                                <option>Manager</option>
                                <option>User</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                    </div>
                    <div className="relative flex-1 sm:flex-initial sm:min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-slate-800 border border-slate-700 text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-500"
                        />
                    </div>
                    <button className="btn-primary whitespace-nowrap">
                        Save
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-md overflow-hidden">
                <div className="flex">
                    {/* Left Sidebar - Categories */}
                    <div className="w-48 border-r border-slate-700 bg-slate-900/50">
                        <div className="p-4 space-y-1">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`w-full text-left px-4 py-2 rounded transition-colors ${selectedCategory === category
                                        ? 'bg-primary text-white font-bold'
                                        : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Section - Permissions Matrix */}
                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead className="bg-slate-900/50 text-slate-200 border-b border-slate-700">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-left"></th>
                                    {actions.map((action) => (
                                        <th key={action} className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">
                                            {action}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {categories.map((category) => (
                                    <tr key={category} className="hover:bg-slate-700/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-slate-200">
                                            {category}
                                        </td>
                                        {actions.map((action) => (
                                            <td key={action} className="px-6 py-4 text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={permissions[category][action]}
                                                    onChange={() => handlePermissionChange(category, action)}
                                                    className="w-4 h-4 bg-slate-700 border-slate-600 rounded focus:ring-primary focus:ring-2 checked:bg-primary checked:border-primary checked:text-white accent-primary"
                                                />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Permissions;

