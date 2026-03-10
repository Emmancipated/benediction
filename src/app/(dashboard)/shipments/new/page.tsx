"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Star, Check, Zap, Shield, ArrowRight } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Input, { Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { partners, cities, calculatePrice, formatCurrency } from "@/lib/mock-data";

type Step = "details" | "partner" | "review";

export default function NewShipmentPage() {
  const router = useRouter();
  const { addShipment, savedAddresses } = useAppStore();
  const [step, setStep] = useState<Step>("details");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weight, setWeight] = useState("");
  const [description, setDescription] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderAddress, setSenderAddress] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverAddress, setReceiverAddress] = useState("");
  const [isExpress, setIsExpress] = useState(false);
  const [insuranceValue, setInsuranceValue] = useState("");
  const [selectedPartner, setSelectedPartner] = useState("");
  const [useSavedAddress, setUseSavedAddress] = useState("");

  // Auto-fill from saved address
  const handleSavedAddress = (addressId: string) => {
    setUseSavedAddress(addressId);
    const addr = savedAddresses.find((a) => a.id === addressId);
    if (addr) {
      setSenderName(addr.contactName);
      setSenderPhone(addr.phone);
      setSenderAddress(addr.street);
      setOrigin(addr.city);
    }
  };

  // Calculate prices for all available partners
  const partnerPrices = useMemo(() => {
    if (!origin || !destination || !weight) return [];
    return partners
      .filter((p) => p.coverage.includes(origin) && p.coverage.includes(destination))
      .map((p) => {
        const price = calculatePrice(p.id, origin, destination, parseFloat(weight), isExpress, parseFloat(insuranceValue) || 0);
        return { ...p, price };
      })
      .filter((p) => p.price !== null)
      .sort((a, b) => (a.price?.total || 0) - (b.price?.total || 0));
  }, [origin, destination, weight, isExpress, insuranceValue]);

  const selectedPartnerData = partnerPrices.find((p) => p.id === selectedPartner);

  const canProceedToPartner = origin && destination && weight && senderName && receiverName && receiverAddress;
  const canProceedToReview = selectedPartner;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/shipments" className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">New Shipment</h1>
          <p className="mt-1 text-sm text-foreground-muted">Create a shipment with smart partner selection & pricing</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-3">
        {(["details", "partner", "review"] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <button
              onClick={() => {
                if (s === "details") setStep(s);
                if (s === "partner" && canProceedToPartner) setStep(s);
                if (s === "review" && canProceedToReview) setStep(s);
              }}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                step === s
                  ? "bg-primary-500 text-white"
                  : (s === "details" || (s === "partner" && canProceedToPartner) || (s === "review" && canProceedToReview))
                  ? "bg-primary-100 text-primary-600"
                  : "bg-neutral-100 text-foreground-muted"
              }`}
            >
              {i + 1}
            </button>
            <span className={`hidden text-sm font-medium sm:block ${step === s ? "text-foreground" : "text-foreground-muted"}`}>
              {s === "details" ? "Package Details" : s === "partner" ? "Choose Partner" : "Review & Ship"}
            </span>
            {i < 2 && <div className="hidden h-px w-8 bg-border sm:block" />}
          </div>
        ))}
      </div>

      {/* ── Step 1: Package Details ─────────────────────────────────── */}
      {step === "details" && (
        <div className="space-y-6">
          {/* Sender Info */}
          <Card>
            <CardTitle>Sender Information</CardTitle>
            <CardDescription>Where is the package coming from?</CardDescription>

            {savedAddresses.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-foreground-muted">Quick fill from saved address:</p>
                <div className="flex flex-wrap gap-2">
                  {savedAddresses.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => handleSavedAddress(a.id)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        useSavedAddress === a.id
                          ? "border-primary-500 bg-primary-50 text-primary-600"
                          : "border-border text-foreground-muted hover:border-primary-300"
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="Full Name" value={senderName} onChange={(e) => setSenderName(e.target.value)} placeholder="Sender's full name" />
              <Input label="Phone" value={senderPhone} onChange={(e) => setSenderPhone(e.target.value)} placeholder="+234 xxx xxx xxxx" />
              <Input label="Pickup Address" value={senderAddress} onChange={(e) => setSenderAddress(e.target.value)} placeholder="Street address" className="sm:col-span-2" />
              <Select
                label="Origin City"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                options={[{ value: "", label: "Select city" }, ...cities.map((c) => ({ value: c, label: c }))]}
              />
            </div>
          </Card>

          {/* Receiver Info */}
          <Card>
            <CardTitle>Receiver Information</CardTitle>
            <CardDescription>Where is the package going?</CardDescription>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="Full Name" value={receiverName} onChange={(e) => setReceiverName(e.target.value)} placeholder="Receiver's full name" />
              <Input label="Phone" value={receiverPhone} onChange={(e) => setReceiverPhone(e.target.value)} placeholder="+234 xxx xxx xxxx" />
              <Input label="Delivery Address" value={receiverAddress} onChange={(e) => setReceiverAddress(e.target.value)} placeholder="Street address" className="sm:col-span-2" />
              <Select
                label="Destination City"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                options={[{ value: "", label: "Select city" }, ...cities.map((c) => ({ value: c, label: c }))]}
              />
            </div>
          </Card>

          {/* Package Details */}
          <Card>
            <CardTitle>Package Details</CardTitle>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="Weight (kg)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 5.0" min="0.1" step="0.1" />
              <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What's in the package?" />
              <Input label="Declared Value for Insurance (₦)" type="number" value={insuranceValue} onChange={(e) => setInsuranceValue(e.target.value)} placeholder="0 for no insurance" min="0" hint="Insurance costs 2% of declared value" />
              <div className="flex items-end">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-background-secondary">
                  <input type="checkbox" checked={isExpress} onChange={(e) => setIsExpress(e.target.checked)} className="h-4 w-4 accent-primary-500" />
                  <div>
                    <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <Zap className="h-4 w-4 text-primary-500" /> Express Delivery
                    </span>
                    <span className="text-xs text-foreground-muted">Faster delivery with priority handling</span>
                  </div>
                </label>
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button size="lg" disabled={!canProceedToPartner} onClick={() => setStep("partner")}>
              Choose Delivery Partner <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 2: Partner Selection + Pricing ─────────────────────── */}
      {step === "partner" && (
        <div className="space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Select Delivery Partner</CardTitle>
                <CardDescription>
                  {origin} → {destination} · {weight} kg {isExpress && "· Express"}
                </CardDescription>
              </div>
              <Badge variant="primary">{partnerPrices.length} partners available</Badge>
            </div>
          </Card>

          {partnerPrices.length === 0 ? (
            <Card>
              <div className="py-8 text-center">
                <p className="text-sm text-foreground-muted">No partners available for this route. Try changing origin or destination.</p>
              </div>
            </Card>
          ) : (
            <div className="grid gap-4">
              {partnerPrices.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPartner(p.id)}
                  className={`w-full rounded-xl border-2 p-5 text-left transition-all ${
                    selectedPartner === p.id
                      ? "border-primary-500 bg-primary-50 shadow-md"
                      : "border-border bg-background hover:border-primary-200 hover:shadow-sm"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background-secondary text-2xl">
                        {p.logo}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{p.name}</span>
                          {i === 0 && (
                            <Badge variant="success" dot={false}>Best Price</Badge>
                          )}
                          {selectedPartner === p.id && <Check className="h-4 w-4 text-primary-500" />}
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-foreground-muted">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {p.rating} ({p.reviewCount})
                          </span>
                          <span>~{p.avgDeliveryDays} {p.avgDeliveryDays === 1 ? "day" : "days"}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {p.features.map((f) => (
                            <span key={f} className="rounded bg-background-secondary px-2 py-0.5 text-[10px] text-foreground-muted">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">{formatCurrency(p.price!.total)}</p>
                      <div className="mt-1 space-y-0.5 text-xs text-foreground-muted">
                        <p>Base: {formatCurrency(p.price!.basePrice)}</p>
                        {p.price!.expressCharge > 0 && <p>Express: +{formatCurrency(p.price!.expressCharge)}</p>}
                        {p.price!.insuranceCharge > 0 && (
                          <p className="flex items-center gap-1">
                            <Shield className="h-3 w-3" /> Insurance: +{formatCurrency(p.price!.insuranceCharge)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep("details")}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button size="lg" disabled={!canProceedToReview} onClick={() => setStep("review")}>
              Review Order <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 3: Review & Confirm ────────────────────────────────── */}
      {step === "review" && selectedPartnerData && (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardTitle>Sender</CardTitle>
              <div className="mt-3 space-y-1 text-sm">
                <p className="font-medium text-foreground">{senderName}</p>
                <p className="text-foreground-muted">{senderPhone}</p>
                <p className="text-foreground-muted">{senderAddress}, {origin}</p>
              </div>
            </Card>
            <Card>
              <CardTitle>Receiver</CardTitle>
              <div className="mt-3 space-y-1 text-sm">
                <p className="font-medium text-foreground">{receiverName}</p>
                <p className="text-foreground-muted">{receiverPhone}</p>
                <p className="text-foreground-muted">{receiverAddress}, {destination}</p>
              </div>
            </Card>
          </div>

          <Card>
            <CardTitle>Order Summary</CardTitle>
            <div className="mt-4 divide-y divide-border">
              <div className="flex justify-between py-3 text-sm">
                <span className="text-foreground-muted">Package</span>
                <span className="text-foreground">{description || "Package"} · {weight} kg</span>
              </div>
              <div className="flex justify-between py-3 text-sm">
                <span className="text-foreground-muted">Route</span>
                <span className="text-foreground">{origin} → {destination}</span>
              </div>
              <div className="flex justify-between py-3 text-sm">
                <span className="text-foreground-muted">Partner</span>
                <span className="font-medium text-foreground">{selectedPartnerData.name}</span>
              </div>
              <div className="flex justify-between py-3 text-sm">
                <span className="text-foreground-muted">Delivery Type</span>
                <span className="text-foreground">{isExpress ? "Express" : "Standard"}</span>
              </div>
              <div className="flex justify-between py-3 text-sm">
                <span className="text-foreground-muted">Base Price</span>
                <span className="text-foreground">{formatCurrency(selectedPartnerData.price!.basePrice)}</span>
              </div>
              {selectedPartnerData.price!.expressCharge > 0 && (
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-foreground-muted">Express Surcharge</span>
                  <span className="text-foreground">+{formatCurrency(selectedPartnerData.price!.expressCharge)}</span>
                </div>
              )}
              {selectedPartnerData.price!.insuranceCharge > 0 && (
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-foreground-muted">Insurance</span>
                  <span className="text-foreground">+{formatCurrency(selectedPartnerData.price!.insuranceCharge)}</span>
                </div>
              )}
              <div className="flex justify-between py-3">
                <span className="text-base font-semibold text-foreground">Total</span>
                <span className="text-xl font-bold text-primary-500">{formatCurrency(selectedPartnerData.price!.total)}</span>
              </div>
            </div>
          </Card>

          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep("partner")}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button
              size="lg"
              onClick={async () => {
                if (!selectedPartnerData?.price) return;
                const shipment = await addShipment({
                  status: "pending",
                  senderName,
                  senderPhone,
                  senderAddress,
                  receiverName,
                  receiverPhone,
                  receiverAddress,
                  origin,
                  destination,
                  partnerId: selectedPartnerData.id,
                  partnerName: selectedPartnerData.name,
                  weight: parseFloat(weight) || 0,
                  description: description || "Package",
                  cost: selectedPartnerData.price.total,
                  insurance: selectedPartnerData.price.insuranceCharge || 0,
                });
                router.push(`/shipments/${shipment.id}`);
              }}
            >
              Confirm & Ship <Check className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
