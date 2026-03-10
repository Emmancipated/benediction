"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, PlusCircle, Search, Filter, Upload } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useAppStore } from "@/context/AppStore";
import { formatCurrency, getStatusColor, getStatusLabel } from "@/lib/mock-data";
import type { ShipmentStatus } from "@/lib/mock-data";

const statusFilters: { label: string; value: ShipmentStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Picked Up", value: "picked_up" },
  { label: "In Transit", value: "in_transit" },
  { label: "Out for Delivery", value: "out_for_delivery" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

export default function ShipmentsPage() {
  const { shipments } = useAppStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "all">("all");

  const filtered = shipments.filter((s) => {
    const matchSearch =
      s.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
      s.receiverName.toLowerCase().includes(search.toLowerCase()) ||
      s.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Shipments</h1>
          <p className="mt-1 text-sm text-foreground-muted">{shipments.length} total shipments</p>
        </div>
        <div className="flex gap-2">
          <Link href="/shipments/batch">
            <Button variant="secondary" size="sm">
              <Upload className="h-4 w-4" /> Batch Upload
            </Button>
          </Link>
          <Link href="/shipments/new">
            <Button size="sm">
              <PlusCircle className="h-4 w-4" /> New Shipment
            </Button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
            <Search className="h-4 w-4 text-foreground-muted" />
            <input
              type="text"
              placeholder="Search tracking ID, receiver, destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-muted focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="h-4 w-4 shrink-0 text-foreground-muted" />
            {statusFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === f.value
                    ? "bg-primary-500 text-white"
                    : "bg-background text-foreground-muted hover:bg-background-secondary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background-secondary text-left">
                <th className="px-6 py-3 font-medium text-foreground-muted">Tracking ID</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Route</th>
                <th className="hidden px-6 py-3 font-medium text-foreground-muted md:table-cell">Partner</th>
                <th className="hidden px-6 py-3 font-medium text-foreground-muted sm:table-cell">Weight</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Cost</th>
                <th className="px-6 py-3 font-medium text-foreground-muted">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-background-secondary">
                  <td className="px-6 py-3">
                    <Link href={`/shipments/${s.id}`} className="font-medium text-primary-600 hover:text-primary-700">
                      {s.trackingNumber}
                    </Link>
                    <p className="mt-0.5 text-xs text-foreground-muted">{s.receiverName}</p>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-foreground">{s.origin}</span>
                    <span className="text-foreground-muted"> → </span>
                    <span className="text-foreground">{s.destination}</span>
                  </td>
                  <td className="hidden px-6 py-3 text-foreground md:table-cell">{s.partnerName}</td>
                  <td className="hidden px-6 py-3 text-foreground sm:table-cell">{s.weight} kg</td>
                  <td className="px-6 py-3 font-medium text-foreground">{formatCurrency(s.cost)}</td>
                  <td className="px-6 py-3">
                    <Badge variant={getStatusColor(s.status) as "success" | "warning" | "error" | "info" | "primary"}>
                      {getStatusLabel(s.status)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="h-12 w-12 text-foreground-muted" />
            <p className="mt-3 text-sm font-medium text-foreground">No shipments found</p>
            <p className="mt-1 text-xs text-foreground-muted">Try adjusting your search or filters.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
