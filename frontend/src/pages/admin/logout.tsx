import { useRouter } from "next/router";
import LogoutConfirm from "@/components/admin-dashboard/LogoutConfirm";
import AdminDashboardLayout from "@/components/admin-dashboard/AdminDashboardLayout";
import toast from "react-hot-toast";
import { useAuthStore } from "@/stores/useAuthStore";

export default function AdminLogoutPage() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    try {
      // Clear Zustand auth store (localStorage)
      logout();
      
      // Clear all cookies
      document.cookie.split(";").forEach((c) => {
        document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
      });

      toast.success("Logged out successfully");
      
      setTimeout(() => {
        router.replace("/login");
      }, 500);
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed");
    }
  };

  return (
    <AdminDashboardLayout>
      <div className="flex min-h-[70vh] items-center justify-center">
        <LogoutConfirm
          onConfirm={handleLogout}
          onCancel={() => router.back()}
        />
      </div>
    </AdminDashboardLayout>
  );
}
