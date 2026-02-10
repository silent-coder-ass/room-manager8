import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useRoom } from '../context/RoomContext';
import AddMoneyModal from './AddMoneyModal';
import CountUp from './CountUp';

const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>;

export default function Dashboard() {
    const {
        totalAdded,
        totalExpense,
        currentBalance,
        memberStats,
        getCookForDate,
        settings // Get settings
    } = useRoom();

    const { setAuthModal } = useOutletContext() || { setAuthModal: () => console.warn("setAuthModal not provided") };

    const [showAddMoney, setShowAddMoney] = useState(null);

    // Use dynamic list or fallback
    const MEMBERS = settings?.memberList || ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

    // Cooking Logic
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Safety checks
    const safeGetCook = (d) => typeof getCookForDate === 'function' ? getCookForDate(d) : '...';
    const todaysCook = safeGetCook(today);
    const tomorrowsCook = safeGetCook(tomorrow);

    const safeTotalExpense = typeof totalExpense === 'number' ? totalExpense : 0;
    const perPersonShare = safeTotalExpense / 4;

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Hero / Overview Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {/* Cooking Card (Hero Highlight) - Compact Mobile */}
                <div className="md:col-span-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg shadow-orange-200/50 relative overflow-hidden flex flex-row justify-between items-center">
                    <div className="relative z-10 text-left">
                        <p className="text-orange-100 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-0.5 sm:mb-1">Today's Chef</p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold mb-1 leading-tight">{todaysCook}</h2>
                        <p className="text-white/90 text-xs sm:text-sm">Tomorrow: <span className="font-semibold">{tomorrowsCook}</span></p>
                    </div>
                    <div className="text-5xl sm:text-7xl opacity-90 transform translate-x-2 sm:translate-x-0">👨‍🍳</div>
                </div>

                {/* Stats Cards - Compact Mobile Grid */}
                <div className="grid grid-cols-2 gap-3 md:hidden">
                    <div className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-between h-32 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-10">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4s0 0 0 0zm6 4a2 2 0 100-4 2 2 0 000 4z"></path></svg>
                        </div>
                        <div>
                            <p className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest">Balance</p>
                            <h3 className={`text-3xl font-black mt-1 tracking-tight ${currentBalance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                                <CountUp end={currentBalance} prefix="₹" />
                            </h3>
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-white to-orange-50 p-4 rounded-2xl shadow-md border border-orange-100 flex flex-col justify-between h-32 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-10 text-orange-600">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd"></path></svg>
                        </div>
                        <div>
                            <p className="text-orange-600/80 text-[10px] font-extrabold uppercase tracking-widest">Expense</p>
                            <h3 className="text-3xl font-black text-orange-600 mt-1 tracking-tight">
                                <CountUp end={totalExpense} prefix="₹" />
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Stats Cards - Desktop (Original) */}
                <div className="hidden md:flex bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-lg border border-gray-100 flex-col justify-between h-48 relative overflow-hidden group hover:shadow-xl transition-shadow">
                    <div>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Room Balance</p>
                        <h3 className={`text-6xl font-black mt-2 tracking-tighter ${currentBalance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                            <CountUp end={currentBalance} prefix="₹" />
                        </h3>
                    </div>
                    {currentBalance < 0 && <span className="text-sm text-red-600 font-bold bg-red-100 px-3 py-1 rounded w-fit">Negative Balance</span>}
                </div>

                <div className="hidden md:flex bg-gradient-to-br from-white to-orange-50 p-8 rounded-3xl shadow-lg border border-orange-100 flex-col justify-between h-48 group hover:shadow-xl transition-shadow">
                    <div>
                        <p className="text-orange-400 text-sm font-bold uppercase tracking-widest">Total Expense</p>
                        <h3 className="text-6xl font-black text-orange-600 mt-2 tracking-tighter">
                            <CountUp end={totalExpense} prefix="₹" />
                        </h3>
                    </div>
                    <p className="text-base text-orange-400 font-medium">₹{perPersonShare.toFixed(2)} / person</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg border border-green-200 flex flex-col justify-between h-32 sm:h-48 col-span-1 md:col-auto relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10 text-green-600">
                        <PlusIcon />
                    </div>
                    <div>
                        <p className="text-green-700/70 text-xs sm:text-sm font-extrabold uppercase tracking-widest">Total Collected</p>
                        <h3 className="text-3xl sm:text-5xl font-black text-green-700 mt-1 sm:mt-2 tracking-tight">
                            <CountUp end={totalAdded} prefix="₹" />
                        </h3>
                    </div>
                </div>
            </section>

            {/* Members Section */}
            <section>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 px-1">Members</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {MEMBERS.map(member => {
                        const stats = (memberStats && memberStats[member]) || { totalAdded: 0, personalPaid: 0 };


                        return (
                            <div key={member} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg sm:text-xl font-bold text-gray-700 border-2 border-white shadow-sm">
                                            {member.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-sm sm:text-lg">{member}</h4>
                                            <div className="mt-1">
                                                <span className="bg-green-100 text-green-700 text-sm sm:text-base font-black px-3 py-1 rounded-lg border border-green-200 shadow-sm">
                                                    Added: <CountUp end={stats.totalAdded} prefix="₹" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setShowAddMoney({ name: member })}
                                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-green-200/50 flex items-center gap-2 transition-all transform active:scale-95"
                                    >
                                        <PlusIcon />
                                        <span className="text-xs sm:text-sm font-bold">Add Money</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section >

            {showAddMoney && (
                <AddMoneyModal
                    member={showAddMoney}
                    onClose={() => setShowAddMoney(null)}
                />
            )
            }
        </div >
    );
}
