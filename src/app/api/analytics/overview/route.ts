import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const [shipments, lastMonthShipments] = await Promise.all([
      prisma.shipment.findMany({
        where: { status: { not: "cancelled" } },
        select: { cost: true, status: true, createdAt: true, partnerName: true, origin: true, destination: true },
      }),
      prisma.shipment.findMany({
        where: {
          status: { not: "cancelled" },
          createdAt: {
            gte: new Date(new Date().setMonth(new Date().getMonth() - 1)),
            lt: new Date(new Date().setMonth(new Date().getMonth())),
          },
        },
        select: { cost: true },
      }),
    ]);

    const totalRevenue = shipments.reduce((s, x) => s + x.cost, 0);
    const lastMonthRevenue = lastMonthShipments.reduce((s, x) => s + x.cost, 0);
    const revenueChange =
      lastMonthRevenue > 0
        ? Math.round(((totalRevenue - lastMonthRevenue) / lastMonthRevenue) * 1000) / 10
        : 0;

    const delivered = shipments.filter((s) => s.status === "delivered").length;
    const pending = shipments.filter((s) =>
      ["pending", "picked_up", "in_transit", "out_for_delivery"].includes(s.status)
    ).length;
    const failed = shipments.filter((s) => s.status === "cancelled").length;
    const total = shipments.length;
    const deliveryRates = {
      successful: total ? Math.round((delivered / total) * 1000) / 10 : 0,
      pending: total ? Math.round((pending / total) * 1000) / 10 : 0,
      failed: total ? Math.round((failed / total) * 1000) / 10 : 0,
      returned: 0,
    };

    const byPartner = shipments.reduce<Record<string, { revenue: number; count: number }>>(
      (acc, s) => {
        const p = s.partnerName;
        if (!acc[p]) acc[p] = { revenue: 0, count: 0 };
        acc[p].revenue += s.cost;
        acc[p].count += 1;
        return acc;
      },
      {}
    );
    const revenueByPartner = Object.entries(byPartner).map(([partner, v]) => ({
      partner,
      revenue: v.revenue,
      shipments: v.count,
      percentage: totalRevenue ? Math.round((v.revenue / totalRevenue) * 1000) / 10 : 0,
    }));

    const byRegion = shipments.reduce<Record<string, { revenue: number; shipments: number }>>(
      (acc, s) => {
        const r = s.origin;
        if (!acc[r]) acc[r] = { revenue: 0, shipments: 0 };
        acc[r].revenue += s.cost;
        acc[r].shipments += 1;
        return acc;
      },
      {}
    );
    const revenueByRegion = Object.entries(byRegion).map(([region, v]) => ({
      region,
      revenue: v.revenue,
      shipments: v.shipments,
    }));

    return NextResponse.json({
      overview: {
        totalRevenue,
        revenueChange,
        totalShipments: shipments.length,
        shipmentsChange: 0,
        avgDeliveryTime: 1.8,
        deliveryTimeChange: -5.2,
        customerSatisfaction: 4.6,
        satisfactionChange: 2.1,
      },
      deliveryRates,
      revenueByPartner,
      revenueByRegion,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
