"use client";

import { TrendingUp, DollarSign, Users, Truck, Lightbulb, ArrowDown, ArrowUp } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import StatsCard from "@/components/ui/StatsCard";
import Badge from "@/components/ui/Badge";
import { analyticsData, formatCurrency } from "@/lib/mock-data";

export default function AnalyticsPage() {
  const { overview, revenueByPartner, revenueByRegion, monthlyRevenue, deliveryRates, partnerPerformance, customerMetrics, costOptimization } = analyticsData;

  const maxMonthly = Math.max(...monthlyRevenue.map((m) => m.revenue));
  const maxRegionRevenue = Math.max(...revenueByRegion.map((r) => r.revenue));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Analytics & Insights</h1>
        <p className="mt-1 text-sm text-foreground-muted">Revenue, performance, and optimization insights for your logistics operations.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Revenue" value={formatCurrency(overview.totalRevenue)} change={`${overview.revenueChange}% vs last month`} changeType="positive" icon={<DollarSign className="h-5 w-5" />} />
        <StatsCard title="Total Shipments" value={overview.totalShipments.toString()} change={`${overview.shipmentsChange}%`} changeType="positive" icon={<Truck className="h-5 w-5" />} />
        <StatsCard title="Total Customers" value={customerMetrics.totalCustomers.toLocaleString()} change={`${customerMetrics.newThisMonth} new this month`} changeType="positive" icon={<Users className="h-5 w-5" />} />
        <StatsCard title="Avg. Delivery Time" value={`${overview.avgDeliveryTime} days`} change={`${Math.abs(overview.deliveryTimeChange)}% faster`} changeType="positive" icon={<TrendingUp className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Revenue Chart */}
        <Card>
          <CardTitle>Monthly Revenue</CardTitle>
          <CardDescription>Last 6 months</CardDescription>
          <div className="mt-6 flex items-end gap-3" style={{ height: "200px" }}>
            {monthlyRevenue.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium text-foreground">{formatCurrency(m.revenue / 1000)}k</span>
                <div className="w-full overflow-hidden rounded-t-md bg-primary-100" style={{ height: "160px" }}>
                  <div
                    className="w-full rounded-t-md bg-primary-500 transition-all"
                    style={{ height: `${(m.revenue / maxMonthly) * 100}%`, marginTop: `${100 - (m.revenue / maxMonthly) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-foreground-muted">{m.month}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Delivery Success Rates */}
        <Card>
          <CardTitle>Delivery Success Rates</CardTitle>
          <CardDescription>Current month breakdown</CardDescription>
          <div className="mt-6 flex items-center justify-center" style={{ height: "200px" }}>
            <div className="relative h-44 w-44">
              {/* Simple donut representation */}
              <svg viewBox="0 0 36 36" className="h-44 w-44 -rotate-90">
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" stroke="var(--color-neutral-100)" />
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" stroke="var(--color-success)" strokeDasharray={`${deliveryRates.successful} ${100 - deliveryRates.successful}`} strokeDashoffset="0" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" stroke="var(--color-primary-400)" strokeDasharray={`${deliveryRates.pending} ${100 - deliveryRates.pending}`} strokeDashoffset={`-${deliveryRates.successful}`} strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" stroke="var(--color-error)" strokeDasharray={`${deliveryRates.failed} ${100 - deliveryRates.failed}`} strokeDashoffset={`-${deliveryRates.successful + deliveryRates.pending}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground">{deliveryRates.successful}%</span>
                <span className="text-xs text-foreground-muted">Success</span>
              </div>
            </div>
            <div className="ml-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-success" />
                <span className="text-sm text-foreground">Successful ({deliveryRates.successful}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary-400" />
                <span className="text-sm text-foreground">Pending ({deliveryRates.pending}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-error" />
                <span className="text-sm text-foreground">Failed ({deliveryRates.failed}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-neutral-300" />
                <span className="text-sm text-foreground">Returned ({deliveryRates.returned}%)</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Revenue by Partner */}
      <Card>
        <CardTitle>Revenue by Partner</CardTitle>
        <CardDescription>Distribution of revenue across delivery partners</CardDescription>
        <div className="mt-6 space-y-4">
          {revenueByPartner.map((p) => (
            <div key={p.partner} className="flex items-center gap-4">
              <span className="w-32 shrink-0 text-sm font-medium text-foreground">{p.partner}</span>
              <div className="h-4 flex-1 overflow-hidden rounded-full bg-primary-100">
                <div
                  className="h-full rounded-full bg-primary-500 transition-all"
                  style={{ width: `${p.percentage}%` }}
                />
              </div>
              <div className="flex w-40 shrink-0 justify-between text-sm">
                <span className="font-medium text-foreground">{formatCurrency(p.revenue)}</span>
                <span className="text-foreground-muted">{p.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue by Region (Heat Map style) */}
        <Card>
          <CardTitle>Revenue by Region</CardTitle>
          <CardDescription>Delivery success rates by region</CardDescription>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {revenueByRegion.map((r) => {
              const intensity = r.revenue / maxRegionRevenue;
              return (
                <div
                  key={r.region}
                  className="rounded-lg p-4 transition-all"
                  style={{
                    backgroundColor: `rgba(208, 123, 47, ${0.1 + intensity * 0.35})`,
                  }}
                >
                  <p className="font-semibold text-foreground">{r.region}</p>
                  <p className="mt-1 text-sm font-medium text-primary-700">{formatCurrency(r.revenue)}</p>
                  <p className="text-xs text-foreground-muted">{r.shipments} shipments</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Customer Metrics */}
        <Card>
          <CardTitle>Customer Metrics</CardTitle>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">New Customers</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{customerMetrics.newThisMonth}</p>
              <p className="text-xs text-green-600"><ArrowUp className="inline h-3 w-3" /> this month</p>
            </div>
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">Returning</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{customerMetrics.returning}%</p>
              <p className="text-xs text-green-600">retention rate</p>
            </div>
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">Acq. Cost</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{formatCurrency(customerMetrics.acquisitionCost)}</p>
              <p className="text-xs text-foreground-muted">per customer</p>
            </div>
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">Lifetime Value</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{formatCurrency(customerMetrics.lifetimeValue)}</p>
              <p className="text-xs text-green-600">avg per customer</p>
            </div>
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">Churn Rate</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{customerMetrics.churnRate}%</p>
              <p className="text-xs text-red-600"><ArrowDown className="inline h-3 w-3" /> monthly</p>
            </div>
            <div className="rounded-lg bg-background-secondary p-4">
              <p className="text-xs text-foreground-muted">Total Customers</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{customerMetrics.totalCustomers.toLocaleString()}</p>
              <p className="text-xs text-foreground-muted">all time</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Partner Performance Comparison */}
      <Card padding="none">
        <div className="border-b border-border px-6 py-4">
          <CardTitle>Partner Performance Comparison</CardTitle>
          <CardDescription>Head-to-head comparison of all delivery partners</CardDescription>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background-secondary text-left">
                <th className="px-6 py-3 font-medium text-foreground-muted">Partner</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">On-Time %</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Satisfaction</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Avg. Days</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {partnerPerformance.map((p, i) => (
                <tr key={p.partner} className="hover:bg-background-secondary">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-[10px] font-bold text-primary-600">
                        {i + 1}
                      </span>
                      <span className="font-medium text-foreground">{p.partner}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-neutral-100">
                        <div className={`h-full rounded-full ${p.onTime >= 90 ? "bg-green-500" : p.onTime >= 85 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${p.onTime}%` }} />
                      </div>
                      <span className="text-foreground">{p.onTime}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-foreground">{p.satisfaction}/5</span>
                  </td>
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

      {/* Cost Optimization Suggestions */}
      <Card>
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary-500" />
          <CardTitle>Cost Optimization Suggestions</CardTitle>
        </div>
        <CardDescription>AI-powered recommendations to reduce your logistics costs</CardDescription>
        <div className="mt-6 space-y-4">
          {costOptimization.map((opt, i) => (
            <div key={i} className="rounded-lg border border-primary-200 bg-primary-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">{opt.suggestion}</p>
                  <p className="mt-1 text-xs text-foreground-muted">{opt.impact}</p>
                </div>
                <Badge variant="success" dot={false}>
                  Save {formatCurrency(opt.savings)}/mo
                </Badge>
              </div>
            </div>
          ))}
          <div className="rounded-lg border border-border bg-background-secondary p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              Total potential savings: <span className="text-primary-500 font-bold">{formatCurrency(costOptimization.reduce((sum, o) => sum + o.savings, 0))}/month</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
