"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppStoreProvider } from "@/context/AppStore";
import { useAuth } from "@/contexts/auth-context";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-secondary">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-full border-4 border-primary-500 border-t-transparent animate-spin" />
          <p className="mt-4 text-sm text-foreground-muted">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <AppStoreProvider>
      <div className="min-h-screen bg-background-secondary font-[family-name:var(--font-inter)]">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="lg:pl-64">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="p-6">{children}</main>
        </div>
      </div>
    </AppStoreProvider>
  );
}
