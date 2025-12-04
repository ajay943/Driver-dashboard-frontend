import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GeneratePayroll = ({ data }) => {
    const navigate = useNavigate();
    const [paymentType, setPaymentType] = useState(null);
    const [payPeriod, setPayPeriod] = useState(null);
    const [employeeType, setEmployeeType] = useState(null);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-4">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial sm:min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-gray-400 dark:placeholder:text-slate-500"
                        />
                    </div>
                    <button
                        onClick={() => navigate('/payroll')}
                        className="px-4 py-2 bg-primary text-white rounded hover:bg-blue-600 transition-colors font-bold whitespace-nowrap shadow-sm"
                    >
                        Generate Payroll
                    </button>
                </div>
            </div>

            {/* Filters Section */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm p-6 transition-colors duration-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Payment Type */}
                    <div>
                        <label className="block text-xl font-bold text-gray-900 dark:text-white mb-3 leading-relaxed py-2">Payment Type</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPaymentType(paymentType === 'Miles' ? null : 'Miles')}
                                className={`w-full px-4 py-2 rounded-md font-medium transition-colors ${paymentType === 'Miles'
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                                    }`}
                            >
                                Miles
                            </button>
                        </div>
                    </div>

                    {/* Pay Period */}
                    <div>
                        <label className="block text-xl font-bold text-gray-900 dark:text-white mb-3 leading-relaxed py-2">Pay Period</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPayPeriod(payPeriod === 'Standard Rate' ? null : 'Standard Rate')}
                                className={`w-full px-4 py-2 rounded-md font-medium transition-colors ${payPeriod === 'Standard Rate'
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                                    }`}
                            >
                                Standard Rate
                            </button>
                        </div>
                    </div>

                    {/* Employees */}
                    <div>
                        <label className="block text-xl font-bold text-gray-900 dark:text-white mb-3 leading-relaxed py-2">Employees</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setEmployeeType(employeeType === 'Hourly' ? null : 'Hourly')}
                                className={`w-full px-4 py-2 rounded-md font-medium transition-colors ${employeeType === 'Hourly'
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                                    }`}
                            >
                                Hourly
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payroll Details Table */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 shadow-md overflow-hidden transition-colors duration-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-700 dark:text-slate-200 border-b border-gray-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Driver</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Total Miles</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Pay Rate</th>
                                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider">Bonus</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                            {data.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-slate-200 font-medium">
                                        {item.driver}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                        {item.totalMiles.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                        {formatCurrency(item.payRate)}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                                        {formatCurrency(item.bonus)}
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

export default GeneratePayroll;

