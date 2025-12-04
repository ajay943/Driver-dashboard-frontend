import React from 'react';
import { Truck, DollarSign, MapPin, TrendingUp } from 'lucide-react';

const StatsCard = ({ title, value, change, icon, positive, colorScheme = 'blue' }) => {
    // Define color schemes for different card types
    const colorSchemes = {
        blue: {
            bg: 'bg-blue-50 dark:bg-blue-950/30',
            border: 'border-blue-200 dark:border-blue-800/50',
            icon: 'text-blue-500 dark:text-blue-400',
            hover: 'hover:border-blue-300 dark:hover:border-blue-700',
        },
        green: {
            bg: 'bg-emerald-50 dark:bg-emerald-950/30',
            border: 'border-emerald-200 dark:border-emerald-800/50',
            icon: 'text-emerald-500 dark:text-emerald-400',
            hover: 'hover:border-emerald-300 dark:hover:border-emerald-700',
        },
        orange: {
            bg: 'bg-orange-50 dark:bg-orange-950/30',
            border: 'border-orange-200 dark:border-orange-800/50',
            icon: 'text-orange-500 dark:text-orange-400',
            hover: 'hover:border-orange-300 dark:hover:border-orange-700',
        },
        purple: {
            bg: 'bg-violet-50 dark:bg-violet-950/30',
            border: 'border-violet-200 dark:border-violet-800/50',
            icon: 'text-violet-500 dark:text-violet-400',
            hover: 'hover:border-violet-300 dark:hover:border-violet-700',
        },
    };

    const colors = colorSchemes[colorScheme] || colorSchemes.blue;

    const getIcon = () => {
        const iconClass = `${colors.icon} stroke-2`;
        switch (icon) {
            case 'truck':
                return <Truck size={24} className={iconClass} strokeWidth={2} />;
            case 'dollar':
                return <DollarSign size={24} className={iconClass} strokeWidth={2} />;
            case 'location':
                return <MapPin size={24} className={iconClass} strokeWidth={2} />;
            case 'chart':
                return <TrendingUp size={24} className={iconClass} strokeWidth={2} />;
            default:
                return null;
        }
    };

    return (
        <div className={`${colors.bg} ${colors.border} ${colors.hover} p-6 rounded-xl shadow-lg border transition-all duration-300 relative`}>
            {/* Change indicator in top right */}
            {change && (
                <div className="absolute top-4 right-4">
                    <span className={`text-sm font-semibold ${positive ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                        {change}
                    </span>
                </div>
            )}
            
            {/* Icon */}
            <div className="mb-4">
                {getIcon()}
            </div>
            
            {/* Title and Value */}
            <div>
                <h3 className="text-gray-600 dark:text-gray-300 font-semibold text-sm mb-2">{title}</h3>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
        </div>
    );
};

export default StatsCard;
