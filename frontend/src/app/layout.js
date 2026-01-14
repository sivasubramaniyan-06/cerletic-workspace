/**
 * Root Layout
 * 
 * @description Main layout wrapper for the entire application
 * @author Cerletic Automation
 */

import './globals.css';
import { UserProvider } from '@/context/UserContext';
import { AppDataProvider } from '@/context/AppDataContext';
import { ToastProvider } from '@/components/ui/Toast';
import { CompleteProfileProvider } from '@/components/employees/profile/CompleteProfileContext';
import { CompanyHubProvider } from '@/context/CompanyHubContext';
import { CompanyProvider } from '@/context/CompanyContext';

export const metadata = {
    title: 'Cerletic Workspace',
    description: 'Internal company management portal for Cerletic Automation',
    keywords: ['cerletic', 'workspace', 'management', 'internal'],
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                {/* Google Fonts - Inter */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="min-h-screen bg-gray-50">
                <AppDataProvider>
                    <CompanyHubProvider>
                        <CompleteProfileProvider>
                            <UserProvider>
                                <CompanyProvider>
                                    <ToastProvider>
                                        {children}
                                    </ToastProvider>
                                </CompanyProvider>
                            </UserProvider>
                        </CompleteProfileProvider>
                    </CompanyHubProvider>
                </AppDataProvider>
            </body>
        </html>
    );
}
