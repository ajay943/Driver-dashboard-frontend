import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Phone, Hash, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import AddDriverModal from './AddDriverModal';

const DriversTable = ({ data: propData }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchDrivers = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('http://localhost:5000/driveslist');
            
            if (!response.ok) {
                throw new Error(`Failed to fetch drivers: ${response.statusText}`);
            }
            
            const data = await response.json();
            
            // Handle different response formats
            // If the API returns an array directly, use it
            // If it returns an object with a data property, use that
            const driversList = Array.isArray(data) ? data : (data.data || data.drivers || []);
            
            // Map the API response to match our expected format
            const mappedDrivers = driversList.map((driver, index) => ({
                id: driver.id || driver._id || index + 1,
                name: driver.name || driver.driverName || driver.fullName || 'Unknown',
                driverId: driver.driverId || driver.driver_id || driver.id || `DRV-${String(index + 1).padStart(3, '0')}`,
                phone: driver.phone || driver.phoneNumber || driver.contact || '(555) 000-0000',
                status: driver.status || driver.driverStatus || 'Active'
            }));
            
            setDrivers(mappedDrivers);
        } catch (err) {
            console.error('Error fetching drivers:', err);
            setError(err.message);
            // Fallback to prop data if available
            if (propData && Array.isArray(propData)) {
                setDrivers(propData);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDrivers();
    }, []);

    // Use API data if available, otherwise fallback to prop data
    const data = drivers.length > 0 ? drivers : (propData || []);

    // Filter drivers based on search term
    const filteredData = data.filter(driver => 
        driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.driverId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-4">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search drivers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-gray-400 dark:placeholder:text-slate-500"
                    />
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                        <Filter size={20} />
                        <span>Filter</span>
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn-primary flex items-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                        <Plus size={20} />
                        <span>Add Driver</span>
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-xl overflow-hidden transition-colors duration-200">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="animate-spin text-primary" size={32} />
                        <span className="ml-3 text-slate-300">Loading drivers...</span>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6">
                        <div className="text-rose-400 mb-2">Error loading drivers</div>
                        <div className="text-slate-400 text-sm text-center">{error}</div>
                        {propData && propData.length > 0 && (
                            <div className="text-slate-500 text-xs mt-2">Showing fallback data</div>
                        )}
                    </div>
                ) : filteredData.length === 0 ? (
                    <div className="flex items-center justify-center py-12">
                        <span className="text-slate-400">No drivers found</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-700 dark:text-slate-200 uppercase text-xs font-semibold tracking-wider border-b border-gray-200 dark:border-slate-700">
                                <tr>
                                    <th className="px-6 py-4 text-left">NAME</th>
                                    <th className="px-6 py-4 text-left">DRIVER ID</th>
                                    <th className="px-6 py-4 text-left">PHONE</th>
                                    <th className="px-6 py-4 text-left">STATUS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-slate-700 bg-white dark:bg-transparent">
                                {filteredData.map((driver) => (
                                <tr key={driver.id} className="group hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-all duration-200">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg ${driver.id % 2 === 0 ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-purple-500 to-purple-600'
                                                }`}>
                                                {driver.name.charAt(0)}
                                            </div>
                                            <div className="font-semibold text-gray-900 dark:text-white text-sm">{driver.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
                                            <Hash size={14} className="text-gray-400 dark:text-slate-400" />
                                            {driver.driverId}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
                                            <Phone size={14} className="text-gray-400 dark:text-slate-400" />
                                            {driver.phone}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                                                driver.status === 'Active' || driver.status?.toLowerCase() === 'active'
                                                    ? 'bg-emerald-500/20 text-emerald-400'
                                                    : driver.status === 'Inactive' || driver.status?.toLowerCase() === 'inactive'
                                                        ? 'bg-rose-500/20 text-rose-400'
                                                        : driver.status === 'On Leave' || driver.status?.toLowerCase() === 'on leave'
                                                            ? 'bg-amber-500/20 text-amber-400'
                                                            : 'bg-slate-500/20 text-slate-400'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${
                                                driver.status === 'Active' || driver.status?.toLowerCase() === 'active'
                                                    ? 'bg-emerald-400'
                                                    : driver.status === 'Inactive' || driver.status?.toLowerCase() === 'inactive'
                                                        ? 'bg-rose-400'
                                                        : driver.status === 'On Leave' || driver.status?.toLowerCase() === 'on leave'
                                                            ? 'bg-amber-400'
                                                            : 'bg-slate-400'
                                            }`}></span>
                                            {driver.status}
                                        </span>
                                    </td>
                                </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Footer */}
                {!loading && !error && filteredData.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-200 dark:border-slate-700 flex items-center justify-between text-xs text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800/30 transition-colors duration-200">
                        <span>
                            Showing <span className="text-gray-900 dark:text-slate-200 font-medium">{filteredData.length}</span> of{' '}
                            <span className="text-gray-900 dark:text-slate-200 font-medium">{data.length}</span> drivers
                        </span>
                        <div className="flex gap-2">
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50 text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white">
                                <ChevronLeft size={16} />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <AddDriverModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onDriverAdded={fetchDrivers}
            />
        </div>
    );
};

export default DriversTable;
