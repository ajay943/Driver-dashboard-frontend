import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import Dashboard from './components/Dashboard';
import DriversTable from './components/DriversTable';
import TrucksTable from './components/TrucksTable';
import RoutesTable from './components/RoutesTable';
import Payroll from './components/Payroll';
import GeneratePayroll from './components/GeneratePayroll';
import Admin from './components/Admin';
import UserManagement from './components/UserManagement';
import Permissions from './components/Permissions';
import SchedulesTables from './components/SchedulesTables';
import RouteDetails from './components/RouteDetails';
import { driversData } from './data/mockData';
import { trucksData, routesData } from './data/scheduleData';
import { payrollData, generatePayrollData, payrollSummary } from './data/payrollData';

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Navigate to="/" replace />} />
                <Route path="/drivers" element={<DriversTable data={driversData} />} />
                <Route path="/trucks" element={<TrucksTable data={trucksData} />} />
                <Route path="/routes" element={<RoutesTable data={routesData} />} />
                <Route path="/payroll" element={<Payroll data={payrollData} summary={payrollSummary} />} />
                <Route path="/payroll/generate" element={<GeneratePayroll data={generatePayrollData} />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/user-management" element={<UserManagement />} />
                <Route path="/admin/permissions" element={<Permissions />} />
                <Route path="/schedule" element={<SchedulesTables />} />
                <Route path="/route-details" element={<RouteDetails />} />
                {/* Add other routes as placeholders or redirect to dashboard */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Layout>
    );
}

export default App;
