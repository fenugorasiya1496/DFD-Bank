import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { LogOut, User, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = React.useState(false);

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-gray-800/80 backdrop-blur-md text-white shadow-lg sticky top-0 z-50 border-b border-gray-700/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold flex items-center gap-2 tracking-tighter hover:opacity-90 transition-opacity">
                        <div className="bg-blue-600 p-1.5 rounded-lg">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">DFDB</span>
                    </Link>
                    <div className="hidden lg:block ml-4 border-l border-gray-700 pl-4">
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">Digital Finance & Deposit Bank</p>
                    </div>

                    <div className="hidden md:flex gap-8 items-center">
                        {user ? (
                            <>
                                <div className="flex gap-6 text-sm font-medium">
                                    <Link to="/" className="text-gray-300 hover:text-white transition-colors relative group">
                                        Dashboard
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link to="/history" className="text-gray-300 hover:text-white transition-colors relative group">
                                        History
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link to="/transfer" className="text-gray-300 hover:text-white transition-colors relative group">
                                        Transfer
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                                    </Link>
                                    <Link to="/profile" className="text-gray-300 hover:text-white transition-colors relative group">
                                        Profile
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                                    </Link>
                                </div>
                                <div className="flex items-center gap-4 pl-6 border-l border-gray-700">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                                            {user.name.charAt(0)}
                                        </div>
                                        <span className="font-semibold text-sm hidden lg:block">{user.name}</span>
                                    </div>
                                    <button onClick={onLogout} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition-all duration-200 border border-red-500/20">
                                        <LogOut size={14} /> <span>Logout</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-300 hover:text-white font-medium transition-colors">Login</Link>
                                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20">Register</Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-gray-800 border-t border-gray-700 absolute w-full shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {user ? (
                            <>
                                <div className="flex items-center gap-3 py-3 border-b border-gray-700 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center font-bold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">{user.name}</p>
                                        <p className="text-xs text-gray-400">{user.email}</p>
                                    </div>
                                </div>
                                <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">Dashboard</Link>
                                <Link to="/history" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">History</Link>
                                <Link to="/transfer" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">Transfer</Link>
                                <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">Profile Settings</Link>
                                <button onClick={() => { onLogout(); setIsOpen(false); }} className="w-full text-left mt-4 px-3 py-2 text-base font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-md flex items-center gap-2">
                                    <LogOut size={16} /> Logout
                                </button>
                            </>
                        ) : (
                            <div className="flex flex-col gap-3 mt-4">
                                <Link to="/login" onClick={() => setIsOpen(false)} className="block text-center px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">Login</Link>
                                <Link to="/register" onClick={() => setIsOpen(false)} className="block text-center px-3 py-2 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md">Register</Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
