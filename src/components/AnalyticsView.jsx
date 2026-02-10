import React, { useMemo } from 'react';
import { useRoom } from '../context/RoomContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

import { useNavigate } from 'react-router-dom';

export default function AnalyticsView() {
    const navigate = useNavigate();
    const onBack = () => navigate(-1);
    const { transactions, totalExpense, loading } = useRoom();

    const analyticsData = useMemo(() => {
        if (!transactions.length) return null;

        const categoryStats = {};
        const memberSpending = {};

        // Initialize member spending
        const MEMBERS = ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];
        MEMBERS.forEach(m => memberSpending[m] = 0);

        transactions.forEach(tx => {
            if (tx.type === 'EXPENSE') {
                // Category Breakdown
                const cat = tx.category || 'Uncategorized';
                categoryStats[cat] = (categoryStats[cat] || 0) + Number(tx.amount);

                // Member Spending (Paid By) - Who is spending the most?
                if (tx.paidBy) {
                    memberSpending[tx.paidBy] = (memberSpending[tx.paidBy] || 0) + Number(tx.amount);
                }
            }
        });

        return { categoryStats, memberSpending };
    }, [transactions]);

    if (loading) return <div className="text-gray-500 text-center mt-10">Loading Data...</div>;

    // Chart Data Preparation
    const categoryLabels = Object.keys(analyticsData?.categoryStats || {});
    const categoryValues = Object.values(analyticsData?.categoryStats || {});

    const doughnutData = {
        labels: categoryLabels,
        datasets: [
            {
                data: categoryValues,
                backgroundColor: [
                    '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899',
                    '#6B7280', '#14B8A6', '#F97316', '#6366F1'
                ],
                borderWidth: 0,
            },
        ],
    };

    const barData = {
        labels: Object.keys(analyticsData?.memberSpending || {}),
        datasets: [
            {
                label: 'Total Expenses Paid',
                data: Object.values(analyticsData?.memberSpending || {}),
                backgroundColor: '#3B82F6', // Blue-500
                borderRadius: 4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: '#374151', boxWidth: 10, padding: 20 }, // Gray-700
            },
            title: { display: false }
        },
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            title: { display: false }
        },
        scales: {
            x: {
                ticks: { color: '#4B5563', font: { size: 10 } }, // Gray-600 
                grid: { display: false }
            },
            y: {
                ticks: { color: '#4B5563' }, // Gray-600
                grid: { color: '#E5E7EB' } // Gray-200
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-sans">
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm font-medium"
                >
                    &larr; Back
                </button>
                <h2 className="text-lg font-bold text-gray-900">Analytics</h2>
                <div className="w-16"></div> {/* Spacer balance */}
            </nav>

            <div className="max-w-3xl mx-auto p-4 space-y-6">
                {/* Category Breakdown */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-6 text-center">Category Breakdown</h3>
                    {totalExpense > 0 ? (
                        <div className="h-64 flex justify-center">
                            <Doughnut data={doughnutData} options={chartOptions} />
                        </div>
                    ) : (
                        <p className="text-gray-400 text-center py-10 italic">No expenses recorded yet.</p>
                    )}
                </div>

                {/* Member Spending */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-6 text-center">Spending by Member</h3>
                    {totalExpense > 0 ? (
                        <div className="h-48">
                            <Bar data={barData} options={barOptions} />
                        </div>
                    ) : (
                        <p className="text-gray-400 text-center py-10 italic">No data available.</p>
                    )}
                </div>

                {/* Stats List */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Detailed Breakdown</h3>
                    <div className="space-y-3">
                        {categoryLabels.map((cat, i) => (
                            <div key={cat} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2 last:border-0 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i] }}></span>
                                    <span className="text-gray-700 font-medium">{cat}</span>
                                </div>
                                <span className="text-gray-900 font-bold font-mono">
                                    ₹{categoryValues[i]} <span className="text-gray-400 text-xs font-normal ml-1">({((categoryValues[i] / totalExpense) * 100).toFixed(1)}%)</span>
                                </span>
                            </div>
                        ))}
                        {categoryLabels.length === 0 && <p className="text-gray-400 text-center italic text-sm">No categories to display.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
