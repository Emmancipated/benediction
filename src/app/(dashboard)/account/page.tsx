"use client";

import Link from "next/link";
import { User, MapPin, Gift, Clock, Package, ArrowRight, Settings, LogOut } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { useAppStore } from "@/context/AppStore";
import { rewardsData, formatCurrency, getStatusColor, getStatusLabel } from "@/lib/mock-data";

export default function AccountPage() {
  const { shipments, savedAddresses } = useAppStore();
  const recentOrders = shipments.slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">My Account</h1>
        <p className="mt-1 text-sm text-foreground-muted">Manage your profile, addresses, and preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:row-span-2">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-500 text-2xl font-bold text-white">
              EK
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-lg font-bold text-foreground">Emmanuel Kalu</h2>
            <p className="text-sm text-foreground-muted">emmanuel@benediction.ng</p>
            <Badge variant="primary" className="mt-2">Business Account</Badge>

            <div className="mt-6 w-full space-y-3 text-left">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground-muted">Phone</span>
                <span className="text-foreground">+234 812 345 6789</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground-muted">Member Since</span>
                <span className="text-foreground">Jan 2023</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground-muted">Total Shipments</span>
                <span className="font-medium text-foreground">{shipments.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground-muted">Loyalty Tier</span>
                <span className="font-medium text-primary-500">{rewardsData.tier}</span>
              </div>
            </div>

            <div className="mt-6 flex w-full flex-col gap-2">
              <Button variant="secondary" size="sm" className="w-full">
                <Settings className="h-4 w-4" /> Edit Profile
              </Button>
              <Button variant="ghost" size="sm" className="w-full text-error">
                <LogOut className="h-4 w-4" /> Sign Out
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Links */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          <Link href="/account/addresses">
            <Card hover className="h-full">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Saved Addresses</p>
                  <p className="text-xs text-foreground-muted">{savedAddresses.length} addresses</p>
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/account/rewards">
            <Card hover className="h-full">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Rewards & Points</p>
                  <p className="text-xs text-foreground-muted">{rewardsData.points.toLocaleString()} points</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Delivery Preferences */}
        <Card className="lg:col-span-2">
          <CardTitle>Delivery Preferences</CardTitle>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">Default Delivery Type</p>
                <p className="text-xs text-foreground-muted">Applied to all new shipments</p>
              </div>
              <Badge variant="primary" dot={false}>Standard</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">Preferred Partners</p>
                <p className="text-xs text-foreground-muted">Shown first when creating shipments</p>
              </div>
              <div className="flex gap-1">
                <Badge variant="neutral" dot={false}>GIG</Badge>
                <Badge variant="neutral" dot={false}>DHL</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">SMS Notifications</p>
                <p className="text-xs text-foreground-muted">Receive tracking updates via SMS</p>
              </div>
              <div className="h-5 w-9 rounded-full bg-primary-500 p-0.5">
                <div className="h-4 w-4 translate-x-4 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">WhatsApp Updates</p>
                <p className="text-xs text-foreground-muted">Get delivery updates on WhatsApp</p>
              </div>
              <div className="h-5 w-9 rounded-full bg-primary-500 p-0.5">
                <div className="h-4 w-4 translate-x-4 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">Auto-Insurance</p>
                <p className="text-xs text-foreground-muted">Automatically add insurance for orders over ₦10,000</p>
              </div>
              <div className="h-5 w-9 rounded-full bg-neutral-300 p-0.5">
                <div className="h-4 w-4 rounded-full bg-white transition-transform" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Order History */}
      <Card padding="none">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <CardTitle>Order History</CardTitle>
            <CardDescription>Your recent shipments with re-order functionality</CardDescription>
          </div>
          <Link href="/shipments" className="flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background-secondary">
                  <Package className="h-5 w-5 text-foreground-muted" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{order.trackingNumber}</p>
                  <p className="text-xs text-foreground-muted">
                    {order.origin} → {order.destination} · {order.description}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-foreground-muted">
                    <Clock className="h-3 w-3" />
                    {new Date(order.createdAt).toLocaleDateString("en-NG", { dateStyle: "medium" })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={getStatusColor(order.status) as "success" | "warning" | "error" | "info" | "primary"}>
                  {getStatusLabel(order.status)}
                </Badge>
                <span className="text-sm font-medium text-foreground">{formatCurrency(order.cost)}</span>
                <Link href="/shipments/new">
                  <Button variant="ghost" size="sm">Re-order</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
