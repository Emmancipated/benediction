"use client";

import Link from "next/link";
import { ArrowLeft, Gift, Star, TrendingUp, Trophy } from "lucide-react";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { rewardsData, formatCurrency } from "@/lib/mock-data";

export default function RewardsPage() {
  const { points, tier, nextTier, pointsToNextTier, totalEarned, totalRedeemed, tierBenefits, history, availableRewards } = rewardsData;
  const progressPercent = ((5000 - pointsToNextTier) / 5000) * 100;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/account" className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-foreground">Rewards & Loyalty</h1>
          <p className="mt-1 text-sm text-foreground-muted">Earn points on every shipment. Redeem for discounts and perks.</p>
        </div>
      </div>

      {/* Points Overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-brand-gradient-light sm:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-foreground-muted">Available Points</p>
              <p className="mt-1 text-4xl font-bold text-primary-500">{points.toLocaleString()}</p>
              <div className="mt-4 flex gap-6">
                <div>
                  <p className="text-xs text-foreground-muted">Total Earned</p>
                  <p className="text-sm font-semibold text-foreground">{totalEarned.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground-muted">Total Redeemed</p>
                  <p className="text-sm font-semibold text-foreground">{totalRedeemed.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <Trophy className="h-10 w-10 text-primary-400" />
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
              <Star className="h-7 w-7 text-primary-500" />
            </div>
            <p className="mt-3 font-[family-name:var(--font-poppins)] text-xl font-bold text-primary-500">{tier}</p>
            <p className="text-xs text-foreground-muted">Current Tier</p>
            <div className="mt-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-primary-100">
                <div className="h-full rounded-full bg-primary-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="mt-1 text-[10px] text-foreground-muted">{pointsToNextTier} pts to {nextTier}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tier Benefits */}
      <Card>
        <CardTitle>Your {tier} Benefits</CardTitle>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {tierBenefits[tier].map((benefit, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-primary-500">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <span className="text-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Available Rewards */}
      <Card>
        <CardTitle>Redeem Points</CardTitle>
        <CardDescription>Exchange your points for rewards</CardDescription>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {availableRewards.map((reward) => (
            <div key={reward.id} className="rounded-lg border border-border p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">{reward.name}</p>
                  <p className="mt-1 text-xs text-foreground-muted">{reward.description}</p>
                </div>
                <Gift className="h-5 w-5 text-primary-400" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-primary-500">{reward.points} pts</span>
                <Button
                  size="sm"
                  variant={points >= reward.points ? "primary" : "secondary"}
                  disabled={points < reward.points}
                  onClick={() => alert(`Redeemed: ${reward.name} (Demo)`)}
                >
                  Redeem
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Points History */}
      <Card padding="none">
        <div className="border-b border-border px-6 py-4">
          <CardTitle>Points History</CardTitle>
        </div>
        <div className="divide-y divide-border">
          {history.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-6 py-3.5">
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${item.type === "earned" ? "bg-success-light text-green-600" : "bg-primary-100 text-primary-600"}`}>
                  {item.type === "earned" ? <TrendingUp className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{item.description}</p>
                  <p className="text-xs text-foreground-muted">{new Date(item.date).toLocaleDateString("en-NG", { dateStyle: "medium" })}</p>
                </div>
              </div>
              <span className={`text-sm font-bold ${item.points > 0 ? "text-green-600" : "text-primary-500"}`}>
                {item.points > 0 ? "+" : ""}{item.points}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
