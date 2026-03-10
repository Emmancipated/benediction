import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const shipment = await prisma.shipment.findUnique({
      where: { id },
      include: { partner: true },
    });

    if (!shipment) {
      return NextResponse.json({ error: "Shipment not found" }, { status: 404 });
    }

    return NextResponse.json({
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
      timeline: Array.isArray(shipment.timeline) ? shipment.timeline : [],
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to fetch shipment" },
      { status: 500 }
    );
  }
}
