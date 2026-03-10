import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOptionalUserId } from "@/lib/api-auth";

const TIER_THRESHOLDS = { Bronze: 0, Silver: 1000, Gold: 5000, Platinum: 10000 };
const AVAILABLE_REWARDS = [
  { id: "rew_1", name: "₦500 Shipping Discount", points: 500, description: "Apply to your next shipment" },
  { id: "rew_2", name: "Free Express Upgrade", points: 800, description: "Upgrade any standard shipment to express" },
  { id: "rew_3", name: "Free Pickup", points: 200, description: "One free scheduled pickup from any location" },
  { id: "rew_4", name: "₦2,000 Shipping Credit", points: 1800, description: "Credit applied to your account balance" },
];

export async function GET(request: NextRequest) {
  const userId = getOptionalUserId(request.headers);
  if (!userId) {
    return NextResponse.json({
      points: 0,
      tier: "Bronze",
      nextTier: "Silver",
      pointsToNextTier: 1000,
      totalEarned: 0,
      totalRedeemed: 0,
      tierBenefits: {
        Gold: ["5% discount on all shipments", "Priority customer support", "Free insurance on orders over ₦10,000", "2x points on express delivery"],
        Platinum: ["10% discount on all shipments", "Dedicated account manager", "Free insurance on all orders", "3x points on all deliveries", "Free monthly pickup"],
      },
      history: [],
      availableRewards: AVAILABLE_REWARDS,
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { points: true, tier: true },
    });
    const entries = await prisma.rewardEntry.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 50,
    });

    const totalEarned = entries.filter((e) => e.type === "earned").reduce((s, e) => s + e.points, 0);
    const totalRedeemed = entries.filter((e) => e.type === "redeemed").reduce((s, e) => s + Math.abs(e.points), 0);
    const points = user?.points ?? 0;
    const tier = user?.tier ?? "Bronze";
    const tiers = Object.keys(TIER_THRESHOLDS) as (keyof typeof TIER_THRESHOLDS)[];
    const currentIndex = tiers.indexOf(tier as keyof typeof TIER_THRESHOLDS);
    const nextTier = currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : tier;
    const nextThreshold = TIER_THRESHOLDS[nextTier as keyof typeof TIER_THRESHOLDS] ?? 0;
    const pointsToNextTier = Math.max(0, nextThreshold - points);

    return NextResponse.json({
      points,
      tier,
      nextTier,
      pointsToNextTier,
      totalEarned,
      totalRedeemed,
      tierBenefits: {
        Gold: ["5% discount on all shipments", "Priority customer support", "Free insurance on orders over ₦10,000", "2x points on express delivery"],
        Platinum: ["10% discount on all shipments", "Dedicated account manager", "Free insurance on all orders", "3x points on all deliveries", "Free monthly pickup"],
      },
      history: entries.map((e) => ({
        id: e.id,
        description: e.description,
        points: e.points,
        type: e.type,
        date: e.date.toISOString().slice(0, 10),
      })),
      availableRewards: AVAILABLE_REWARDS,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to fetch rewards" },
      { status: 500 }
    );
  }
}
