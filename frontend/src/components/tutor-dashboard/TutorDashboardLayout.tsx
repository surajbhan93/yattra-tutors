
import React from "react";
import Sidebar from "./Sidebar";
import { useFCMForegroundNotifications } from "@/hooks/useFCMForegroundNotifications";

type TutorDashboardLayoutProps = {
  children: React.ReactNode;
};

const TutorDashboardLayout: React.FC<TutorDashboardLayoutProps> = ({
  children,
}) => {
  // Setup foreground notification listener
  useFCMForegroundNotifications();

  return (
    <div className="flex min-h-screen w-full bg-[#F7F2E9]">
      <Sidebar />

      {/* MAIN CONTENT */}
      <main
        className="
        min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8 pt-16 md:pt-6
        "
      >
        {children}
      </main>
    </div>
  );
};

export default TutorDashboardLayout;
