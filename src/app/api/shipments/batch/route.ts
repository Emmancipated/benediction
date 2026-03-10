import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";
import { calculatePrice } from "@/lib/pricing";

function nextTrackingNumber(seq: number) {
  return `BND-2026-${String(seq).padStart(5, "0")}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userId = getOptionalUserId(request.headers);

    if (!Array.isArray(body.shipments) || body.shipments.length === 0) {
      return NextResponse.json(
        { error: "Expected { shipments: [...] } with at least one item" },
        { status: 400 }
      );
    }

    const count = await prisma.shipment.count();
    const partners = await prisma.partner.findMany({ where: { isActive: true } });
    const created: { id: string; trackingNumber: string }[] = [];
    let nextSeq = count + 1;

    for (const row of body.shipments) {
      const {
        senderName,
        senderPhone,
        senderAddress,
        receiverName,
        receiverPhone,
        receiverAddress,
        origin,
        destination,
        weight,
        description,
      } = row;

      if (!senderName || !receiverName || !origin || !destination || weight == null) continue;

      const w = Number(weight) || 1;
      const partner = partners.find(
        (p) => p.coverage.includes(origin) && p.coverage.includes(destination)
      );
      if (!partner) continue;

      const price = calculatePrice(partner, origin, destination, w, false, 0);
      if (!price) continue;

      const trackingNumber = nextTrackingNumber(nextSeq++);
      const estDelivery = new Date();
      estDelivery.setDate(estDelivery.getDate() + partner.avgDeliveryDays);

      const shipment = await prisma.shipment.create({
        data: {
          trackingNumber,
          status: "pending",
          senderName: String(senderName),
          senderPhone: String(senderPhone ?? ""),
          senderAddress: String(senderAddress ?? origin),
          receiverName: String(receiverName),
          receiverPhone: String(receiverPhone ?? ""),
          receiverAddress: String(receiverAddress ?? destination),
          origin,
          destination,
          partnerId: partner.id,
          partnerName: partner.name,
          weight: w,
          description: String(description ?? "Package"),
          cost: price.total,
          insurance: 0,
          estimatedDelivery: estDelivery,
          timeline: [
            {
              status: "Order placed",
              location: origin,
              timestamp: new Date().toISOString(),
              description: "Shipment order created - awaiting pickup",
            },
          ] as object,
          userId: userId ?? undefined,
        },
      });

      created.push({ id: shipment.id, trackingNumber: shipment.trackingNumber });
    }

    return NextResponse.json({ created, count: created.length });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create batch shipments" },
      { status: 500 }
    );
  }
}
