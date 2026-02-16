import React, { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, Wallet, History as HistoryIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Skeleton from '../components/Skeleton';

const Dashboard = () => {
    const { user, setUser } = useContext(AuthContext);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userRes = await api.get('/auth/me');
                setUser(userRes.data);
                const transRes = await api.get('/transactions/history');
                setTransactions(transRes.data.slice(0, 5));
            } catch (err) {
                console.error("Error fetching dashboard data", err);
            } finally {
                // Artificial delay for animation demonstration
                setTimeout(() => setLoading(false), 800);
            }
        };
        fetchData();
    }, [setUser]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100
            }
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-2">
                    <Skeleton width="200px" height="32px" />
                    <Skeleton width="300px" height="16px" />
                </div>
                <Skeleton width="140px" height="40px" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Skeleton className="col-span-1 md:col-span-2" height="180px" />
                <Skeleton height="180px" />
            </div>
            <div className="space-y-4">
                <Skeleton width="200px" height="24px" />
                {[1, 2, 3, 4, 5].map(i => (
                    <Skeleton key={i} height="72px" />
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto space-y-8 relative z-10"
            >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <motion.div variants={itemVariants}>
                        <h1 className="text-3xl font-bold tracking-tight">DFDB Online Banking</h1>
                        <p className="text-gray-400">Digital Finance & Deposit Bank • Welcome, {user.name}</p>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Link to="/transfer" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-bold transition-shadow shadow-lg shadow-blue-600/20 flex items-center gap-2">
                            <ArrowUpRight size={18} /> Send Money
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Balance Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5, shadow: "0 25px 50px -12px rgba(37, 99, 235, 0.4)" }}
                        className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl shadow-xl text-white col-span-1 md:col-span-2 relative overflow-hidden ring-1 ring-white/10"
                    >
                        <motion.div
                            animate={{
                                rotate: [0, 5, 0, -5, 0],
                                scale: [1, 1.05, 1, 1.05, 1]
                            }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-10 -translate-y-10 pointer-events-none"
                        >
                            <Wallet size={200} />
                        </motion.div>
                        <div className="relative z-10">
                            <h2 className="text-lg font-medium opacity-80 flex items-center gap-2">
                                <Wallet size={20} /> Total Balance
                            </h2>
                            <motion.h1
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.4, type: "spring" }}
                                className="text-5xl font-extrabold mt-4 tracking-tight"
                            >
                                ${user.balance.toFixed(2)}
                            </motion.h1>
                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <div className="text-sm opacity-70 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                                    <span className="mr-2">Account:</span>
                                    <span className="font-mono font-bold">{user.accountNumber}</span>
                                </div>
                                <div className="text-sm opacity-70 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                                    <span className="mr-2">Status:</span>
                                    <span className="font-bold text-green-300">Active</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick Stats */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-gray-700/50 flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-lg font-semibold text-gray-200 mb-6 flex items-center gap-2">
                                <ArrowUpRight className="text-blue-500" size={18} /> Financial Summary
                            </h3>
                            <div className="space-y-4">
                                <div className="group flex items-center justify-between p-4 bg-gray-700/20 rounded-xl border border-transparent hover:border-green-500/30 transition-all">
                                    <span className="text-gray-400 group-hover:text-gray-200">Deposits</span>
                                    <span className="text-green-400 font-bold flex items-center gap-1 group-hover:scale-105 transition-transform"><ArrowDownLeft size={14} /> Incoming</span>
                                </div>
                                <div className="group flex items-center justify-between p-4 bg-gray-700/20 rounded-xl border border-transparent hover:border-red-500/30 transition-all">
                                    <span className="text-gray-400 group-hover:text-gray-200">Withdrawals</span>
                                    <span className="text-red-400 font-bold flex items-center gap-1 group-hover:scale-105 transition-transform"><ArrowUpRight size={14} /> Outgoing</span>
                                </div>
                            </div>
                        </div>
                        <Link to="/history" className="mt-8 w-full py-3 text-center text-sm font-bold text-blue-400 hover:text-white transition-all border border-blue-500/30 rounded-xl hover:bg-blue-600 hover:border-blue-600 shadow-lg hover:shadow-blue-600/20">
                            Detailed Analytics
                        </Link>
                    </motion.div>
                </div>

                {/* Recent Transactions */}
                <motion.div
                    variants={itemVariants}
                    className="bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-700/50 p-8"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-white flex items-center gap-3">
                            <div className="bg-blue-500/20 p-2 rounded-lg text-blue-500">
                                <HistoryIcon size={20} />
                            </div>
                            Recent Activity
                        </h3>
                        <Link to="/history" className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 group">
                            Full History <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {transactions.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center py-12 text-gray-500"
                                >
                                    <div className="bg-gray-700/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <HistoryIcon size={32} />
                                    </div>
                                    <p className="text-lg font-medium">No activity to show</p>
                                    <p className="text-sm opacity-60">Your latest transactions will appear here</p>
                                </motion.div>
                            ) : (
                                <div className="space-y-3">
                                    {transactions.map((t, index) => (
                                        <motion.div
                                            variants={itemVariants}
                                            key={t._id}
                                            className="flex justify-between items-center p-5 bg-gray-700/20 rounded-2xl hover:bg-gray-700/40 transition-all border border-transparent hover:border-gray-600/50 group cursor-default"
                                        >
                                            <div className="flex items-center gap-4">
                                                <motion.div
                                                    whileHover={{ rotate: 360 }}
                                                    transition={{ duration: 0.5 }}
                                                    className={`p-3 rounded-xl ${t.type === 'deposit' || (t.type === 'transfer' && t.amount > 0) ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}
                                                >
                                                    {t.type === 'deposit' || (t.type === 'transfer' && t.amount > 0) ? <ArrowDownLeft size={24} /> : <ArrowUpRight size={24} />}
                                                </motion.div>
                                                <div>
                                                    <p className="font-bold text-white group-hover:text-blue-400 transition-colors">{t.description}</p>
                                                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                                                        <span>{new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                                        <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                                        <span>{new Date(t.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className={`font-black text-xl ${t.type === 'deposit' || (t.type === 'transfer' && t.amount > 0) ? 'text-green-400' : 'text-white'}`}>
                                                    {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)}
                                                </p>
                                                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mt-1">USD</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Dashboard;
