import Card from "@/components/ui/Card";

const stats = [
  { label: "Active Deliveries", value: "10,000+", subtext: "per month" },
  { label: "Partners Network", value: "500+", subtext: "verified providers" },
  { label: "On-Time Rate", value: "99.9%", subtext: "delivery success" },
  { label: "Average Savings", value: "35%", subtext: "vs competitors" },
];

export default function StatsSection() {
  return (
    <section className="border-y border-border bg-background-secondary py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-0 bg-background/80 shadow-sm backdrop-blur">
              <div className="pt-6 pb-6 text-center">
                <div className="font-(family-name:--font-poppins) text-4xl font-bold text-primary-500">
                  {stat.value}
                </div>
                <p className="mt-1 text-sm text-foreground-muted">{stat.subtext}</p>
                <p className="mt-2 font-medium text-foreground">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
