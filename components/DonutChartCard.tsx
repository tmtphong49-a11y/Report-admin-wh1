import React from 'react';
import { Kpi } from '../types';
import { ICON_MAP } from '../constants';
import { useTranslation } from '../context/LanguageProvider';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const DonutChartCard: React.FC<Kpi> = ({ kpiNo, title, value, subValue, target, icon, color }) => {
    const { t } = useTranslation();
    const IconComponent = ICON_MAP[icon];
    
    // Parse numeric value for the chart center text
    const rawValue = parseFloat(value.replace(/[^0-9.-]/g, '')) || 0;
    
    // Calculate percentage for the visual donut arc
    let percentage = 0;
    if (value.includes('%')) {
        // If the value string already contains %, use it as the percentage
        percentage = rawValue;
    } else if (target) {
        // If no %, calculate percentage relative to the target
        const rawTarget = parseFloat(target.replace(/[^0-9.-]/g, '')) || 0;
        if (rawTarget > 0) {
            percentage = (rawValue / rawTarget) * 100;
        } else {
            percentage = rawValue > 0 ? 100 : 0;
        }
    } else {
        // Fallback to raw value if no target provided
        percentage = Math.min(rawValue, 100);
    }
    
    // Data for the Donut Chart
    const chartData = [
        { name: 'Achieved', value: Math.min(percentage, 100) },
        { name: 'Remaining', value: Math.max(0, 100 - percentage) }
    ];

    // Map brand text color classes to hex codes for Recharts
    const getColorHex = (colorClass: string) => {
        if (colorClass.includes('brand-primary')) return '#6366F1';
        if (colorClass.includes('brand-success')) return '#10B981';
        if (colorClass.includes('brand-danger')) return '#EF4444';
        if (colorClass.includes('brand-secondary')) return '#EC4899';
        if (colorClass.includes('brand-warning')) return '#F59E0B';
        return '#6366F1';
    };

    const mainColor = getColorHex(color);
    const emptyColor = 'rgba(148, 163, 184, 0.1)'; 

    return (
        <div className="flex flex-col h-full min-h-[420px] p-6 bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border shadow-md hover:shadow-xl transition-all duration-300 relative group overflow-hidden">
            {/* Header Section */}
            <div className="flex items-start justify-between mb-2">
                {kpiNo && (
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-primary text-white text-sm font-black shadow-sm z-10">
                        {kpiNo}
                    </div>
                )}
                <div className={`${color} opacity-80 group-hover:opacity-100 transition-opacity z-10`}>
                    {IconComponent && <IconComponent className="h-6 w-6" />}
                </div>
            </div>
            
            {/* Title Section */}
            <div className="mb-4 text-center z-10">
                <h3 className="text-[14px] font-black text-light-text-primary dark:text-dark-text-primary leading-snug mb-1 line-clamp-2 min-h-[40px]">
                    {title}
                </h3>
                {subValue && (
                    <p className="text-[10px] text-light-text-secondary dark:text-dark-text-secondary font-semibold italic leading-tight opacity-70">
                        {subValue}
                    </p>
                )}
            </div>

            {/* Chart Section */}
            <div className="flex-1 relative flex items-center justify-center">
                <div className="w-full h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={65}
                                outerRadius={80}
                                startAngle={90}
                                endAngle={-270}
                                paddingAngle={0}
                                dataKey="value"
                                stroke="none"
                                cornerRadius={10}
                            >
                                <Cell fill={mainColor} />
                                <Cell fill={emptyColor} />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
                    <span className="text-3xl font-black text-light-text-primary dark:text-dark-text-primary tracking-tighter">
                        {value}
                    </span>
                    <span className="text-[10px] font-bold text-light-text-secondary dark:text-dark-text-secondary uppercase tracking-widest opacity-60">
                        {value.includes('%') ? 'Progress' : 'Score'}
                    </span>
                </div>
            </div>
            
            {/* Footer Stats */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
                {target && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-light-bg dark:bg-dark-bg rounded-full border border-light-border dark:border-dark-border">
                        <span className="text-[11px] font-bold text-light-text-secondary dark:text-dark-text-secondary">
                            {t('target')}:
                        </span>
                        <span className="text-[11px] font-black text-light-text-primary dark:text-dark-text-primary">
                            {target}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DonutChartCard;