import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { calculatePrice, cities } from "@/lib/pricing";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const origin = searchParams.get("origin") ?? "";
  const destination = searchParams.get("destination") ?? "";
  const weight = parseFloat(searchParams.get("weight") ?? "0");
  const isExpress = searchParams.get("express") === "true";
  const insuranceValue = parseFloat(searchParams.get("insurance") ?? "0");
  const partnerId = searchParams.get("partnerId"); // optional: single partner

  if (!origin || !destination || weight <= 0) {
    return NextResponse.json(
      { error: "Missing or invalid: origin, destination, weight" },
      { status: 400 }
    );
  }

  try {
    const partners = partnerId
      ? await prisma.partner.findMany({ where: { id: partnerId, isActive: true } })
      : await prisma.partner.findMany({ where: { isActive: true } });

    const quotes = [];
    for (const p of partners) {
      if (!p.coverage.includes(origin) || !p.coverage.includes(destination))
        continue;
      const price = calculatePrice(
        p,
        origin,
        destination,
        weight,
        isExpress,
        insuranceValue
      );
      if (price)
        quotes.push({
          partner: {
            id: p.id,
            name: p.name,
            shortName: p.shortName,
            logo: p.logo,
            rating: p.rating,
            reviewCount: p.reviewCount,
            avgDeliveryDays: p.avgDeliveryDays,
            features: p.features,
          },
          ...price,
        });
    }
    quotes.sort((a, b) => a.total - b.total);

    return NextResponse.json({
      origin,
      destination,
      weight,
      isExpress,
      insuranceValue,
      cities,
      quotes,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to calculate quote" },
      { status: 500 }
    );
  }
}
