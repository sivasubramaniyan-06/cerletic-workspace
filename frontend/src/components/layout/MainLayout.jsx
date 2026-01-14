/**
 * Main Layout Component
 * 
 * @description Application layout wrapper with sidebar and header
 * @author Cerletic Automation
 */

'use client';

import Sidebar from './Sidebar';
import Header from './Header';

/**
 * MainLayout component
 */
export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <Sidebar />

            {/* Main content area */}
            <div className="ml-64">
                {/* Header */}
                <Header />

                {/* Page content */}
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
