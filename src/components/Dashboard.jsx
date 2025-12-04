import React from 'react';
import MilesByDriverChart from './MilesByDriverChart';
import EarningsChart from './EarningsChart';
import RecentActivitiesTable from './RecentActivitiesTable';
import StatsCard from './StatsCard';
import { milesByDriverData, earningsByWeekData, recentActivitiesData } from '../data/mockData';

const Dashboard = () => {
    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="mb-8 relative">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                            Dashboard Overview
                        </h1>
                    </div>
                    <p className="text-gray-500 dark:text-slate-400 text-sm md:text-base font-medium">
                        Last updated: Just now
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard 
                    title="Total Drivers" 
                    value="24" 
                    change="+12%" 
                    icon="truck"
                    positive={true}
                    colorScheme="blue"
                />
                <StatsCard 
                    title="Total Earnings" 
                    value="$45,231" 
                    change="+8%" 
                    icon="dollar"
                    positive={true}
                    colorScheme="green"
                />
                <StatsCard 
                    title="Active Routes" 
                    value="18" 
                    change="-2%" 
                    icon="location"
                    positive={false}
                    colorScheme="orange"
                />
                <StatsCard 
                    title="Avg. Efficiency" 
                    value="94%" 
                    change="+4%" 
                    icon="chart"
                    positive={true}
                    colorScheme="purple"
                />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-200">
                    <MilesByDriverChart data={milesByDriverData} />
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-200">
                    <EarningsChart data={earningsByWeekData} />
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-200">
                <RecentActivitiesTable data={recentActivitiesData} />
            </div>
        </div>
    );
};

export default Dashboard;
