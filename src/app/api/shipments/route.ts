import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";
import { calculatePrice } from "@/lib/pricing";

function nextTrackingNumber(seq: number) {
  return `BND-2026-${String(seq).padStart(5, "0")}`;
}

export async function GET(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  const status = request.nextUrl.searchParams.get("status");

  try {
    const where = userId ? { userId } : {};
    const shipments = await prisma.shipment.findMany({
      where: status ? { ...where, status } : where,
      orderBy: { createdAt: "desc" },
      include: { partner: true },
    });

    const list = shipments.map((s) => ({
      id: s.id,
      trackingNumber: s.trackingNumber,
      status: s.status,
      senderName: s.senderName,
      senderPhone: s.senderPhone,
      senderAddress: s.senderAddress,
      receiverName: s.receiverName,
      receiverPhone: s.receiverPhone,
      receiverAddress: s.receiverAddress,
      origin: s.origin,
      destination: s.destination,
      partnerId: s.partnerId,
      partnerName: s.partnerName,
      weight: s.weight,
      description: s.description,
      cost: s.cost,
      insurance: s.insurance,
      createdAt: s.createdAt.toISOString(),
      estimatedDelivery: s.estimatedDelivery?.toISOString() ?? null,
      timeline: Array.isArray(s.timeline) ? s.timeline : [],
    }));

    return NextResponse.json(list);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to list shipments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userId = getOptionalUserId(request.headers);

    const {
      senderName,
      senderPhone,
      senderAddress,
      receiverName,
      receiverPhone,
      receiverAddress,
      origin,
      destination,
      partnerId,
      weight,
      description,
      isExpress,
      insuranceValue,
    } = body;

    if (
      !senderName ||
      !receiverName ||
      !receiverAddress ||
      !origin ||
      !destination ||
      !partnerId ||
      !weight
    ) {
      return NextResponse.json(
        { error: "Missing required fields for shipment" },
        { status: 400 }
      );
    }

    const partner = await prisma.partner.findUnique({
      where: { id: partnerId },
    });
    if (!partner) {
      return NextResponse.json(
        { error: "Invalid partner" },
        { status: 400 }
      );
    }

    const price = calculatePrice(
      partner,
      origin,
      destination,
      Number(weight),
      Boolean(isExpress),
      Number(insuranceValue) || 0
    );
    if (!price) {
      return NextResponse.json(
        { error: "Could not calculate price for this route" },
        { status: 400 }
      );
    }

    const count = await prisma.shipment.count();
    const trackingNumber = nextTrackingNumber(count + 1);
    const estDelivery = new Date();
    estDelivery.setDate(estDelivery.getDate() + partner.avgDeliveryDays);

    const timeline = [
      {
        status: "Order placed",
        location: origin,
        timestamp: new Date().toISOString(),
        description: "Shipment order created - awaiting pickup",
      },
    ];

    const shipment = await prisma.shipment.create({
      data: {
        trackingNumber,
        status: "pending",
        senderName: String(senderName),
        senderPhone: String(senderPhone ?? ""),
        senderAddress: String(senderAddress ?? ""),
        receiverName: String(receiverName),
        receiverPhone: String(receiverPhone ?? ""),
        receiverAddress: String(receiverAddress),
        origin,
        destination,
        partnerId,
        partnerName: partner.name,
        weight: Number(weight),
        description: String(description ?? "Package"),
        cost: price.total,
        insurance: price.insuranceCharge,
        estimatedDelivery: estDelivery,
        timeline: timeline as object,
        userId: userId ?? undefined,
      },
      include: { partner: true },
    });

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
      { error: "Failed to create shipment" },
      { status: 500 }
    );
  }
}
