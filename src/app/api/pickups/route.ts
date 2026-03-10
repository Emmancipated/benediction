import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json([]);
  }
  try {
    const pickups = await prisma.pickup.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(
      pickups.map((p) => ({
        id: p.id,
        scheduledDate: p.scheduledDate,
        scheduledTime: p.scheduledTime,
        address: p.address,
        city: p.city,
        packageCount: p.packageCount,
        riderName: p.riderName ?? "Unassigned",
        riderPhone: p.riderPhone ?? "",
        status: p.status,
        qrCode: p.qrCode,
        eta: p.eta ?? "--",
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to list pickups" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json(
      { error: "User context required to schedule pickup" },
      { status: 401 }
    );
  }
  try {
    const body = await request.json();
    const { scheduledDate, scheduledTime, address, city, packageCount, notes } = body;
    if (!scheduledDate || !scheduledTime || !address || !city) {
      return NextResponse.json(
        { error: "Missing required: scheduledDate, scheduledTime, address, city" },
        { status: 400 }
      );
    }

    const qrCode = `PCK-${Date.now()}-QR`;
    const pickup = await prisma.pickup.create({
      data: {
        userId,
        scheduledDate: String(scheduledDate),
        scheduledTime: String(scheduledTime),
        address,
        city,
        packageCount: Number(packageCount) || 1,
        status: "scheduled",
        qrCode,
        eta: "--",
        notes: notes ?? null,
      },
    });
    return NextResponse.json({
      id: pickup.id,
      scheduledDate: pickup.scheduledDate,
      scheduledTime: pickup.scheduledTime,
      address: pickup.address,
      city: pickup.city,
      packageCount: pickup.packageCount,
      riderName: "Unassigned",
      riderPhone: "",
      status: pickup.status,
      qrCode: pickup.qrCode,
      eta: "--",
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create pickup" },
      { status: 500 }
    );
  }
}
