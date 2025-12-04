import React from 'react';

const RecentActivitiesTable = ({ data }) => {
    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    return (
        <div className="w-full">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Recent Activities</h3>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-gray-300 dark:border-slate-700">
                            <th className="pb-4 font-bold text-gray-900 dark:text-white text-sm uppercase">Date</th>
                            <th className="pb-4 font-bold text-gray-900 dark:text-white text-sm uppercase">Driver</th>
                            <th className="pb-4 font-bold text-gray-900 dark:text-white text-sm uppercase">Activity</th>
                            <th className="pb-4 font-bold text-gray-900 dark:text-white text-sm uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300 dark:divide-slate-700">
                        {data.map((activity) => (
                            <tr key={activity.id} className="hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-all duration-200">
                                <td className="py-4 text-gray-600 dark:text-slate-300">{activity.date}</td>
                                <td className="py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-400 dark:bg-slate-600 flex items-center justify-center text-white text-sm font-semibold">
                                            {getInitials(activity.driver)}
                                        </div>
                                        <span className="text-gray-900 dark:text-white font-medium">{activity.driver}</span>
                                    </div>
                                </td>
                                <td className="py-4 text-gray-600 dark:text-slate-300">{activity.activity}</td>
                                <td className="py-4">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-600 text-white">
                                        {activity.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentActivitiesTable;
