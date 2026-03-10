"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Bell, Search } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const initials = user?.name?.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() || "?";

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/tracking?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Welcome + date (mobile: below menu) */}
        <div className="md:hidden" />
        <div className="hidden md:block min-w-0">
          <h1 className="text-sm sm:text-base font-semibold text-foreground truncate">
            Welcome back, {user?.name ?? "User"}
          </h1>
          <p className="text-xs text-foreground-muted">
            {new Date().toLocaleDateString("en-NG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="hidden lg:block">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-background-secondary px-3 py-2">
            <Search className="h-4 w-4 text-foreground-muted" />
            <input
              type="text"
              placeholder="Search shipments, tracking IDs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-64 bg-transparent text-sm text-foreground placeholder:text-foreground-muted focus:outline-none"
            />
            <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-foreground-muted lg:inline">
              ⌘K
            </kbd>
          </div>
        </form>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary-500" />
        </button>

        {/* Profile */}
        <Link href="/account" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white shrink-0">
            {initials}
          </div>
          <div className="hidden md:block min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{user?.name ?? "User"}</p>
            <p className="text-xs text-foreground-muted">Business Account</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
