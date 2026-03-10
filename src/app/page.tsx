import Image from "next/image";
import Link from "next/link";
import LandingNav from "@/components/landing/LandingNav";
import QuickActions from "@/components/landing/QuickActions";
import StatsSection from "@/components/landing/StatsSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import PricingSection from "@/components/landing/PricingSection";
import LandingFooter from "@/components/landing/LandingFooter";
import { Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-(family-name:--font-inter)">
      <LandingNav />

      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="absolute inset-0 bg-brand-gradient-light" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-200/30 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-primary-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="space-y-6 text-center md:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-100 px-4 py-2 text-sm font-medium text-accent-700">
                The Future of Logistics
              </span>
              <h1 className="brand-heading font-(family-name:--font-poppins) text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Premium Logistics,{" "}
                <span className="text-brand-gradient">Simplified</span>
              </h1>
              <p className="max-w-lg text-lg text-foreground-secondary">
                Unlock unequaled business performance with real-time insights,
                automation, an expanding marketplace, and digital payments. Join
                the logistics revolution in the making.
              </p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center md:justify-start">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600 hover:shadow-lg"
                >
                  Get Started
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center rounded-full border border-border-strong bg-background px-7 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-background-secondary hover:shadow-md"
                >
                  Learn More
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-8 border-t border-border/50 pt-8 md:justify-start">
                <div>
                  <div className="font-(family-name:--font-poppins) text-2xl font-bold text-primary-500">
                    10K+
                  </div>
                  <p className="text-sm text-foreground-muted">
                    Active Shipments
                  </p>
                </div>
                <div>
                  <div className="font-(family-name:--font-poppins) text-2xl font-bold text-primary-500">
                    500+
                  </div>
                  <p className="text-sm text-foreground-muted">Partners</p>
                </div>
                <div>
                  <div className="font-(family-name:--font-poppins) text-2xl font-bold text-primary-500">
                    99.9%
                  </div>
                  <p className="text-sm text-foreground-muted">On-Time Rate</p>
                </div>
              </div>
            </div>
            {/* <div className="relative hidden md:flex md:items-center md:justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary-200/30 via-accent-100/20 to-primary-200/30 blur-3xl" />
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-2xl bg-primary-200/20 blur-2xl" />
                  <div className="relative rounded-2xl border border-border bg-background/90 p-12 shadow-xl backdrop-blur">
                    <Image
                      src="/images/logo.png"
                      alt="Benediction Logistics"
                      width={280}
                      height={280}
                      className="rounded-xl"
                      priority
                    />
                  </div>
                </div>
                <div className="absolute -left-4 top-1/4 rounded-lg border border-border bg-background p-4 shadow-lg">
                  <div className="text-xs text-foreground-muted">
                    Delivery Speed
                  </div>
                  <div className="font-(family-name:--font-poppins) text-lg font-bold text-primary-500">
                    2.5h Avg
                  </div>
                </div>
                <div className="absolute -right-4 bottom-1/4 rounded-lg border border-border bg-background p-4 shadow-lg">
                  <div className="text-xs text-foreground-muted">
                    Cost Savings
                  </div>
                  <div className="font-(family-name:--font-poppins) text-lg font-bold text-accent-600">
                    35% Less
                  </div>
                </div>
              </div>
            </div> */}
            <div className="relative h-96 md:h-full hidden md:flex items-center justify-center">
              <div className="relative w-full max-w-md h-96">
                {/* Animated gradient circles */}
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-3xl animate-pulse" />

                {/* Truck icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl" />
                    <div className="relative bg-white rounded-2xl p-12 shadow-xl">
                      <Truck
                        className="w-24 h-24 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating stats cards */}
                <div className="absolute -left-8 top-1/4 bg-white rounded-lg p-4 shadow-lg border border-border">
                  <div className="text-xs text-muted-foreground mb-1">
                    Delivery Speed
                  </div>
                  <div className="text-lg font-bold text-primary">2.5h Avg</div>
                </div>

                <div className="absolute -right-8 bottom-1/4 bg-white rounded-lg p-4 shadow-lg border border-border">
                  <div className="text-xs text-muted-foreground mb-1">
                    Cost Savings
                  </div>
                  <div className="text-lg font-bold text-accent">35% Less</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickActions />
      <StatsSection />
      <FeaturesGrid />

      {/* ── Services Section ──────────────────────────────────────────── */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            What We Offer
          </span>
          <h2 className="brand-heading mt-3 font-(family-name:--font-poppins) text-3xl text-foreground sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground-muted">
            Comprehensive logistics solutions tailored to your needs — fast,
            safe, and always on time.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Express Delivery",
              description:
                "Same-day and next-day delivery for urgent packages. Speed is our promise.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
                  />
                </svg>
              ),
            },
            {
              title: "Nationwide Shipping",
              description:
                "Reliable shipping across the country with real-time tracking at every step.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                  />
                </svg>
              ),
            },
            {
              title: "Motorcycle Dispatch",
              description:
                "Beat the traffic. Our riders navigate the city fast for urgent document and parcel delivery.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
              ),
            },
            {
              title: "Warehousing",
              description:
                "Secure storage solutions for your goods with efficient inventory management.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                  />
                </svg>
              ),
            },
            {
              title: "Package Tracking",
              description:
                "Real-time GPS tracking so you always know exactly where your delivery is.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"
                  />
                </svg>
              ),
            },
            {
              title: "Corporate Solutions",
              description:
                "Custom logistics plans for businesses of all sizes. Flexible contracts and dedicated support.",
              icon: (
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              ),
            },
          ].map((service) => (
            <div
              key={service.title}
              className="card-hover group rounded-xl border border-border bg-background p-6 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="font-(family-name:--font-poppins) text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PricingSection />

      {/* ── CTA / About ───────────────────────────────────────────────── */}
      <section id="about" className="bg-brand-gradient py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="brand-heading font-(family-name:--font-poppins) text-3xl text-white sm:text-4xl">
            Ready to Ship?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-100">
            Get a free quote in minutes. We&apos;ll handle the rest — fast,
            safe, and on time.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/shipments/new"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary-600 shadow-md transition-all hover:bg-primary-50 hover:shadow-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+2340000000000"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              Call Us
            </a>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
