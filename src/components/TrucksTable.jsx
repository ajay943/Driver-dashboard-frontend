import React, { useEffect, useState } from 'react';
import { Search, Plus, Pencil, Trash2, ChevronDown } from 'lucide-react';

const TrucksTable = ({ data: initialData = [] }) => {

    const [trucks, setTrucks] = useState(initialData);

    // Keep local state in sync if mock data prop changes
    useEffect(() => {
        setTrucks(initialData);
    }, [initialData]);

    // Fetch vehicle data from backend and map it into table rows
    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const response = await fetch('http://localhost:5000/vehicles');
                if (!response.ok) {
                    console.error('Failed to fetch vehicles:', response.status);
                    return;
                }

                const vehicle = await response.json();

                // Example backend response:
                // {
                //   "id": "d7bc8724-706c-489b-b28c-3b2678940011",
                //   "name": "TATA Truck",
                //   "type": 1,
                //   "status": 1,
                //   "licenseplatenumber": "TN07AB1234",
                //   "countrysubdivision": "IN",
                //   "lastconnected": null,
                //   "driverid": null,
                //   "groupid": "7c418697-4922-4bd1-be63-32c6d1745e04",
                //   "vin": "1HGBH41JXMN109186",
                //   "seatbelttype": 1,
                //   "make": null,
                //   "model": null,
                //   "year": null,
                //   "deviceid": null
                // }

                const mappedTruck = {
                    id: vehicle.id,
                    truckNumber: vehicle.licenseplatenumber || vehicle.id,
                    makeModel:
                        (vehicle.make && vehicle.model
                            ? `${vehicle.make} ${vehicle.model}`
                            : vehicle.name) || 'Unknown',
                    year: vehicle.year || '—',
                    status:
                        vehicle.status === 1
                            ? 'Active'
                            : vehicle.status === 0
                                ? 'Inactive'
                                : 'Maintenance',
                };

                setTrucks([mappedTruck]);
            } catch (error) {
                console.error('Error fetching vehicles:', error);
            }
        };

        fetchVehicles();
    }, []);

    return (
        <div className="space-y-6">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
                <button className="btn-primary flex items-center gap-2 whitespace-nowrap">
                    <Plus size={18} />
                    Add Truck
                </button>
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-gray-400 dark:placeholder:text-slate-500"
                    />
                </div>
                <div className="relative">
                    <select className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none pr-8 whitespace-nowrap">
                        <option>Filter: All</option>
                        <option>Active</option>
                        <option>Maintenance</option>
                        <option>Inactive</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400 pointer-events-none" size={18} />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-md overflow-hidden transition-colors duration-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-700 dark:text-slate-200 border-b border-gray-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Truck #</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Make / Model</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Year</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Status</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                            {trucks.map((truck) => (
                                <tr key={truck.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-slate-200 font-medium text-center">
                                        {truck.truckNumber}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400 text-center">
                                        {truck.makeModel}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400 text-center">
                                        {truck.year}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${truck.status === 'Active'
                                            ? 'bg-green-100 text-green-800 dark:bg-emerald-500/20 dark:text-emerald-400 border border-green-200 dark:border-emerald-500/30'
                                            : truck.status === 'Maintenance'
                                                ? 'bg-yellow-100 text-yellow-800 dark:bg-amber-500/20 dark:text-amber-400 border border-yellow-200 dark:border-amber-500/30'
                                                : 'bg-red-100 text-red-800 dark:bg-rose-500/20 dark:text-rose-400 border border-red-200 dark:border-rose-500/30'
                                            }`}>
                                            {truck.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700 rounded transition-colors hover:text-gray-900 dark:hover:text-white">
                                                <Pencil size={16} />
                                            </button>
                                            <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-rose-400 dark:hover:bg-rose-500/10 rounded transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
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

export default TrucksTable;
