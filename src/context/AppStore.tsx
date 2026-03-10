"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  shipments as initialShipments,
  savedAddresses as initialAddresses,
  pickups as initialPickups,
} from "@/lib/mock-data";
import type {
  Shipment,
  SavedAddress,
  Pickup,
  PickupStatus,
  TimelineEvent,
} from "@/lib/mock-data";
import { partners } from "@/lib/mock-data";
import { api, useApi } from "@/lib/api-client";

const STORAGE_KEY = "benediction_app_state";

interface AppState {
  shipments: Shipment[];
  savedAddresses: SavedAddress[];
  pickups: Pickup[];
}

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
    timeline: Array.isArray(s.timeline) ? (s.timeline as TimelineEvent[]) : [],
  };
}

function normalizeAddress(a: Record<string, unknown>): SavedAddress {
  return {
    id: String(a.id),
    label: String(a.label),
    contactName: String(a.contactName),
    phone: String(a.phone),
    street: String(a.street),
    city: String(a.city),
    state: String(a.state),
    isDefault: Boolean(a.isDefault),
  };
}

function normalizePickup(p: Record<string, unknown>): Pickup {
  return {
    id: String(p.id),
    scheduledDate: String(p.scheduledDate),
    scheduledTime: String(p.scheduledTime),
    address: String(p.address),
    city: String(p.city),
    packageCount: Number(p.packageCount),
    riderName: String(p.riderName ?? "Unassigned"),
    riderPhone: String(p.riderPhone ?? ""),
    status: (p.status as PickupStatus) ?? "scheduled",
    qrCode: String(p.qrCode),
    eta: String(p.eta ?? "--"),
  };
}

function loadState(): AppState {
  if (typeof window === "undefined") {
    return {
      shipments: initialShipments,
      savedAddresses: initialAddresses,
      pickups: initialPickups,
    };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      return {
        shipments: parsed.shipments?.length ? parsed.shipments : initialShipments,
        savedAddresses: parsed.savedAddresses?.length ? parsed.savedAddresses : initialAddresses,
        pickups: parsed.pickups?.length ? parsed.pickups : initialPickups,
      };
    }
  } catch {
    // ignore
  }
  return {
    shipments: initialShipments,
    savedAddresses: initialAddresses,
    pickups: initialPickups,
  };
}

function nextTrackingNumber(shipments: Shipment[]): string {
  const match = /BND-2026-(\d+)/;
  let max = 0;
  for (const s of shipments) {
    const m = s.trackingNumber.match(match);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return `BND-2026-${String(max + 1).padStart(5, "0")}`;
}

interface AppStoreValue extends AppState {
  addShipment: (payload: Omit<Shipment, "id" | "trackingNumber" | "createdAt" | "timeline" | "estimatedDelivery"> & { timeline?: TimelineEvent[]; estimatedDelivery?: string }) => Promise<Shipment>;
  addShipments: (payloads: Omit<Shipment, "id" | "trackingNumber" | "createdAt" | "timeline" | "estimatedDelivery">[]) => Promise<void>;
  setSavedAddresses: (addresses: SavedAddress[] | ((prev: SavedAddress[]) => SavedAddress[])) => void;
  addPickup: (pickup: Omit<Pickup, "id" | "qrCode" | "status" | "riderName" | "riderPhone" | "eta">) => Promise<void>;
  getShipmentById: (id: string) => Shipment | undefined;
  refetchFromApi: () => Promise<void>;
  apiMode: boolean;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const apiMode = useApi();
  const [state, setState] = useState<AppState>(() => ({
    shipments: initialShipments,
    savedAddresses: initialAddresses,
    pickups: initialPickups,
  }));

  const refetchFromApi = useCallback(async () => {
    if (!apiMode) return;
    try {
      const [shipments, addresses, pickups] = await Promise.all([
        api.shipments.list(),
        api.addresses.list(),
        api.pickups.list(),
      ]);
      setState({
        shipments: Array.isArray(shipments) ? shipments.map(normalizeShipment) : [],
        savedAddresses: Array.isArray(addresses) ? addresses.map(normalizeAddress) : [],
        pickups: Array.isArray(pickups) ? pickups.map(normalizePickup) : [],
      });
    } catch (e) {
      console.error("refetchFromApi", e);
    }
  }, [apiMode]);

  useEffect(() => {
    if (apiMode) {
      refetchFromApi();
    } else {
      setState(loadState());
    }
  }, [apiMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!apiMode) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore
      }
    }
  }, [apiMode, state]);

  const addShipment = useCallback(
    async (
      payload: Omit<Shipment, "id" | "trackingNumber" | "createdAt" | "timeline" | "estimatedDelivery"> & {
        timeline?: TimelineEvent[];
        estimatedDelivery?: string;
      }
    ): Promise<Shipment> => {
      if (apiMode) {
        const res = await api.shipments.create({
          senderName: payload.senderName,
          senderPhone: payload.senderPhone,
          senderAddress: payload.senderAddress,
          receiverName: payload.receiverName,
          receiverPhone: payload.receiverPhone,
          receiverAddress: payload.receiverAddress,
          origin: payload.origin,
          destination: payload.destination,
          partnerId: payload.partnerId,
          weight: payload.weight,
          description: payload.description,
          cost: payload.cost,
          insurance: payload.insurance,
          isExpress: false,
          insuranceValue: payload.insurance,
        });
        const shipment = normalizeShipment(res as Record<string, unknown>);
        setState((prev) => ({ ...prev, shipments: [shipment, ...prev.shipments] }));
        return shipment;
      }
      const now = new Date().toISOString();
      const id = `shp_${Date.now()}`;
      const trackingNumber = nextTrackingNumber(state.shipments);
      const partner = partners.find((p) => p.id === payload.partnerId);
      const estDays = partner?.avgDeliveryDays ?? 2;
      const estDate = new Date();
      estDate.setDate(estDate.getDate() + estDays);
      const estimatedDelivery = payload.estimatedDelivery ?? estDate.toISOString();
      const timeline: TimelineEvent[] =
        payload.timeline?.length
          ? payload.timeline
          : [{ status: "Order placed", location: payload.origin, timestamp: now, description: "Shipment order created - awaiting pickup" }];
      const shipment: Shipment = {
        ...payload,
        id,
        trackingNumber,
        createdAt: now,
        estimatedDelivery,
        timeline,
      };
      setState((prev) => ({
        ...prev,
        shipments: [...prev.shipments, shipment],
      }));
      return shipment;
    },
    [apiMode, state.shipments]
  );

  const addShipments = useCallback(
    async (payloads: Omit<Shipment, "id" | "trackingNumber" | "createdAt" | "timeline" | "estimatedDelivery">[]) => {
      if (apiMode) {
        const body = payloads.map((p) => ({
          senderName: p.senderName,
          senderPhone: p.senderPhone,
          senderAddress: p.senderAddress,
          receiverName: p.receiverName,
          receiverPhone: p.receiverPhone,
          receiverAddress: p.receiverAddress,
          origin: p.origin,
          destination: p.destination,
          weight: p.weight,
          description: p.description,
        }));
        await api.shipments.batch(body);
        await refetchFromApi();
        return;
      }
      const now = new Date().toISOString();
      const nextNum = nextTrackingNumber(state.shipments);
      let num = parseInt(nextNum.replace("BND-2026-", ""), 10);
      const newOnes: Shipment[] = payloads.map((p, i) => {
        const id = `shp_${Date.now()}_${i}`;
        const trackingNumber = `BND-2026-${String(num + i).padStart(5, "0")}`;
        const partner = partners.find((x) => x.id === p.partnerId);
        const estDays = partner?.avgDeliveryDays ?? 2;
        const estDate = new Date();
        estDate.setDate(estDate.getDate() + estDays);
        return {
          ...p,
          id,
          trackingNumber,
          createdAt: now,
          estimatedDelivery: estDate.toISOString(),
          timeline: [
            { status: "Order placed", location: p.origin, timestamp: now, description: "Shipment order created - awaiting pickup" },
          ],
        };
      });
      setState((prev) => ({
        ...prev,
        shipments: [...prev.shipments, ...newOnes],
      }));
    },
    [apiMode, state.shipments, refetchFromApi]
  );

  const setSavedAddresses = useCallback(
    (arg: SavedAddress[] | ((prev: SavedAddress[]) => SavedAddress[])) => {
      setState((prev) => ({
        ...prev,
        savedAddresses: typeof arg === "function" ? arg(prev.savedAddresses) : arg,
      }));
    },
    []
  );

  const addPickup = useCallback(
    async (payload: Omit<Pickup, "id" | "qrCode" | "status" | "riderName" | "riderPhone" | "eta">) => {
      if (apiMode) {
        const res = await api.pickups.create({
          scheduledDate: payload.scheduledDate,
          scheduledTime: payload.scheduledTime,
          address: payload.address,
          city: payload.city,
          packageCount: payload.packageCount,
        });
        const pickup = normalizePickup(res as Record<string, unknown>);
        setState((prev) => ({ ...prev, pickups: [pickup, ...prev.pickups] }));
        return;
      }
      const id = `pck_${Date.now()}`;
      const pickup: Pickup = {
        ...payload,
        id,
        qrCode: `${id}-QR-VERIFY`,
        status: "scheduled" as PickupStatus,
        riderName: "Unassigned",
        riderPhone: "",
        eta: "--",
      };
      setState((prev) => ({
        ...prev,
        pickups: [pickup, ...prev.pickups],
      }));
    },
    [apiMode]
  );

  const getShipmentById = useCallback(
    (id: string): Shipment | undefined => state.shipments.find((s) => s.id === id),
    [state.shipments]
  );

  const value: AppStoreValue = {
    ...state,
    addShipment,
    addShipments,
    setSavedAddresses,
    addPickup,
    getShipmentById,
    refetchFromApi,
    apiMode,
  };

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore(): AppStoreValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}

export function useAppStoreOptional(): AppStoreValue | null {
  return useContext(AppStoreContext);
}
