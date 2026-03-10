"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, MapPin, Phone, Clock, Package, ArrowRight } from "lucide-react";
import Card, { CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { formatCurrency, getStatusColor, getStatusLabel } from "@/lib/mock-data";
import type { Shipment } from "@/lib/mock-data";

function TrackingContent() {
  const searchParams = useSearchParams();
  const { shipments } = useAppStore();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Shipment | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q?.trim()) {
      setQuery(q);
      setSearched(true);
      const found = shipments.find(
        (s) =>
          s.trackingNumber.toLowerCase() === q.trim().toLowerCase() ||
          s.id.toLowerCase() === q.trim().toLowerCase()
      );
      setResult(found ?? null);
    }
  }, [searchParams, shipments]);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearched(true);
    const found = shipments.find(
      (s) =>
        s.trackingNumber.toLowerCase() === query.trim().toLowerCase() ||
        s.id.toLowerCase() === query.trim().toLowerCase()
    );
    setResult(found || null);
  };

  const progress: Record<string, number> = {
    pending: 10,
    picked_up: 25,
    in_transit: 55,
    out_for_delivery: 80,
    delivered: 100,
    cancelled: 0,
    returned: 0,
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Track Your Shipment</h1>
        <p className="mt-1 text-sm text-foreground-muted">Enter your tracking number to see real-time delivery status</p>
      </div>

      {/* Search */}
      <Card>
        <div className="flex gap-3">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-background-secondary px-4 py-3">
            <Search className="h-5 w-5 text-foreground-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="e.g. BND-2026-00421"
              className="flex-1 bg-transparent text-foreground placeholder:text-foreground-muted focus:outline-none"
            />
          </div>
          <Button size="lg" onClick={handleSearch}>
            Track
          </Button>
        </div>

        {/* Quick examples */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-foreground-muted">Try:</span>
          {shipments.slice(0, 3).map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setQuery(s.trackingNumber);
                setSearched(true);
                setResult(s);
              }}
              className="rounded border border-border px-2 py-0.5 text-xs font-medium text-primary-500 hover:bg-primary-50"
            >
              {s.trackingNumber}
            </button>
          ))}
        </div>
      </Card>

      {/* Results */}
      {searched && !result && (
        <Card>
          <div className="flex flex-col items-center py-12 text-center">
            <Package className="h-16 w-16 text-foreground-muted" />
            <p className="mt-4 text-lg font-semibold text-foreground">Shipment Not Found</p>
            <p className="mt-2 text-sm text-foreground-muted">
              We couldn&apos;t find a shipment with tracking number &ldquo;{query}&rdquo;.
              <br />
              Please double-check and try again.
            </p>
          </div>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          {/* Status Header */}
          <Card className="bg-brand-gradient-light">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-foreground">
                    {result.trackingNumber}
                  </h2>
                  <Badge variant={getStatusColor(result.status) as "success" | "warning" | "error" | "info" | "primary"}>
                    {getStatusLabel(result.status)}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-foreground-muted">
                  {result.origin} → {result.destination} via {result.partnerName}
                </p>
              </div>
              <Link href={`/shipments/${result.id}`}>
                <Button variant="secondary" size="sm">
                  Full Details <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            {/* Progress */}
            {result.status !== "cancelled" && result.status !== "returned" && (
              <div className="mt-6">
                <div className="h-3 w-full overflow-hidden rounded-full bg-white/60">
                  <div
                    className="h-full rounded-full bg-primary-500 transition-all"
                    style={{ width: `${progress[result.status]}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-foreground-muted">
                  <span>Placed</span>
                  <span>Picked Up</span>
                  <span>In Transit</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
              </div>
            )}
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Info */}
            <Card>
              <CardTitle>Delivery Info</CardTitle>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-foreground-muted" />
                  <div>
                    <span className="text-foreground-muted">From: </span>
                    <span className="text-foreground">{result.senderAddress}, {result.origin}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary-500" />
                  <div>
                    <span className="text-foreground-muted">To: </span>
                    <span className="text-foreground">{result.receiverAddress}, {result.destination}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-foreground-muted" />
                  <div>
                    <span className="text-foreground-muted">Receiver: </span>
                    <span className="text-foreground">{result.receiverName}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-foreground-muted" />
                  <div>
                    <span className="text-foreground-muted">Est. Delivery: </span>
                    <span className="font-medium text-foreground">
                      {new Date(result.estimatedDelivery).toLocaleDateString("en-NG", { dateStyle: "medium" })}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-foreground-muted" />
                  <div>
                    <span className="text-foreground-muted">Cost: </span>
                    <span className="font-bold text-primary-500">{formatCurrency(result.cost)}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Timeline */}
            <Card>
              <CardTitle>Timeline</CardTitle>
              <div className="mt-4">
                {result.timeline.map((event, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`h-2.5 w-2.5 rounded-full ${
                          i === result.timeline.length - 1
                            ? "bg-primary-500 ring-4 ring-primary-100"
                            : "bg-primary-300"
                        }`}
                      />
                      {i < result.timeline.length - 1 && <div className="w-0.5 flex-1 bg-primary-200" />}
                    </div>
                    <div className={`pb-6 ${i === result.timeline.length - 1 ? "pb-0" : ""}`}>
                      <p className="text-sm font-medium text-foreground">{event.status}</p>
                      <p className="text-xs text-foreground-muted">
                        {event.location} · {new Date(event.timestamp).toLocaleString("en-NG", { dateStyle: "short", timeStyle: "short" })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl space-y-6 p-6 text-center text-foreground-muted">Loading…</div>}>
      <TrackingContent />
    </Suspense>
  );
}
