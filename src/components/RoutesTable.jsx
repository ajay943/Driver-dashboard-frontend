import React, { useEffect, useState } from 'react';
import { Search, Pencil, Trash2, ChevronDown, Paperclip } from 'lucide-react';

const RoutesTable = () => {
    const [routes, setRoutes] = useState([]);

    const reverseGeocode = async (lat, lng) => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
                {
                    headers: {
                        "Accept": "application/json",
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to reverse geocode");
            }

            const data = await response.json();

            const address = data.address || {};
            return (
                address.city ||
                address.town ||
                address.village ||
                address.state ||
                data.display_name ||
                `${lat}, ${lng}`
            );
        } catch (error) {
            console.error("Reverse geocode error:", error);
            return `${lat}, ${lng}`;
        }
    };

    const fetchRoutes = async () => {
        try {
            const response = await fetch("http://localhost:5000/routeslist");
            const data = await response.json();

            const initialMapped = data.map((item) => ({
                id: item.id,
                originCoords: `${item.start_latitude}, ${item.start_longitude}`,
                originAddress: `${item.start_latitude}, ${item.start_longitude}`,
                destinationCoords: `${item.end_latitude}, ${item.end_longitude}`,
                destinationAddress: `${item.end_latitude}, ${item.end_longitude}`,
                driverEmployeeId: item.driver_employeeid,
                file: item.upload_file,
            }));

            setRoutes(initialMapped);

            data.forEach(async (item) => {
                const originAddress = await reverseGeocode(
                    item.start_latitude,
                    item.start_longitude
                );
                const destinationAddress = await reverseGeocode(
                    item.end_latitude,
                    item.end_longitude
                );

                setRoutes((prev) =>
                    prev.map((route) =>
                        route.id === item.id
                            ? { ...route, originAddress, destinationAddress }
                            : route
                    )
                );
            });
        } catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        fetchRoutes();
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Routes</h1>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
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
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400 pointer-events-none" size={18} />
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-md overflow-hidden transition-colors duration-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-700 dark:text-slate-200 border-b border-gray-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-xs font-bold uppercase">Route #</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase">Origin</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase">Destination</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase">Driver Employee ID</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                            {routes.map((route) => (
                                <tr key={route.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <td className="px-6 py-4 text-gray-600 dark:text-slate-300">{route.id}</td>
                                    <td className="px-6 py-4">
                                        <a
                                            href={`https://www.google.com/maps?q=${route.originCoords}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-blue-600 dark:hover:text-blue-400 underline"
                                        >
                                            {route.originAddress}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4">
                                        <a
                                            href={`https://www.google.com/maps?q=${route.destinationCoords}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-blue-600 dark:hover:text-blue-400 underline"
                                        >
                                            {route.destinationAddress}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-slate-300">{route.driverEmployeeId}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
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

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm p-4 transition-colors duration-200">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-200 mb-3">Attachment</h3>
                <button className="flex items-center gap-2 btn-primary rounded-lg">
                    <Paperclip size={18} />
                    <span>Upload document...</span>
                </button>
            </div>
        </div>
    );
};

export default RoutesTable;
