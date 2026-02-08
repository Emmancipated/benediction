import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-(family-name:--font-inter)">
      {/* ── Navigation ────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Benediction Logo"
              width={44}
              height={44}
              className="rounded"
            />
            <span className="font-(family-name:--font-poppins) text-lg font-bold tracking-wide text-foreground">
              BENEDICTION
            </span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#services" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">Services</a>
            <a href="#tracking" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">Track Shipment</a>
            <a href="#about" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">About</a>
            <a href="#contact" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">Contact</a>
          </div>
          <a
            href="#quote"
            className="rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
          >
            Get a Quote
          </a>
        </div>
      </nav>

      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-gradient-light" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-200/30 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-primary-100/40 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-24 lg:flex-row lg:gap-16 lg:py-32">
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-700">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              TRUSTED SINCE 2016
            </span>
            <h1 className="brand-heading font-(family-name:--font-poppins) text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Fast & Reliable
              <span className="text-brand-gradient"> Logistics</span>
              <br />
              Delivery
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground-secondary">
              We move your packages with speed, safety, and precision.
              From local dispatch to nationwide delivery — Benediction has you covered.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600 hover:shadow-lg"
              >
                Our Services
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#tracking"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-background-secondary hover:shadow-md"
              >
                Track a Package
              </a>
            </div>
          </div>
          <div className="flex flex-1 justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-primary-500/10 blur-2xl" />
              <Image
                src="/images/logo.png"
                alt="Benediction Logistics"
                width={400}
                height={400}
                className="relative rounded-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────────────── */}
      <section className="border-y border-border bg-background-secondary">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[
            { value: "10+", label: "Years of Service" },
            { value: "50K+", label: "Deliveries Made" },
            { value: "99.5%", label: "On-Time Rate" },
            { value: "24/7", label: "Customer Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-(family-name:--font-poppins) text-3xl font-bold text-primary-500">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-foreground-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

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
            Comprehensive logistics solutions tailored to your needs — fast, safe, and always on time.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Express Delivery",
              description: "Same-day and next-day delivery for urgent packages. Speed is our promise.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              ),
            },
            {
              title: "Nationwide Shipping",
              description: "Reliable shipping across the country with real-time tracking at every step.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              ),
            },
            {
              title: "Motorcycle Dispatch",
              description: "Beat the traffic. Our riders navigate the city fast for urgent document and parcel delivery.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              ),
            },
            {
              title: "Warehousing",
              description: "Secure storage solutions for your goods with efficient inventory management.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              ),
            },
            {
              title: "Package Tracking",
              description: "Real-time GPS tracking so you always know exactly where your delivery is.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                </svg>
              ),
            },
            {
              title: "Corporate Solutions",
              description: "Custom logistics plans for businesses of all sizes. Flexible contracts and dedicated support.",
              icon: (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" />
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

      {/* ── CTA Section ───────────────────────────────────────────────── */}
      <section className="bg-brand-gradient py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="brand-heading font-(family-name:--font-poppins) text-3xl text-white sm:text-4xl">
            Ready to Ship?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-100">
            Get a free quote in minutes. We&apos;ll handle the rest — fast, safe, and on time.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary-600 shadow-md transition-all hover:bg-primary-50 hover:shadow-lg"
            >
              Get a Free Quote
            </a>
            <a
              href="tel:+2340000000000"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Design System Showcase ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            Brand Reference
          </span>
          <h2 className="brand-heading mt-3 font-(family-name:--font-poppins) text-3xl text-foreground sm:text-4xl">
            Design System
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground-muted">
            A visual reference of the brand colors, typography, and components used throughout the app.
          </p>
        </div>

        {/* Color Palette */}
        <div className="mb-16">
          <h3 className="mb-6 font-(family-name:--font-poppins) text-xl font-semibold text-foreground">
            Color Palette
          </h3>

          {/* Primary */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium text-foreground-secondary">Primary (Brand Orange)</p>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-11">
              {[
                { shade: "50", bg: "bg-primary-50" },
                { shade: "100", bg: "bg-primary-100" },
                { shade: "200", bg: "bg-primary-200" },
                { shade: "300", bg: "bg-primary-300" },
                { shade: "400", bg: "bg-primary-400" },
                { shade: "500", bg: "bg-primary-500" },
                { shade: "600", bg: "bg-primary-600" },
                { shade: "700", bg: "bg-primary-700" },
                { shade: "800", bg: "bg-primary-800" },
                { shade: "900", bg: "bg-primary-900" },
                { shade: "950", bg: "bg-primary-950" },
              ].map((c) => (
                <div key={c.shade} className="flex flex-col items-center gap-1.5">
                  <div className={`h-14 w-full rounded-lg ${c.bg} shadow-sm ring-1 ring-black/5`} />
                  <span className="text-xs text-foreground-muted">{c.shade}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Neutral */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium text-foreground-secondary">Neutral (Warm Grays)</p>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-11">
              {[
                { shade: "50", bg: "bg-neutral-50" },
                { shade: "100", bg: "bg-neutral-100" },
                { shade: "200", bg: "bg-neutral-200" },
                { shade: "300", bg: "bg-neutral-300" },
                { shade: "400", bg: "bg-neutral-400" },
                { shade: "500", bg: "bg-neutral-500" },
                { shade: "600", bg: "bg-neutral-600" },
                { shade: "700", bg: "bg-neutral-700" },
                { shade: "800", bg: "bg-neutral-800" },
                { shade: "900", bg: "bg-neutral-900" },
                { shade: "950", bg: "bg-neutral-950" },
              ].map((c) => (
                <div key={c.shade} className="flex flex-col items-center gap-1.5">
                  <div className={`h-14 w-full rounded-lg ${c.bg} shadow-sm ring-1 ring-black/5`} />
                  <span className="text-xs text-foreground-muted">{c.shade}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Accent */}
          <div>
            <p className="mb-3 text-sm font-medium text-foreground-secondary">Accent (Teal)</p>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-11">
              {[
                { shade: "50", bg: "bg-accent-50" },
                { shade: "100", bg: "bg-accent-100" },
                { shade: "200", bg: "bg-accent-200" },
                { shade: "300", bg: "bg-accent-300" },
                { shade: "400", bg: "bg-accent-400" },
                { shade: "500", bg: "bg-accent-500" },
                { shade: "600", bg: "bg-accent-600" },
                { shade: "700", bg: "bg-accent-700" },
                { shade: "800", bg: "bg-accent-800" },
                { shade: "900", bg: "bg-accent-900" },
                { shade: "950", bg: "bg-accent-950" },
              ].map((c) => (
                <div key={c.shade} className="flex flex-col items-center gap-1.5">
                  <div className={`h-14 w-full rounded-lg ${c.bg} shadow-sm ring-1 ring-black/5`} />
                  <span className="text-xs text-foreground-muted">{c.shade}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="mb-16">
          <h3 className="mb-6 font-(family-name:--font-poppins) text-xl font-semibold text-foreground">
            Typography
          </h3>
          <div className="space-y-6 rounded-xl border border-border bg-background-secondary p-8">
            <div>
              <span className="text-xs font-medium text-foreground-muted">Poppins — Headings / Brand</span>
              <p className="brand-heading mt-1 font-(family-name:--font-poppins) text-4xl text-foreground">
                LOGISTICS BY BENEDICTION
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-foreground-muted">Poppins — Subheading</span>
              <p className="brand-subheading mt-1 font-(family-name:--font-poppins) text-2xl text-foreground">
                Fast & Reliable Delivery Since 2016
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-foreground-muted">Inter — Body Text</span>
              <p className="mt-1 text-base leading-relaxed text-foreground-secondary">
                We move your packages with speed, safety, and precision. From local dispatch to nationwide delivery,
                Benediction Logistics is your trusted partner for all shipping and courier needs. Our fleet of dedicated
                riders and drivers ensures every delivery arrives on time, every time.
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-foreground-muted">Font Scale</span>
              <div className="mt-2 space-y-2">
                <p className="font-(family-name:--font-poppins) text-5xl font-bold text-foreground">Heading 1</p>
                <p className="font-(family-name:--font-poppins) text-4xl font-bold text-foreground">Heading 2</p>
                <p className="font-(family-name:--font-poppins) text-3xl font-semibold text-foreground">Heading 3</p>
                <p className="font-(family-name:--font-poppins) text-2xl font-semibold text-foreground">Heading 4</p>
                <p className="font-(family-name:--font-poppins) text-xl font-medium text-foreground">Heading 5</p>
                <p className="text-base text-foreground-secondary">Body — Regular paragraph text in Inter.</p>
                <p className="text-sm text-foreground-muted">Small — Secondary information and labels.</p>
                <p className="text-xs text-foreground-muted">Extra Small — Captions and metadata.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Button Showcase */}
        <div className="mb-16">
          <h3 className="mb-6 font-(family-name:--font-poppins) text-xl font-semibold text-foreground">
            Buttons
          </h3>
          <div className="flex flex-wrap gap-4 rounded-xl border border-border bg-background-secondary p-8">
            {/* Primary */}
            <button className="rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md">
              Primary
            </button>
            {/* Secondary */}
            <button className="rounded-full border border-border-strong bg-background px-6 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-background-secondary hover:shadow-md">
              Secondary
            </button>
            {/* Ghost */}
            <button className="rounded-full px-6 py-2.5 text-sm font-semibold text-primary-500 transition-all hover:bg-primary-50">
              Ghost
            </button>
            {/* Accent */}
            <button className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-600 hover:shadow-md">
              Accent
            </button>
            {/* Danger */}
            <button className="rounded-full bg-error px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md">
              Danger
            </button>
            {/* Disabled */}
            <button className="cursor-not-allowed rounded-full bg-neutral-200 px-6 py-2.5 text-sm font-semibold text-neutral-400" disabled>
              Disabled
            </button>
          </div>
        </div>

        {/* Component Samples */}
        <div>
          <h3 className="mb-6 font-(family-name:--font-poppins) text-xl font-semibold text-foreground">
            Component Samples
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Card */}
            <div className="card-hover rounded-xl border border-border bg-background p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-(family-name:--font-poppins) font-semibold text-foreground">Shipment #BND-4821</p>
                  <p className="text-xs text-foreground-muted">In Transit — Lagos to Abuja</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-primary-100">
                  <div className="h-full w-3/4 rounded-full bg-primary-500 transition-all" />
                </div>
                <p className="mt-2 text-xs text-foreground-muted">75% complete — Estimated arrival: 2 hours</p>
              </div>
            </div>

            {/* Alert / Badge showcase */}
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-6 shadow-sm">
              <p className="font-(family-name:--font-poppins) font-semibold text-foreground">Status Badges</p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-light px-3 py-1 text-xs font-medium text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Delivered
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" /> In Transit
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-light px-3 py-1 text-xs font-medium text-warning-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning" /> Pending
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-error-light px-3 py-1 text-xs font-medium text-error">
                  <span className="h-1.5 w-1.5 rounded-full bg-error" /> Cancelled
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-info-light px-3 py-1 text-xs font-medium text-info">
                  <span className="h-1.5 w-1.5 rounded-full bg-info" /> Processing
                </span>
              </div>
              <p className="font-(family-name:--font-poppins) font-semibold text-foreground">Alerts</p>
              <div className="rounded-lg border border-primary-200 bg-primary-50 p-3 text-sm text-primary-800">
                Your shipment has been picked up and is on its way.
              </div>
              <div className="rounded-lg border border-green-200 bg-success-light p-3 text-sm text-green-800">
                Package delivered successfully!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-neutral-950 text-neutral-300">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  alt="Benediction Logo"
                  width={40}
                  height={40}
                  className="rounded brightness-110"
                />
                <span className="font-(family-name:--font-poppins) text-lg font-bold tracking-wide text-white">
                  BENEDICTION
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                Fast, reliable logistics and delivery services. Trusted since 2016.
              </p>
            </div>
            <div>
              <h4 className="font-(family-name:--font-poppins) text-sm font-semibold uppercase tracking-wider text-white">
                Services
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#" className="transition-colors hover:text-primary-400">Express Delivery</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Nationwide Shipping</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Motorcycle Dispatch</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Warehousing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-(family-name:--font-poppins) text-sm font-semibold uppercase tracking-wider text-white">
                Company
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#" className="transition-colors hover:text-primary-400">About Us</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Careers</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Blog</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-(family-name:--font-poppins) text-sm font-semibold uppercase tracking-wider text-white">
                Support
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#" className="transition-colors hover:text-primary-400">Help Center</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Track Shipment</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Terms of Service</a></li>
                <li><a href="#" className="transition-colors hover:text-primary-400">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 sm:flex-row">
            <p className="text-sm text-neutral-500">
              &copy; {new Date().getFullYear()} Benediction Logistics. All rights reserved.
            </p>
            <p className="text-sm text-neutral-500">Since 2016</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
