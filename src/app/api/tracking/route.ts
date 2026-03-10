import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim();
  if (!q) {
    return NextResponse.json(
      { error: "Missing query parameter: q (tracking number or shipment id)" },
      { status: 400 }
    );
  }

  try {
    const shipment = await prisma.shipment.findFirst({
      where: {
        OR: [
          { trackingNumber: { equals: q, mode: "insensitive" } },
          { id: q },
        ],
      },
      include: { partner: true },
    });

    if (!shipment) {
      return NextResponse.json({ found: false, shipment: null });
    }

    const timeline = Array.isArray(shipment.timeline) ? shipment.timeline : [];
    return NextResponse.json({
      found: true,
      shipment: {
        id: shipment.id,
        trackingNumber: shipment.trackingNumber,
        status: shipment.status,
        senderName: shipment.senderName,
        senderPhone: shipment.senderPhone,
        senderAddress: shipment.senderAddress,
        receiverName: shipment.receiverName,
        receiverPhone: shipment.receiverPhone,
        receiverAddress: shipment.receiverAddress,
        origin: shipment.origin,
        destination: shipment.destination,
        partnerId: shipment.partnerId,
        partnerName: shipment.partnerName,
        weight: shipment.weight,
        description: shipment.description,
        cost: shipment.cost,
        insurance: shipment.insurance,
        createdAt: shipment.createdAt.toISOString(),
        estimatedDelivery: shipment.estimatedDelivery?.toISOString() ?? null,
        timeline,
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to track shipment" },
      { status: 500 }
    );
  }
}
