import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, User, Truck, Calendar as CalendarIcon, Clock } from 'lucide-react';

const RouteDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state;

    if (!data) {
        return (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Route Details</h2>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>
                </div>
                <p className="text-sm text-gray-500 dark:text-slate-400">
                    No route data found. Please open a route from the schedule page using the View button.
                </p>
            </div>
        );
    }

    const { routeName, originAddress, destinationAddress, time, distance, fromDate, toDate, driver, truck } = data;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <MapPin size={20} className="text-primary" />
                        {routeName}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                        {originAddress} → {destinationAddress}
                    </p>
                </div>
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                    <ArrowLeft size={16} />
                    Back to Schedule
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-4">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                        <CalendarIcon size={16} className="text-primary" />
                        Schedule Dates
                    </h3>
                    <table className="w-full text-sm">
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                            <tr>
                                <td className="py-2 text-gray-500 dark:text-slate-400">From Date</td>
                                <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                    {fromDate || '-'}
                                </td>
                            </tr>
                            <tr>
                                <td className="py-2 text-gray-500 dark:text-slate-400">To Date</td>
                                <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                    {toDate || '-'}
                                </td>
                            </tr>
                            <tr>
                                <td className="py-2 text-gray-500 dark:text-slate-400 flex items-center gap-1">
                                    <Clock size={14} />
                                    Time
                                </td>
                                <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                    {time || '-'}
                                </td>
                            </tr>
                            <tr>
                                <td className="py-2 text-gray-500 dark:text-slate-400 flex items-center gap-1">
                                    <MapPin size={14} />
                                    Distance
                                </td>
                                <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                    {distance || '-'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-4 space-y-4">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                            <User size={16} className="text-blue-500" />
                            Driver
                        </h3>
                        <table className="w-full text-sm">
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                                <tr>
                                    <td className="py-2 text-gray-500 dark:text-slate-400">Name</td>
                                    <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                        {driver?.name || '-'}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-2 text-gray-500 dark:text-slate-400">Driver ID</td>
                                    <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                        {driver?.driverId || driver?.id || '-'}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                            <Truck size={16} className="text-emerald-500" />
                            Truck
                        </h3>
                        <table className="w-full text-sm">
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                                <tr>
                                    <td className="py-2 text-gray-500 dark:text-slate-400">Name</td>
                                    <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                        {truck?.name || '-'}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-2 text-gray-500 dark:text-slate-400">Plate / Number</td>
                                    <td className="py-2 text-right text-gray-900 dark:text-slate-100">
                                        {truck?.plate || truck?.truckNumber || '-'}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RouteDetails;


