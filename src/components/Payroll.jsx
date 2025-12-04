import React, { useState, useEffect } from 'react';
import { Search, FileText, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { payrollData, payrollSummary } from '../data/payrollData';

const Payroll = ({ data: propData, summary: propSummary }) => {
    const navigate = useNavigate();
    const [payrollList, setPayrollList] = useState([]);
    const [summary, setSummary] = useState(propSummary || payrollSummary);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [drivers, setDrivers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    // Fetch drivers to map driver_id to driver name
    useEffect(() => {
        const fetchDrivers = async () => {
            try {
                const response = await fetch('http://localhost:5000/driveslist');
                if (response.ok) {
                    const data = await response.json();
                    const driversList = Array.isArray(data) ? data : data.data || data.drivers || [];
                    setDrivers(driversList);
                }
            } catch (error) {
                console.error('Error fetching drivers for payroll:', error);
            }
        };
        fetchDrivers();
    }, []);

    // Fetch payroll data from API
    useEffect(() => {
        const fetchPayroll = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch('http://localhost:5000/payrolllist');

                if (!response.ok) {
                    throw new Error(`Failed to fetch payroll: ${response.statusText}`);
                }

                const result = await response.json();

                if (result.success && result.data) {
                    // Map API response to component format
                    const mappedPayroll = result.data.map((item, index) => {
                        // Find driver name by driver_id
                        const driver = drivers.find(d => d.id === item.driver_id || d._id === item.driver_id);
                        const driverName = driver?.name || driver?.driverName || driver?.fullName || `Driver ${item.driver_id.substring(0, 8)}`;

                        return {
                            id: item.payroll_id || index + 1,
                            payrollId: item.payroll_id,
                            driver: driverName,
                            driverId: item.driver_id,
                            totalMiles: item.total_miles || 0,
                            payRate: parseFloat(item.pay_rate) || 0,
                            bonus: parseFloat(item.bonus) || 0,
                            deductions: parseFloat(item.deductions) || 0,
                            totalPay: parseFloat(item.total_pay) || 0,
                            status: item.status || 'Pending',
                            payMonth: item.pay_month || '',
                            payYear: item.pay_year || new Date().getFullYear(),
                            createdAt: item.created_at,
                        };
                    });

                    setPayrollList(mappedPayroll);

                    // Calculate summary from API data
                    const totalPaid = result.data
                        .filter(item => item.status === 'Paid')
                        .reduce((sum, item) => sum + parseFloat(item.total_pay || 0), 0);

                    const pendingPayments = result.data
                        .filter(item => item.status === 'Pending' || item.status === 'Processing')
                        .reduce((sum, item) => sum + parseFloat(item.total_pay || 0), 0);

                    setSummary({
                        totalPaid: totalPaid,
                        pendingPayments: pendingPayments,
                    });
                } else {
                    // Fallback to prop data if API fails
                    setPayrollList(propData || payrollData);
                }
            } catch (error) {
                console.error('Error fetching payroll:', error);
                setError(error.message);
                // Fallback to prop data
                setPayrollList(propData || payrollData);
            } finally {
                setLoading(false);
            }
        };

        fetchPayroll();
    }, [drivers.length]); // Re-fetch when drivers are loaded

    // Filter payroll based on search term
    const filteredPayroll = payrollList.filter(item =>
        item.driver.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.payMonth.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Use API data if available, otherwise fallback to prop data
    const displayData = payrollList.length > 0 ? filteredPayroll : (propData || payrollData);
    const displaySummary = summary || propSummary || payrollSummary;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payroll</h1>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial sm:min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by driver, month, or status"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-gray-400 dark:placeholder:text-slate-500"
                        />
                    </div>
                    <button
                        onClick={() => navigate('/payroll/generate')}
                        className="btn-primary whitespace-nowrap"
                    >
                        Generate Payroll
                    </button>
                </div>
            </div>

            {/* Payroll Summary Section */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm p-6 transition-colors duration-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">Payroll Summary</h2>
                    <button className="px-4 py-2.5 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2">
                        <FileText size={16} />
                        Export: PDF
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Total Paid Card */}
                    <div className="bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 p-4 transition-colors duration-200">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            {formatCurrency(displaySummary.totalPaid)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-slate-400">Total Paid</div>
                    </div>

                    {/* Pending Payments Card */}
                    <div className="bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 p-4 transition-colors duration-200">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            {formatCurrency(displaySummary.pendingPayments)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-slate-400">Pending Payments</div>
                    </div>

                    {/* Placeholder Card */}
                    <div className="bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 p-4 transition-colors duration-200">
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/2"></div>
                            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payroll Details Table */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-md overflow-hidden transition-colors duration-200">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="animate-spin text-primary" size={32} />
                        <span className="ml-3 text-gray-500 dark:text-slate-400">Loading payroll data...</span>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6">
                        <div className="text-red-500 dark:text-rose-400 mb-2">Error loading payroll</div>
                        <div className="text-gray-500 dark:text-slate-400 text-sm text-center">{error}</div>
                        {propData && propData.length > 0 && (
                            <div className="text-gray-400 dark:text-slate-500 text-xs mt-2">Showing fallback data</div>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-700 dark:text-slate-200 border-b border-gray-200 dark:border-slate-700">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Driver</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Period</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Total Miles</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Pay Rate</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Bonus</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Deductions</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Total Pay</th>
                                    <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                                {displayData.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="px-6 py-8 text-center text-gray-500 dark:text-slate-500">
                                            No payroll records found
                                        </td>
                                    </tr>
                                ) : (
                                    displayData.map((item) => (
                                        <tr key={item.id || item.payrollId} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="px-6 py-4 text-sm text-gray-900 dark:text-slate-200 font-medium">
                                                {item.driver}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                                {item.payMonth} {item.payYear}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                                {item.totalMiles.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                                ${item.payRate}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                                {formatMoney(item.bonus)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                                {item.deductions > 0 ? `-${formatMoney(item.deductions)}` : formatMoney(item.deductions)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-semibold">
                                                {formatMoney(item.totalPay)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${item.status === 'Paid'
                                                    ? 'bg-green-100 text-green-800 dark:bg-emerald-500/20 dark:text-emerald-400'
                                                    : item.status === 'Processing'
                                                        ? 'bg-yellow-100 text-yellow-800 dark:bg-amber-500/20 dark:text-amber-400'
                                                        : 'bg-gray-100 text-gray-800 dark:bg-slate-500/20 dark:text-slate-400'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payroll;

