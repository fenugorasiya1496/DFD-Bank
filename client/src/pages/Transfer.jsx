import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import Skeleton from '../components/Skeleton';

const Transfer = () => {
    const [accountNumber, setAccountNumber] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await api.post('/transactions/transfer', {
                accountNumber,
                amount: Number(amount),
                description
            });
            setSuccess('Transfer successful!');
            setAccountNumber('');
            setAmount('');
            setDescription('');
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setError(err.response?.data?.msg || 'Transfer failed');
        } finally {
            setLoading(false);
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
            <Skeleton width="100%" height="500px" className="max-w-xl" />
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8 relative overflow-hidden flex items-center justify-center">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-green-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>

            <motion.div
                variants={{
                    hidden: { opacity: 0, scale: 0.95 },
                    visible: {
                        opacity: 1,
                        scale: 1,
                        transition: { staggerChildren: 0.1 }
                    }
                }}
                initial="hidden"
                animate="visible"
                className="max-w-xl w-full bg-gray-800/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-gray-700/50 relative z-10"
            >
                <div className="mb-10 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                        className="mx-auto w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center mb-6 text-blue-500 shadow-inner"
                    >
                        <Send size={40} />
                    </motion.div>
                    <h2 className="text-4xl font-black tracking-tighter">Transfer Funds</h2>
                    <p className="text-gray-400 mt-2 font-medium">Send capital instantly to any DFDB account</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg p-4 mb-6 flex items-center gap-3 backdrop-blur-sm"
                    >
                        <AlertCircle size={20} className="flex-shrink-0" />
                        <span className="text-sm font-medium">{error}</span>
                    </motion.div>
                )}
                {success && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-green-500/10 border border-green-500/50 text-green-400 rounded-lg p-4 mb-6 flex items-center gap-3 backdrop-blur-sm"
                    >
                        <CheckCircle size={20} className="flex-shrink-0" />
                        <span className="text-sm font-medium">{success}</span>
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <motion.div variants={itemVariants}>
                        <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-widest pl-1">Recipient Account</label>
                        <div className="relative group">
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-900/40 border border-gray-700/50 rounded-2xl p-4 text-white placeholder-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:border-blue-500/30 font-mono tracking-widest"
                                placeholder="0000000000"
                                value={accountNumber}
                                onChange={(e) => setAccountNumber(e.target.value)}
                            />
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-widest pl-1">Amount to Send</label>
                        <div className="relative group">
                            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-500 font-black text-xl">$</span>
                            <input
                                type="number"
                                required
                                min="0.01"
                                step="0.01"
                                className="w-full bg-gray-900/40 border border-gray-700/50 rounded-2xl p-4 pl-10 text-white placeholder-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:border-blue-500/30 text-2xl font-black"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <label className="block text-sm font-bold text-gray-400 mb-3 uppercase tracking-widest pl-1">Payment Reference</label>
                        <textarea
                            className="w-full bg-gray-900/40 border border-gray-700/50 rounded-2xl p-4 text-white placeholder-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:border-blue-500/30 resize-none h-24"
                            placeholder="What is this for?"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </motion.div>

                    <motion.button
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black py-5 px-8 rounded-2xl shadow-xl shadow-blue-600/20 transition-all duration-300 flex justify-center items-center gap-3 tracking-widest uppercase text-sm ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                                Processing Securely...
                            </>
                        ) : (
                            <>
                                Confirm Transfer <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </>
                        )}
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default Transfer;
