import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, Search, Filter, Calendar } from 'lucide-react';
import Skeleton from '../components/Skeleton';

const History = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await api.get('/transactions/history');
                setTransactions(res.data);
            } catch (err) {
                console.error("Error fetching transactions", err);
            } finally {
                setTimeout(() => setLoading(false), 600);
            }
        };
        fetchTransactions();
    }, []);

    const filteredTransactions = transactions.filter(t => {
        if (filter === 'all') return true;
        if (filter === 'deposit') return t.type === 'deposit' || (t.type === 'transfer' && t.amount > 0);
        if (filter === 'withdrawal') return t.type === 'withdrawal' || (t.type === 'transfer' && t.amount < 0);
        return true;
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const rowVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, scale: 0.95 }
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-900 text-white p-6 space-y-8">
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <Skeleton width="300px" height="40px" />
                <Skeleton width="300px" height="40px" />
            </div>
            <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <Skeleton key={i} height="80px" />
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-7xl mx-auto space-y-8 relative z-10"
            >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
                            <div className="bg-purple-500/20 p-2 rounded-xl text-purple-400">
                                <Calendar size={28} />
                            </div>
                            Transaction History
                        </h2>
                        <p className="text-gray-400 mt-2">Manage and review your account activities</p>
                    </div>

                    <div className="flex bg-gray-800/40 backdrop-blur-xl rounded-2xl p-1.5 border border-gray-700/50 shadow-inner">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${filter === 'all' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/40 scale-105' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter('deposit')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${filter === 'deposit' ? 'bg-green-600 text-white shadow-lg shadow-green-600/40 scale-105 ml-1' : 'text-gray-400 hover:text-white hover:bg-white/5 ml-1'}`}
                        >
                            Incoming
                        </button>
                        <button
                            onClick={() => setFilter('withdrawal')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${filter === 'withdrawal' ? 'bg-red-600 text-white shadow-lg shadow-red-600/40 scale-105 ml-1' : 'text-gray-400 hover:text-white hover:bg-white/5 ml-1'}`}
                        >
                            Outgoing
                        </button>
                    </div>
                </div>

                <div className="bg-gray-800/40 backdrop-blur-2xl rounded-3xl shadow-2xl border border-gray-700/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-900/60 text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                <tr>
                                    <th className="px-8 py-5">Activity</th>
                                    <th className="px-8 py-5">Description</th>
                                    <th className="px-8 py-5">Timestamp</th>
                                    <th className="px-8 py-5 text-right">Amount (USD)</th>
                                </tr>
                            </thead>
                            <motion.tbody
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="divide-y divide-gray-700/30"
                            >
                                <AnimatePresence mode="popLayout">
                                    {filteredTransactions.map((t) => (
                                        <motion.tr
                                            layout
                                            variants={rowVariants}
                                            key={t._id}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="group hover:bg-blue-500/[0.03] transition-colors cursor-default"
                                        >
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    {t.type === 'deposit' || (t.type === 'transfer' && t.amount > 0) ? (
                                                        <motion.div whileHover={{ scale: 1.2, rotate: 10 }} className="p-3 rounded-2xl bg-green-500/10 text-green-400 shadow-sm ring-1 ring-green-500/20">
                                                            <ArrowDownLeft size={20} />
                                                        </motion.div>
                                                    ) : (
                                                        <motion.div whileHover={{ scale: 1.2, rotate: -10 }} className="p-3 rounded-2xl bg-red-500/10 text-red-400 shadow-sm ring-1 ring-red-500/20">
                                                            <ArrowUpRight size={20} />
                                                        </motion.div>
                                                    )}
                                                    <span className="capitalize text-xs font-black text-gray-400 bg-gray-900/50 px-3 py-1.5 rounded-full border border-gray-700/50 group-hover:text-gray-200 group-hover:border-gray-600 transition-colors">
                                                        {t.type}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-white font-bold text-lg group-hover:text-blue-400 transition-colors">{t.description}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col">
                                                    <span className="text-gray-300 font-medium">{new Date(t.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                                                    <span className="text-gray-500 text-xs font-bold uppercase tracking-tighter mt-0.5">{new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex flex-col items-end">
                                                    <span className={`text-2xl font-black ${t.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                                                        {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)}
                                                    </span>
                                                    <span className="text-[10px] text-gray-500 font-bold tracking-widest mt-1">SUCCESSFUL</span>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                                {filteredTransactions.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="p-20 text-center text-gray-500">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="flex flex-col items-center"
                                            >
                                                <div className="bg-gray-800/50 w-24 h-24 rounded-full flex items-center justify-center mb-6 border border-gray-700">
                                                    <Search size={40} className="text-gray-600" />
                                                </div>
                                                <p className="text-xl font-bold text-gray-400">No transactions found</p>
                                                <p className="text-sm opacity-60 mt-2">Try selecting a different filter</p>
                                            </motion.div>
                                        </td>
                                    </tr>
                                )}
                            </motion.tbody>
                        </table>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default History;
