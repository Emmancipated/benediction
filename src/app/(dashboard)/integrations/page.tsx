"use client";

import { useState } from "react";
import { MessageSquare, Smartphone, Check, Copy, ExternalLink, QrCode, Globe, Bell } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function IntegrationsPage() {
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [ussdEnabled, setUssdEnabled] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Integrations</h1>
        <p className="mt-1 text-sm text-foreground-muted">Connect with WhatsApp and USSD for seamless delivery tracking and booking.</p>
      </div>

      {/* WhatsApp Integration */}
      <Card>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100">
              <MessageSquare className="h-7 w-7 text-green-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle>WhatsApp Bot</CardTitle>
                <Badge variant={whatsappEnabled ? "success" : "neutral"}>
                  {whatsappEnabled ? "Active" : "Inactive"}
                </Badge>
              </div>
              <CardDescription>Track shipments and receive updates via WhatsApp</CardDescription>
            </div>
          </div>
          <button
            onClick={() => setWhatsappEnabled(!whatsappEnabled)}
            className={`h-6 w-11 rounded-full p-0.5 transition-colors ${whatsappEnabled ? "bg-green-500" : "bg-neutral-300"}`}
          >
            <div className={`h-5 w-5 rounded-full bg-white transition-transform ${whatsappEnabled ? "translate-x-5" : ""}`} />
          </button>
        </div>

        {whatsappEnabled && (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">WhatsApp Bot Number</p>
              <div className="mt-2 flex items-center gap-3">
                <code className="flex-1 rounded-lg bg-white px-4 py-2 text-lg font-bold text-green-700">+234 900 BND 0000</code>
                <button
                  onClick={() => handleCopy("+234 900 263 0000", "whatsapp")}
                  className="rounded-lg border border-green-300 p-2 text-green-600 hover:bg-green-100"
                >
                  {copied === "whatsapp" ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-foreground">Available Commands</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { command: "TRACK <tracking-id>", description: "Track a shipment in real-time" },
                  { command: "BOOK", description: "Start a new delivery booking" },
                  { command: "STATUS", description: "View all active shipments" },
                  { command: "HISTORY", description: "View recent delivery history" },
                  { command: "PICKUP", description: "Schedule a pickup" },
                  { command: "HELP", description: "View all available commands" },
                ].map((cmd) => (
                  <div key={cmd.command} className="rounded-lg border border-border p-3">
                    <code className="text-sm font-bold text-primary-600">{cmd.command}</code>
                    <p className="mt-0.5 text-xs text-foreground-muted">{cmd.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-foreground">Notification Settings</p>
              <div className="space-y-2">
                {[
                  { label: "Shipment picked up", enabled: true },
                  { label: "In-transit updates", enabled: true },
                  { label: "Out for delivery", enabled: true },
                  { label: "Delivered confirmation", enabled: true },
                  { label: "Delivery delays", enabled: true },
                  { label: "Promotional offers", enabled: false },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between rounded-lg border border-border px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-foreground-muted" />
                      <span className="text-sm text-foreground">{n.label}</span>
                    </div>
                    <div className={`h-5 w-9 rounded-full p-0.5 ${n.enabled ? "bg-primary-500" : "bg-neutral-300"}`}>
                      <div className={`h-4 w-4 rounded-full bg-white transition-transform ${n.enabled ? "translate-x-4" : ""}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* USSD Integration */}
      <Card>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
              <Smartphone className="h-7 w-7 text-blue-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle>USSD Service</CardTitle>
                <Badge variant={ussdEnabled ? "success" : "neutral"}>
                  {ussdEnabled ? "Active" : "Inactive"}
                </Badge>
              </div>
              <CardDescription>Book and track deliveries via USSD — no internet required</CardDescription>
            </div>
          </div>
          <button
            onClick={() => setUssdEnabled(!ussdEnabled)}
            className={`h-6 w-11 rounded-full p-0.5 transition-colors ${ussdEnabled ? "bg-blue-500" : "bg-neutral-300"}`}
          >
            <div className={`h-5 w-5 rounded-full bg-white transition-transform ${ussdEnabled ? "translate-x-5" : ""}`} />
          </button>
        </div>

        {ussdEnabled && (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-800">USSD Short Code</p>
              <div className="mt-2 flex items-center gap-3">
                <code className="flex-1 rounded-lg bg-white px-4 py-2 text-lg font-bold text-blue-700">*347*263#</code>
                <button
                  onClick={() => handleCopy("*347*263#", "ussd")}
                  className="rounded-lg border border-blue-300 p-2 text-blue-600 hover:bg-blue-100"
                >
                  {copied === "ussd" ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-foreground">USSD Menu Flow</p>
              <div className="rounded-lg border border-border bg-background-secondary p-4 font-mono text-sm">
                <p className="text-foreground">Welcome to Benediction Logistics</p>
                <p className="mt-2 text-foreground-muted">1. Track Shipment</p>
                <p className="text-foreground-muted">2. Book Delivery</p>
                <p className="text-foreground-muted">3. Schedule Pickup</p>
                <p className="text-foreground-muted">4. Check Prices</p>
                <p className="text-foreground-muted">5. My Account</p>
                <p className="text-foreground-muted">0. Exit</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4 text-center">
                <Globe className="mx-auto h-6 w-6 text-blue-500" />
                <p className="mt-2 text-sm font-medium text-foreground">Works Offline</p>
                <p className="text-xs text-foreground-muted">No internet needed</p>
              </div>
              <div className="rounded-lg border border-border p-4 text-center">
                <Smartphone className="mx-auto h-6 w-6 text-blue-500" />
                <p className="mt-2 text-sm font-medium text-foreground">Any Phone</p>
                <p className="text-xs text-foreground-muted">Feature & smartphones</p>
              </div>
              <div className="rounded-lg border border-border p-4 text-center">
                <QrCode className="mx-auto h-6 w-6 text-blue-500" />
                <p className="mt-2 text-sm font-medium text-foreground">All Networks</p>
                <p className="text-xs text-foreground-muted">MTN, Glo, Airtel, 9mobile</p>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* API Integration hint */}
      <Card className="border-primary-200 bg-primary-50">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-500">
            <ExternalLink className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Developer API Coming Soon</p>
            <p className="mt-1 text-sm text-foreground-secondary">
              Integrate Benediction Logistics directly into your app or e-commerce platform.
              RESTful API with webhooks for real-time tracking updates.
            </p>
            <Button variant="primary" size="sm" className="mt-3" disabled>
              Join Waitlist
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
