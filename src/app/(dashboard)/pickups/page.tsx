"use client";

import { useState } from "react";
import { Truck, Plus, Clock, MapPin, QrCode, Phone, User, Package } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input, { Select } from "@/components/ui/Input";
import { useAppStore } from "@/context/AppStore";
import { getStatusColor, getStatusLabel, cities } from "@/lib/mock-data";

const TIME_SLOTS = [
  { value: "", label: "Select time" },
  { value: "9:00 AM", label: "9:00 AM - 10:00 AM" },
  { value: "10:00 AM", label: "10:00 AM - 11:00 AM" },
  { value: "11:00 AM", label: "11:00 AM - 12:00 PM" },
  { value: "1:00 PM", label: "1:00 PM - 2:00 PM" },
  { value: "2:00 PM", label: "2:00 PM - 3:00 PM" },
  { value: "3:00 PM", label: "3:00 PM - 4:00 PM" },
  { value: "4:00 PM", label: "4:00 PM - 5:00 PM" },
];

export default function PickupsPage() {
  const { pickups, addPickup } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [showQr, setShowQr] = useState<string | null>(null);
  const [form, setForm] = useState({ address: "", city: "", date: "", time: "", packageCount: "1", notes: "" });

  const handleSchedule = async () => {
    if (!form.address || !form.city || !form.date || !form.time) return;
    await addPickup({
      scheduledDate: form.date,
      scheduledTime: form.time,
      address: form.address,
      city: form.city,
      packageCount: parseInt(form.packageCount, 10) || 1,
    });
    setForm({ address: "", city: "", date: "", time: "", packageCount: "1", notes: "" });
    setShowForm(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Pickup Scheduling</h1>
          <p className="mt-1 text-sm text-foreground-muted">Schedule pickups from your location. Riders come to you.</p>
        </div>
        <Button size="md" onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4" /> Schedule Pickup
        </Button>
      </div>

      {/* Schedule Form */}
      {showForm && (
        <Card>
          <CardTitle>Schedule a New Pickup</CardTitle>
          <CardDescription>A rider will be assigned and dispatched to your location.</CardDescription>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Input
              label="Pickup Address"
              placeholder="Enter your street address"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            />
            <Select
              label="City"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
              options={[{ value: "", label: "Select city" }, ...cities.map((c) => ({ value: c, label: c }))]}
            />
            <Input
              label="Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
            <Select
              label="Time Slot"
              value={form.time}
              onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
              options={TIME_SLOTS}
            />
            <Input
              label="Number of Packages"
              type="number"
              placeholder="How many packages?"
              min={1}
              value={form.packageCount}
              onChange={(e) => setForm((f) => ({ ...f, packageCount: e.target.value }))}
            />
            <Input
              label="Special Instructions"
              placeholder="Any notes for the rider?"
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>
          <div className="mt-6 flex gap-3">
            <Button onClick={handleSchedule} disabled={!form.address || !form.city || !form.date || !form.time}>
              Schedule Pickup
            </Button>
            <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      {/* Pickups List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pickups.map((pickup) => (
          <Card key={pickup.id} hover>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{pickup.id.toUpperCase()}</p>
                  <Badge variant={getStatusColor(pickup.status) as "success" | "warning" | "info" | "primary"}>
                    {getStatusLabel(pickup.status)}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-foreground-muted">
                <Clock className="h-3.5 w-3.5" />
                {pickup.scheduledDate} at {pickup.scheduledTime}
              </div>
              <div className="flex items-center gap-2 text-foreground-muted">
                <MapPin className="h-3.5 w-3.5" />
                {pickup.address}
              </div>
              <div className="flex items-center gap-2 text-foreground-muted">
                <Package className="h-3.5 w-3.5" />
                {pickup.packageCount} package{pickup.packageCount > 1 ? "s" : ""}
              </div>
            </div>

            {/* Rider Info */}
            {pickup.status !== "scheduled" && pickup.riderName !== "Unassigned" && (
              <div className="mt-4 rounded-lg border border-border bg-background-secondary p-3">
                <p className="text-xs font-medium text-foreground-muted">Assigned Rider</p>
                <div className="mt-1 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-foreground-muted" />
                    <span className="text-sm font-medium text-foreground">{pickup.riderName}</span>
                  </div>
                  {pickup.riderPhone && (
                    <a href={`tel:${pickup.riderPhone}`} className="rounded-full bg-primary-50 p-1.5 text-primary-500 hover:bg-primary-100">
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                {pickup.eta !== "Completed" && (
                  <p className="mt-1 text-xs text-primary-500 font-medium">ETA: {pickup.eta}</p>
                )}
              </div>
            )}

            {/* QR Code */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowQr(showQr === pickup.id ? null : pickup.id)}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground-secondary hover:bg-background-secondary"
              >
                <QrCode className="h-3.5 w-3.5" />
                {showQr === pickup.id ? "Hide QR" : "Verify QR"}
              </button>
            </div>

            {showQr === pickup.id && (
              <div className="mt-3 flex flex-col items-center rounded-lg border border-border bg-white p-4">
                <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-neutral-100">
                  <QrCode className="h-16 w-16 text-neutral-400" />
                </div>
                <p className="mt-2 text-xs font-mono text-foreground-muted">{pickup.qrCode}</p>
                <p className="mt-1 text-[10px] text-foreground-muted">Rider scans this to verify pickup</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
