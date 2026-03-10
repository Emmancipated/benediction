"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowLeft, MapPin, Phone, Package, Clock, Shield, Copy, Check } from "lucide-react";
import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { api } from "@/lib/api-client";
import type { Shipment } from "@/lib/mock-data";
import { partners, formatCurrency, getStatusColor, getStatusLabel } from "@/lib/mock-data";

function normalizeShipment(s: Record<string, unknown>): Shipment {
  return {
    id: String(s.id),
    trackingNumber: String(s.trackingNumber),
    status: s.status as Shipment["status"],
    senderName: String(s.senderName),
    senderPhone: String(s.senderPhone),
    senderAddress: String(s.senderAddress),
    receiverName: String(s.receiverName),
    receiverPhone: String(s.receiverPhone),
    receiverAddress: String(s.receiverAddress),
    origin: String(s.origin),
    destination: String(s.destination),
    partnerId: String(s.partnerId),
    partnerName: String(s.partnerName),
    weight: Number(s.weight),
    description: String(s.description),
    cost: Number(s.cost),
    insurance: Number(s.insurance),
    createdAt: String(s.createdAt),
    estimatedDelivery: String(s.estimatedDelivery ?? ""),
    timeline: Array.isArray(s.timeline) ? (s.timeline as Shipment["timeline"]) : [],
  };
}

export default function ShipmentDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { getShipmentById, apiMode } = useAppStore();
  const [fetchedShipment, setFetchedShipment] = useState<Shipment | null | undefined>(undefined);
  const fromStore = id ? getShipmentById(id) : undefined;
  const shipment = fromStore ?? (fetchedShipment === undefined ? undefined : fetchedShipment ?? undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id || fromStore) return;
    if (apiMode) {
      api.shipments.get(id).then((s) => setFetchedShipment(normalizeShipment(s as Record<string, unknown>))).catch(() => setFetchedShipment(null));
    } else {
      setFetchedShipment(null);
    }
  }, [id, fromStore, apiMode]);

  const handleCopyTracking = () => {
    if (!shipment) return;
    navigator.clipboard.writeText(shipment.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (apiMode && fromStore === undefined && fetchedShipment === undefined) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-sm text-foreground-muted">Loading shipment…</p>
      </div>
    );
  }

  if (!shipment) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Package className="h-16 w-16 text-foreground-muted" />
        <h2 className="mt-4 text-xl font-semibold text-foreground">Shipment not found</h2>
        <p className="mt-2 text-sm text-foreground-muted">The shipment ID &ldquo;{id}&rdquo; does not exist.</p>
        <Link href="/shipments" className="mt-4 text-sm font-medium text-primary-500 hover:underline">
          ← Back to Shipments
        </Link>
      </div>
    );
  }

  const partner = partners.find((p) => p.id === shipment.partnerId);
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
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link href="/shipments" className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">
                {shipment.trackingNumber}
              </h1>
              <Badge variant={getStatusColor(shipment.status) as "success" | "warning" | "error" | "info" | "primary"}>
                {getStatusLabel(shipment.status)}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-foreground-muted">
              Created {new Date(shipment.createdAt).toLocaleDateString("en-NG", { dateStyle: "medium" })}
            </p>
          </div>
        </div>
        <button
          onClick={handleCopyTracking}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground-secondary transition-colors hover:bg-background-secondary"
        >
          {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied!" : "Copy Tracking ID"}
        </button>
      </div>

      {/* Progress Bar */}
      {shipment.status !== "cancelled" && shipment.status !== "returned" && (
        <Card>
          <div className="flex items-center justify-between text-sm">
            <span className="text-foreground-muted">Shipment Progress</span>
            <span className="font-medium text-primary-500">{progress[shipment.status]}%</span>
          </div>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-primary-100">
            <div
              className="h-full rounded-full bg-primary-500 transition-all duration-500"
              style={{ width: `${progress[shipment.status]}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-foreground-muted">
            <span>Order Placed</span>
            <span>Picked Up</span>
            <span>In Transit</span>
            <span>Out for Delivery</span>
            <span>Delivered</span>
          </div>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Sender */}
        <Card>
          <CardTitle>Sender</CardTitle>
          <div className="mt-3 space-y-2 text-sm">
            <p className="font-medium text-foreground">{shipment.senderName}</p>
            <p className="flex items-center gap-2 text-foreground-muted">
              <Phone className="h-3.5 w-3.5" /> {shipment.senderPhone}
            </p>
            <p className="flex items-center gap-2 text-foreground-muted">
              <MapPin className="h-3.5 w-3.5" /> {shipment.senderAddress}, {shipment.origin}
            </p>
          </div>
        </Card>

        {/* Receiver */}
        <Card>
          <CardTitle>Receiver</CardTitle>
          <div className="mt-3 space-y-2 text-sm">
            <p className="font-medium text-foreground">{shipment.receiverName}</p>
            <p className="flex items-center gap-2 text-foreground-muted">
              <Phone className="h-3.5 w-3.5" /> {shipment.receiverPhone}
            </p>
            <p className="flex items-center gap-2 text-foreground-muted">
              <MapPin className="h-3.5 w-3.5" /> {shipment.receiverAddress}, {shipment.destination}
            </p>
          </div>
        </Card>
      </div>

      {/* Shipment Info */}
      <Card>
        <CardTitle>Shipment Details</CardTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-foreground-muted">Partner</p>
            <p className="mt-1 text-sm font-medium text-foreground">{partner?.logo} {shipment.partnerName}</p>
          </div>
          <div>
            <p className="text-xs text-foreground-muted">Weight</p>
            <p className="mt-1 text-sm font-medium text-foreground">{shipment.weight} kg</p>
          </div>
          <div>
            <p className="text-xs text-foreground-muted">Cost</p>
            <p className="mt-1 text-sm font-bold text-primary-500">{formatCurrency(shipment.cost)}</p>
          </div>
          <div>
            <p className="text-xs text-foreground-muted">Insurance</p>
            <p className="mt-1 flex items-center gap-1 text-sm font-medium text-foreground">
              <Shield className="h-3.5 w-3.5 text-accent-500" />
              {shipment.insurance > 0 ? formatCurrency(shipment.insurance) : "None"}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-foreground-muted">Description</p>
            <p className="mt-1 text-sm text-foreground">{shipment.description}</p>
          </div>
          <div>
            <p className="text-xs text-foreground-muted">Est. Delivery</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-foreground">
              <Clock className="h-3.5 w-3.5 text-foreground-muted" />
              {new Date(shipment.estimatedDelivery).toLocaleDateString("en-NG", { dateStyle: "medium" })}
            </p>
          </div>
        </div>
      </Card>

      {/* Timeline */}
      <Card>
        <CardTitle>Tracking Timeline</CardTitle>
        <div className="mt-6">
          {shipment.timeline.map((event, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`h-3 w-3 rounded-full ${
                    i === shipment.timeline.length - 1 ? "bg-primary-500 ring-4 ring-primary-100" : "bg-primary-300"
                  }`}
                />
                {i < shipment.timeline.length - 1 && <div className="w-0.5 flex-1 bg-primary-200" />}
              </div>
              <div className={`pb-8 ${i === shipment.timeline.length - 1 ? "pb-0" : ""}`}>
                <p className="text-sm font-semibold text-foreground">{event.status}</p>
                <p className="mt-0.5 text-xs text-foreground-muted">{event.description}</p>
                <p className="mt-1 text-xs text-foreground-muted">
                  {event.location} · {new Date(event.timestamp).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
