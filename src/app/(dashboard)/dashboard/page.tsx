"use client";

import { Package, Truck, DollarSign, Clock, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import StatsCard from "@/components/ui/StatsCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { analyticsData, formatCurrency, getStatusColor, getStatusLabel } from "@/lib/mock-data";

export default function DashboardPage() {
  const { shipments } = useAppStore();
  const { overview } = analyticsData;
  const recentShipments = shipments.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-foreground-muted">Welcome back! Here&apos;s your logistics overview.</p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(overview.totalRevenue)}
          change={`${overview.revenueChange}% vs last month`}
          changeType="positive"
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatsCard
          title="Total Shipments"
          value={overview.totalShipments.toString()}
          change={`${overview.shipmentsChange}% vs last month`}
          changeType="positive"
          icon={<Package className="h-5 w-5" />}
        />
        <StatsCard
          title="Avg. Delivery Time"
          value={`${overview.avgDeliveryTime} days`}
          change={`${Math.abs(overview.deliveryTimeChange)}% faster`}
          changeType="positive"
          icon={<Clock className="h-5 w-5" />}
        />
        <StatsCard
          title="Satisfaction"
          value={`${overview.customerSatisfaction}/5`}
          change={`${overview.satisfactionChange}% improvement`}
          changeType="positive"
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Shipments */}
        <Card className="lg:col-span-2" padding="none">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
              Recent Shipments
            </h2>
            <Link href="/shipments" className="flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentShipments.map((s) => (
              <Link key={s.id} href={`/shipments/${s.id}`} className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-background-secondary">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.trackingNumber}</p>
                    <p className="text-xs text-foreground-muted">{s.origin} → {s.destination}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden text-sm font-medium text-foreground sm:block">{formatCurrency(s.cost)}</span>
                  <Badge variant={getStatusColor(s.status) as "success" | "warning" | "error" | "info" | "primary"}>
                    {getStatusLabel(s.status)}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* Quick Actions + Delivery Success */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <h2 className="mb-4 font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/shipments/new"
                className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-primary-50 hover:border-primary-200"
              >
                <Package className="h-6 w-6 text-primary-500" />
                <span className="text-xs font-medium text-foreground">New Shipment</span>
              </Link>
              <Link
                href="/tracking"
                className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-primary-50 hover:border-primary-200"
              >
                <Truck className="h-6 w-6 text-primary-500" />
                <span className="text-xs font-medium text-foreground">Track Package</span>
              </Link>
              <Link
                href="/shipments/batch"
                className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-primary-50 hover:border-primary-200"
              >
                <svg className="h-6 w-6 text-primary-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                <span className="text-xs font-medium text-foreground">Batch Upload</span>
              </Link>
              <Link
                href="/pickups"
                className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-primary-50 hover:border-primary-200"
              >
                <Clock className="h-6 w-6 text-primary-500" />
                <span className="text-xs font-medium text-foreground">Schedule Pickup</span>
              </Link>
            </div>
          </Card>

          {/* Delivery Success Rate */}
          <Card>
            <h2 className="mb-4 font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
              Delivery Success
            </h2>
            <div className="space-y-3">
              {(Object.entries(analyticsData.deliveryRates) as [string, number][]).map(([key, value]) => {
                const colors: Record<string, string> = {
                  successful: "bg-green-500",
                  pending: "bg-yellow-500",
                  failed: "bg-red-500",
                  returned: "bg-neutral-400",
                };
                return (
                  <div key={key} className="flex items-center gap-3">
                    <span className="w-20 text-xs capitalize text-foreground-muted">{key}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100">
                      <div className={`h-full rounded-full ${colors[key]}`} style={{ width: `${value}%` }} />
                    </div>
                    <span className="w-12 text-right text-xs font-medium text-foreground">{value}%</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Partner Performance Preview */}
      <Card padding="none">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
            Partner Performance
          </h2>
          <Link href="/analytics" className="flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600">
            Full analytics <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background-secondary text-left">
                <th className="px-6 py-3 font-medium text-foreground-muted">Partner</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">On-Time %</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Rating</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Avg. Days</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Cost Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {analyticsData.partnerPerformance.map((p) => (
                <tr key={p.partner} className="hover:bg-background-secondary">
                  <td className="px-6 py-3 font-medium text-foreground">{p.partner}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-neutral-100">
                        <div className="h-full rounded-full bg-primary-500" style={{ width: `${p.onTime}%` }} />
                      </div>
                      <span className="text-foreground">{p.onTime}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-foreground">{p.satisfaction}/5</td>
                  <td className="px-6 py-3 text-foreground">{p.avgDays}</td>
                  <td className="px-6 py-3">
                    <Badge variant={p.cost === "Low" ? "success" : p.cost === "Medium" ? "warning" : "error"} dot={false}>
                      {p.cost}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
