"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, MapPin, Phone, Star, Pencil, Trash2, Check } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import { useAppStore } from "@/context/AppStore";
import { api } from "@/lib/api-client";
import type { SavedAddress } from "@/lib/mock-data";

export default function AddressesPage() {
  const { savedAddresses: addresses, setSavedAddresses, apiMode, refetchFromApi } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ label: "", contactName: "", phone: "", street: "", city: "", state: "" });

  const handleSave = async () => {
    if (!formData.label || !formData.street || !formData.city) return;

    if (apiMode) {
      try {
        if (editingId) {
          await api.addresses.update(editingId, { ...formData, isDefault: addresses.find((a) => a.id === editingId)?.isDefault ?? false });
        } else {
          await api.addresses.create({ ...formData, isDefault: addresses.length === 0 });
        }
        await refetchFromApi();
      } catch (e) {
        console.error(e);
      }
    } else {
      if (editingId) {
        setSavedAddresses((prev) =>
          prev.map((a) => (a.id === editingId ? { ...a, ...formData } : a))
        );
      } else {
        const newAddr: SavedAddress = {
          id: `addr_${Date.now()}`,
          ...formData,
          isDefault: addresses.length === 0,
        };
        setSavedAddresses((prev) => [...prev, newAddr]);
      }
    }
    setShowForm(false);
    setEditingId(null);
    setFormData({ label: "", contactName: "", phone: "", street: "", city: "", state: "" });
  };

  const handleEdit = (addr: SavedAddress) => {
    setFormData({ label: addr.label, contactName: addr.contactName, phone: addr.phone, street: addr.street, city: addr.city, state: addr.state });
    setEditingId(addr.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (apiMode) {
      try {
        await api.addresses.delete(id);
        await refetchFromApi();
      } catch (e) {
        console.error(e);
      }
    } else {
      setSavedAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleSetDefault = async (id: string) => {
    if (apiMode) {
      try {
        await api.addresses.update(id, { isDefault: true });
        await refetchFromApi();
      } catch (e) {
        console.error(e);
      }
    } else {
      setSavedAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/account" className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Saved Addresses</h1>
            <p className="mt-1 text-sm text-foreground-muted">Manage your saved addresses for quick shipping.</p>
          </div>
        </div>
        <Button size="sm" onClick={() => { setShowForm(true); setEditingId(null); setFormData({ label: "", contactName: "", phone: "", street: "", city: "", state: "" }); }}>
          <Plus className="h-4 w-4" /> Add Address
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <Card>
          <CardTitle>{editingId ? "Edit Address" : "Add New Address"}</CardTitle>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Input label="Label" value={formData.label} onChange={(e) => setFormData({ ...formData, label: e.target.value })} placeholder="e.g. Home, Office, Warehouse" />
            <Input label="Contact Name" value={formData.contactName} onChange={(e) => setFormData({ ...formData, contactName: e.target.value })} placeholder="Full name" />
            <Input label="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+234 xxx xxx xxxx" />
            <Input label="Street Address" value={formData.street} onChange={(e) => setFormData({ ...formData, street: e.target.value })} placeholder="Street address" />
            <Input label="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder="City" />
            <Input label="State" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} placeholder="State" />
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={handleSave}>
              <Check className="h-4 w-4" /> Save Address
            </Button>
            <Button variant="ghost" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</Button>
          </div>
        </Card>
      )}

      {/* Addresses List */}
      <div className="space-y-3">
        {addresses.map((addr) => (
          <Card key={addr.id} hover>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{addr.label}</p>
                    {addr.isDefault && <Badge variant="primary" dot={false}>Default</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-foreground-secondary">{addr.contactName}</p>
                  <p className="text-sm text-foreground-muted">{addr.street}</p>
                  <p className="text-sm text-foreground-muted">{addr.city}, {addr.state}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-foreground-muted">
                    <Phone className="h-3 w-3" /> {addr.phone}
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                {!addr.isDefault && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary hover:text-primary-500"
                    title="Set as default"
                  >
                    <Star className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => handleEdit(addr)}
                  className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary hover:text-primary-500"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(addr.id)}
                  className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary hover:text-error"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {addresses.length === 0 && (
        <Card>
          <div className="flex flex-col items-center py-12 text-center">
            <MapPin className="h-12 w-12 text-foreground-muted" />
            <p className="mt-3 text-sm font-medium text-foreground">No saved addresses</p>
            <p className="mt-1 text-xs text-foreground-muted">Add your frequently used addresses for faster shipping.</p>
          </div>
        </Card>
      )}
    </div>
  );
}
