"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Upload,
  MapPin,
  Truck,
  BarChart3,
  User,
  BookOpen,
  Gift,
  MessageSquare,
  X,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { type: "divider", label: "Shipments" },
  { name: "All Shipments", href: "/shipments", icon: Package },
  { name: "New Shipment", href: "/shipments/new", icon: PlusCircle },
  { name: "Batch Upload", href: "/shipments/batch", icon: Upload },
  { type: "divider", label: "Operations" },
  { name: "Track Shipment", href: "/tracking", icon: MapPin },
  { name: "Pickups", href: "/pickups", icon: Truck },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { type: "divider", label: "Account" },
  { name: "My Account", href: "/account", icon: User },
  { name: "Addresses", href: "/account/addresses", icon: BookOpen },
  { name: "Rewards", href: "/account/rewards", icon: Gift },
  { type: "divider", label: "Settings" },
  { name: "Integrations", href: "/integrations", icon: MessageSquare },
] as const;

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const initials = user?.name?.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() || "?";

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border bg-background transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/images/logo.png" alt="Benediction" width={36} height={36} className="rounded" />
            <span className="font-(family-name:--font-poppins) text-base font-bold tracking-wide text-foreground">
              BENEDICTION
            </span>
          </Link>
          <button onClick={onClose} className="rounded-lg p-1 text-foreground-muted hover:bg-background-secondary lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navigation.map((item, i) => {
            if ("type" in item && item.type === "divider") {
              return (
                <p key={i} className="mb-2 mt-6 px-3 text-[11px] font-semibold uppercase tracking-widest text-foreground-muted first:mt-0">
                  {item.label}
                </p>
              );
            }

            if (!("href" in item)) return null;

            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-50 text-primary-600"
                    : "text-foreground-secondary hover:bg-background-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-border p-4 space-y-3">
          <div className="rounded-lg bg-primary-50 p-3">
            <p className="text-xs font-semibold text-primary-700">Gold Member</p>
            <p className="mt-0.5 text-xs text-primary-600">4,250 points</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-primary-200">
              <div className="h-full w-[85%] rounded-full bg-primary-500" />
            </div>
            <p className="mt-1 text-[10px] text-primary-500">750 pts to Platinum</p>
          </div>
          <button
            type="button"
            onClick={() => logout()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:bg-background-secondary hover:text-foreground"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
