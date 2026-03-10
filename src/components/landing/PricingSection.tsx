import Link from "next/link";
import { Check } from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

const plans = [
  {
    name: "Starter",
    description: "For small businesses",
    price: "29",
    features: [
      "Up to 50 shipments/month",
      "Basic tracking",
      "Email support",
      "Manual partner selection",
      "Standard analytics",
    ],
  },
  {
    name: "Professional",
    description: "For growing enterprises",
    price: "99",
    features: [
      "Up to 500 shipments/month",
      "Advanced tracking & API",
      "Priority support",
      "Automated partner matching",
      "Advanced analytics & reports",
      "Batch shipping",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large operations",
    price: "Custom",
    features: [
      "Unlimited shipments",
      "Custom API integration",
      "Dedicated support",
      "AI-powered optimization",
      "Custom analytics",
      "White-label options",
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="border-t border-border bg-background-secondary py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="font-(family-name:--font-poppins) text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground-muted">
            Choose the plan that fits your business needs
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${plan.popular ? "border-primary-300 shadow-lg md:scale-105" : ""}`}
              padding="lg"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary-500 px-4 py-1 text-sm font-medium text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className={plan.popular ? "pt-6" : ""}>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="font-(family-name:--font-poppins) text-4xl font-bold text-foreground">
                    {plan.price === "Custom" ? plan.price : `$${plan.price}`}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className="text-foreground-muted">/month</span>
                  )}
                </div>
              </CardHeader>
              <div className="space-y-6">
                <Link
                  href="/auth/signup"
                  className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                    plan.popular
                      ? "bg-primary-500 text-white shadow-sm hover:bg-primary-600 hover:shadow-md"
                      : "border border-border-strong bg-background text-foreground hover:bg-background-secondary"
                  }`}
                >
                  Get Started
                </Link>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" strokeWidth={2} />
                      <span className="text-sm text-foreground-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
