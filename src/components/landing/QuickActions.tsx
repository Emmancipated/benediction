import Link from "next/link";
import { Package, TrendingUp, Users, MapPin } from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

const actions = [
  {
    icon: Package,
    title: "Track Shipment",
    description: "Real-time tracking of your packages",
    href: "/tracking",
    color: "text-primary-500",
    bg: "bg-primary-50",
  },
  {
    icon: TrendingUp,
    title: "Get Pricing",
    description: "Instant quotes based on your needs",
    href: "/shipments/new",
    color: "text-accent-600",
    bg: "bg-accent-50",
  },
  {
    icon: Users,
    title: "Find Partners",
    description: "Connect with verified delivery partners",
    href: "/integrations",
    color: "text-primary-500",
    bg: "bg-primary-50",
  },
  {
    icon: MapPin,
    title: "Book Pickup",
    description: "Schedule a pickup at your convenience",
    href: "/pickups",
    color: "text-accent-600",
    bg: "bg-accent-50",
  },
];

export default function QuickActions() {
  return (
    <section className="border-t border-border bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="font-(family-name:--font-poppins) text-3xl font-bold text-foreground sm:text-4xl">
            Get Started in Seconds
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            Access all core features without complex onboarding
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href}>
                <Card hover className="h-full transition-shadow hover:shadow-lg hover:border-primary-200">
                  <CardHeader>
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${action.bg} ${action.color}`}>
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <CardTitle className="text-xl">{action.title}</CardTitle>
                  </CardHeader>
                  <CardDescription className="text-base">{action.description}</CardDescription>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
