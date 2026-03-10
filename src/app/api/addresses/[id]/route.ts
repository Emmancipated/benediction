import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    const body = await request.json();
    const { label, contactName, phone, street, city, state, isDefault } = body;

    if (isDefault) {
      await prisma.savedAddress.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    const address = await prisma.savedAddress.updateMany({
      where: { id, userId },
      data: {
        ...(label != null && { label }),
        ...(contactName != null && { contactName }),
        ...(phone != null && { phone }),
        ...(street != null && { street }),
        ...(city != null && { city }),
        ...(state != null && { state }),
        ...(isDefault != null && { isDefault }),
      },
    });

    if (address.count === 0) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 });
    }

    const updated = await prisma.savedAddress.findUnique({ where: { id } });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({
      id: updated.id,
      label: updated.label,
      contactName: updated.contactName,
      phone: updated.phone,
      street: updated.street,
      city: updated.city,
      state: updated.state,
      isDefault: updated.isDefault,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to update address" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = getOptionalUserId(_request.headers);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await prisma.savedAddress.deleteMany({ where: { id, userId } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to delete address" },
      { status: 500 }
    );
  }
}
