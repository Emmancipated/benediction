/**
 * Dynamic pricing engine — distance matrix & quote calculation
 * Used by API and can be extended with live distance APIs (e.g. Google Maps).
 */

export const distanceMatrix: Record<string, Record<string, number>> = {
  Lagos: { Lagos: 5, Abuja: 536, "Port Harcourt": 460, Kano: 995, Ibadan: 128, Enugu: 468, "Benin City": 312, Calabar: 560 },
  Abuja: { Lagos: 536, Abuja: 5, "Port Harcourt": 540, Kano: 405, Ibadan: 420, Enugu: 316, "Benin City": 378, Calabar: 580 },
  "Port Harcourt": { Lagos: 460, Abuja: 540, "Port Harcourt": 5, Kano: 920, Ibadan: 410, Enugu: 240, "Benin City": 260, Calabar: 152 },
  Kano: { Lagos: 995, Abuja: 405, "Port Harcourt": 920, Kano: 5, Ibadan: 820, Enugu: 620, "Benin City": 780, Calabar: 980 },
  Ibadan: { Lagos: 128, Abuja: 420, "Port Harcourt": 410, Kano: 820, Ibadan: 5, Enugu: 400, "Benin City": 240, Calabar: 500 },
  Enugu: { Lagos: 468, Abuja: 316, "Port Harcourt": 240, Kano: 620, Ibadan: 400, Enugu: 5, "Benin City": 200, Calabar: 280 },
  "Benin City": { Lagos: 312, Abuja: 378, "Port Harcourt": 260, Kano: 780, Ibadan: 240, Enugu: 200, "Benin City": 5, Calabar: 350 },
  Calabar: { Lagos: 560, Abuja: 580, "Port Harcourt": 152, Kano: 980, Ibadan: 500, Enugu: 280, "Benin City": 350, Calabar: 5 },
};

export const cities = Object.keys(distanceMatrix);

export interface PartnerPricing {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  rating: number;
  reviewCount: number;
  baseRate: number;
  ratePerKg: number;
  ratePerKm: number;
  expressMultiplier: number;
  avgDeliveryDays: number;
  coverage: string[];
  features: string[];
}

export function calculatePrice(
  partner: PartnerPricing,
  origin: string,
  destination: string,
  weight: number,
  isExpress: boolean,
  insuranceValue: number
): { basePrice: number; expressCharge: number; insuranceCharge: number; total: number } | null {
  const distance = distanceMatrix[origin]?.[destination];
  if (distance === undefined) return null;

  const basePrice = partner.baseRate + weight * partner.ratePerKg + distance * partner.ratePerKm;
  const expressCharge = isExpress ? basePrice * (partner.expressMultiplier - 1) : 0;
  const insuranceCharge = insuranceValue > 0 ? Math.round(insuranceValue * 0.02) : 0;
  const total = Math.round(basePrice + expressCharge + insuranceCharge);

  return {
    basePrice: Math.round(basePrice),
    expressCharge: Math.round(expressCharge),
    insuranceCharge,
    total,
  };
}
