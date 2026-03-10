/**
 * API client for Benediction backend.
 * Use when NEXT_PUBLIC_USE_API=true (e.g. when DATABASE_URL is set).
 */

const BASE = "";

function headers(): HeadersInit {
  const h: HeadersInit = { "Content-Type": "application/json" };
  const uid = typeof window !== "undefined" && process.env.NEXT_PUBLIC_DEMO_USER_ID;
  if (uid) (h as Record<string, string>)["x-user-id"] = uid;
  return h;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { headers: headers() });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function patch<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function del(path: string): Promise<void> {
  const res = await fetch(`${BASE}${path}`, { method: "DELETE", headers: headers() });
  if (!res.ok) throw new Error(await res.text());
}

export const api = {
  partners: () => get<Array<Record<string, unknown>>>("/api/partners"),
  quote: (params: {
    origin: string;
    destination: string;
    weight: number;
    express?: boolean;
    insurance?: number;
    partnerId?: string;
  }) => {
    const sp = new URLSearchParams();
    sp.set("origin", params.origin);
    sp.set("destination", params.destination);
    sp.set("weight", String(params.weight));
    if (params.express) sp.set("express", "true");
    if (params.insurance) sp.set("insurance", String(params.insurance));
    if (params.partnerId) sp.set("partnerId", params.partnerId);
    return get<{ quotes: Array<Record<string, unknown>>; cities: string[] }>(
      `/api/pricing/quote?${sp}`
    );
  },
  tracking: (q: string) =>
    get<{ found: boolean; shipment: Record<string, unknown> | null }>(
      `/api/tracking?q=${encodeURIComponent(q)}`
    ),
  shipments: {
    list: (status?: string) =>
      get<Array<Record<string, unknown>>>(
        status ? `/api/shipments?status=${status}` : "/api/shipments"
      ).catch(() => []),
    create: (body: Record<string, unknown>) =>
      post<Record<string, unknown>>("/api/shipments", body),
    get: (id: string) =>
      get<Record<string, unknown>>(`/api/shipments/${id}`),
    batch: (shipments: Array<Record<string, unknown>>) =>
      post<{ created: Array<{ id: string; trackingNumber: string }>; count: number }>(
        "/api/shipments/batch",
        { shipments }
      ),
  },
  analytics: {
    overview: () =>
      get<Record<string, unknown>>("/api/analytics/overview"),
  },
  addresses: {
    list: () => get<Array<Record<string, unknown>>>("/api/addresses").catch(() => []),
    create: (body: Record<string, unknown>) =>
      post<Record<string, unknown>>("/api/addresses", body),
    update: (id: string, body: Record<string, unknown>) =>
      patch<Record<string, unknown>>(`/api/addresses/${id}`, body),
    delete: (id: string) => del(`/api/addresses/${id}`),
  },
  pickups: {
    list: () => get<Array<Record<string, unknown>>>("/api/pickups").catch(() => []),
    create: (body: Record<string, unknown>) =>
      post<Record<string, unknown>>("/api/pickups", body),
  },
  rewards: () => get<Record<string, unknown>>("/api/rewards"),
};

export function useApi(): boolean {
  return typeof window !== "undefined" && process.env.NEXT_PUBLIC_USE_API === "true";
}
