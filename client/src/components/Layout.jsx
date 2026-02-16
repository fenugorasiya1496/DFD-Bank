import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <Navbar />
            <div className="container mx-auto p-4 md:p-6">
                {children}
            </div>
        </div>
    );
};

export default Layout;
