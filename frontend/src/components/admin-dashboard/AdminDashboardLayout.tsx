import React from 'react';
import AdminSidebar from './AdminSidebar';

type AdminDashboardLayoutProps = {
  children: React.ReactNode;
  title?: string;
};

const AdminDashboardLayout: React.FC<AdminDashboardLayoutProps> = ({
  children,
  title,
}) => {
  return (
    <div className="flex min-h-screen w-full bg-gray-50 font-sans">
      <AdminSidebar />

      <main className="min-w-0 flex-1 overflow-x-hidden px-3 pt-20 pb-6 sm:px-6 lg:px-8 lg:pt-8">
        {title && (
          <h1 className="mb-6 text-xl font-bold text-gray-900 sm:text-2xl">
            {title}
          </h1>
        )}

        {children}
      </main>
    </div>
  );
};

export default AdminDashboardLayout;
