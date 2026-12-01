"use client";

import { useEffect, useState } from "react";
import api from "@/lib/apiClient";
import {
  Users,
  ClipboardList,
  IndianRupee,
  Wallet,
  Eye,
  UserCheck,
  Target,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import NotificationPermissionCard from "@/components/notifications/NotificationPermissionCard";

/* =========================
   TYPES
========================= */
type Tutor = {
  fullName: string;
  email: string;
  subjects: string[];
  rating: number;
  price: number;
};

type WalletSummary = {
  wallet: {
    availableBalance: number;
    totalEarned: number;
    totalWithdrawn: number;
    totalCommissionPaid: number;
  };
  conversions: {
    active: number;
    total: number;
  };
};

type LeadStats = {
  newLeads: number;
  myLeads: number;
};

const DashboardHomePage = () => {
  const [tutor, setTutor] = useState<Tutor | null>(null);
  const [walletSummary, setWalletSummary] = useState<WalletSummary | null>(null);
  const [leadStats, setLeadStats] = useState<LeadStats>({ newLeads: 0, myLeads: 0 });
  const [loading, setLoading] = useState(true);

  /* =========================
     FETCH DATA
  ========================= */
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [tutorRes, walletRes, marketplaceRes, myLeadsRes] =
          await Promise.all([
            api.get("/tutor/me"),
            api.get("/wallet/summary").catch(() => ({ data: { data: null } })),
            api.get("/leads/marketplace").catch(() => ({ data: { data: [] } })),
            api.get("/leads/my-leads").catch(() => ({ data: { data: [] } })),
          ]);

        setTutor(tutorRes.data.data);
        setWalletSummary(walletRes.data.data);
        setLeadStats({
          newLeads: Array.isArray(marketplaceRes.data.data)
            ? marketplaceRes.data.data.length
            : 0,
          myLeads: Array.isArray(myLeadsRes.data.data) ? myLeadsRes.data.data.length : 0,
        });
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* WELCOME HEADER */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 p-5 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">
              Welcome back, {tutor?.fullName || "Tutor"}!
            </h1>
            <p className="mt-2 text-sm sm:text-base text-indigo-100">
              Here&apos;s your tutoring, leads, and earnings overview
            </p>
          </div>
          <Link
            href="/tutor/leads"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg hover:bg-indigo-50 transition whitespace-nowrap"
          >
            <Target className="h-4 w-4" />
            Browse Student Leads
          </Link>
        </div>
      </div>

      {/* NOTIFICATION PERMISSION CARD */}
      <NotificationPermissionCard />

      {/* OVERVIEW CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {/* Available Leads */}
        <Link href="/tutor/leads">
          <DashboardCard
            title="Available Leads"
            value={leadStats.newLeads}
            subtitle="Click any lead to apply"
            icon={Eye}
            color="green"
          />
        </Link>

        {/* My Leads */}
        <Link href="/tutor/leads/my-leads">
          <DashboardCard
            title="My Leads"
            value={leadStats.myLeads}
            subtitle="Leads you've applied to"
            icon={ClipboardList}
            color="indigo"
          />
        </Link>

        {/* Total Earnings */}
        <Link href="/tutor/earnings">
          <DashboardCard
            title="Earnings"
            value={`₹${walletSummary?.wallet?.availableBalance ?? 0}`}
            subtitle={`Total: ₹${walletSummary?.wallet?.totalEarned ?? 0}`}
            icon={Wallet}
            color="purple"
          />
        </Link>

        {/* Active Conversions */}
        <DashboardCard
          title="Active Students"
          value={walletSummary?.conversions?.active ?? 0}
          subtitle={`${walletSummary?.conversions?.total ?? 0} total conversions`}
          icon={Users}
          color="amber"
        />
      </div>

      {/* SECONDARY STATS */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        <StatCard
          title="My Applied Leads"
          value={leadStats.myLeads}
          icon={ClipboardList}
          link="/tutor/leads/my-leads"
        />
        <StatCard
          title="Active Conversions"
          value={walletSummary?.conversions?.active ?? 0}
          icon={Users}
        />
        <StatCard
          title="Total Commission Paid"
          value={`₹${walletSummary?.wallet?.totalCommissionPaid ?? 0}`}
          icon={IndianRupee}
        />
      </div>

      {/* QUICK ACTIONS */}
      <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border">
        <h2 className="mb-4 text-lg sm:text-xl font-semibold text-slate-800">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Link href="/tutor/leads">
            <button className="w-full rounded-xl border-2 border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 hover:bg-green-100 transition flex items-center justify-center gap-2">
              <Target className="h-4 w-4 shrink-0" />
              <span>Browse Leads</span>
            </button>
          </Link>
          <Link href="/tutor/leads/my-leads">
            <button className="w-full rounded-xl border-2 border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition flex items-center justify-center gap-2">
              <ClipboardList className="h-4 w-4 shrink-0" />
              <span>My Leads</span>
            </button>
          </Link>
          <Link href="/tutor/profile">
            <button className="w-full rounded-xl border-2 border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 hover:bg-amber-100 transition flex items-center justify-center gap-2">
              <UserCheck className="h-4 w-4 shrink-0" />
              <span>Edit Profile</span>
            </button>
          </Link>
          <Link href="/tutor/analytics">
            <button className="w-full rounded-xl border-2 border-purple-200 bg-purple-50 px-4 py-3 text-sm font-medium text-purple-700 hover:bg-purple-100 transition flex items-center justify-center gap-2">
              <BarChart3 className="h-4 w-4 shrink-0" />
              <span>View Analytics</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

/* =========================
   DASHBOARD CARD
========================= */
const DashboardCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: any;
  color: "indigo" | "amber" | "green" | "purple";
}) => {
  const colorMap = {
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="group cursor-pointer rounded-2xl bg-white p-5 sm:p-6 shadow-sm border hover:shadow-lg transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-slate-800">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 shrink-0 ${colorMap[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};

/* =========================
   STAT CARD
========================= */
const StatCard = ({
  title,
  value,
  icon: Icon,
  link,
}: {
  title: string;
  value: string | number;
  icon: any;
  link?: string;
}) => {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm border hover:shadow-md transition-all">
      <div className="rounded-xl bg-slate-50 p-3">
        <Icon className="h-6 w-6 text-slate-600" />
      </div>
      <div>
        <h3 className="text-sm text-slate-500">{title}</h3>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );

  return link ? <Link href={link}>{content}</Link> : content;
};

export default DashboardHomePage;
