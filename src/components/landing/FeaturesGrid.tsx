import { Zap, ShieldCheck, BarChart3, Users, Clock, Globe } from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

const features = [
  {
    icon: Zap,
    title: "Real-Time Tracking",
    description: "Live GPS tracking of all shipments with detailed ETAs and notifications",
  },
  {
    icon: ShieldCheck,
    title: "Verified Partners",
    description: "Vet every delivery partner through rigorous security and quality checks",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Deep insights into your logistics performance and cost optimization",
  },
  {
    icon: Users,
    title: "Partner Marketplace",
    description: "Connect with 500+ verified delivery and logistics partners",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Schedule pickups and deliveries on your timeline",
  },
  {
    icon: Globe,
    title: "Nationwide Coverage",
    description: "Seamless logistics across all regions with partner network",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="border-t border-border bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="font-(family-name:--font-poppins) text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Powerful Features
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground-muted">
            Everything you need to manage your logistics efficiently and cost-effectively
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Card key={i} hover className="transition-shadow hover:shadow-lg hover:border-accent-200">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
