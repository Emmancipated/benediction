import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json([]);
  }
  try {
    const addresses = await prisma.savedAddress.findMany({
      where: { userId },
      orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
    });
    return NextResponse.json(
      addresses.map((a) => ({
        id: a.id,
        label: a.label,
        contactName: a.contactName,
        phone: a.phone,
        street: a.street,
        city: a.city,
        state: a.state,
        isDefault: a.isDefault,
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to list addresses" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json(
      { error: "User context required to save address" },
      { status: 401 }
    );
  }
  try {
    const body = await request.json();
    const { label, contactName, phone, street, city, state, isDefault } = body;
    if (!label || !street || !city) {
      return NextResponse.json(
        { error: "Missing required: label, street, city" },
        { status: 400 }
      );
    }

    if (isDefault) {
      await prisma.savedAddress.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    const address = await prisma.savedAddress.create({
      data: {
        userId,
        label,
        contactName: contactName ?? "",
        phone: phone ?? "",
        street,
        city,
        state: state ?? "",
        isDefault: Boolean(isDefault),
      },
    });
    return NextResponse.json({
      id: address.id,
      label: address.label,
      contactName: address.contactName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      isDefault: address.isDefault,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create address" },
      { status: 500 }
    );
  }
}
