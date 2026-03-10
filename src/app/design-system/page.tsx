import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LandingNav from "@/components/landing/LandingNav";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-(family-name:--font-poppins) mb-6 text-2xl font-semibold text-foreground border-b border-border pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background font-(family-name:--font-inter)">
      <LandingNav />

      <main className="mx-auto max-w-5xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <header className="mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            Brand reference
          </span>
          <h1 className="brand-heading mt-2 font-(family-name:--font-poppins) text-3xl font-bold text-foreground sm:text-4xl">
            Design System
          </h1>
          <p className="mt-4 max-w-2xl text-foreground-muted">
            Visual reference for Benediction Logistics: colors, typography, and components. Use this page when building or reviewing UI.
          </p>
          <nav className="mt-8 flex flex-wrap gap-3">
            <a href="#colors" className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100">
              Colors
            </a>
            <a href="#typography" className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100">
              Typography
            </a>
            <a href="#buttons" className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100">
              Buttons
            </a>
            <a href="#components" className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100">
              Components
            </a>
          </nav>
        </header>

        <div className="space-y-20">
          <Section id="colors" title="Color palette">
            <p className="mb-6 text-sm text-foreground-muted">
              Use Tailwind classes like <code className="rounded bg-background-secondary px-1.5 py-0.5 text-foreground">bg-primary-500</code>,{" "}
              <code className="rounded bg-background-secondary px-1.5 py-0.5 text-foreground">text-foreground-muted</code>.
            </p>
            <div className="space-y-10">
              <div>
                <p className="mb-3 text-sm font-medium text-foreground-secondary">Primary (brand orange)</p>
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
              <div>
                <p className="mb-3 text-sm font-medium text-foreground-secondary">Neutral (warm grays)</p>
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
              <div>
                <p className="mb-3 text-sm font-medium text-foreground-secondary">Accent (teal)</p>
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
          </Section>

          <Section id="typography" title="Typography">
            <div className="space-y-8 rounded-xl border border-border bg-background-secondary p-8">
              <div>
                <span className="text-xs font-medium text-foreground-muted">Poppins — headings / brand</span>
                <p className="brand-heading mt-1 font-(family-name:--font-poppins) text-4xl text-foreground">
                  LOGISTICS BY BENEDICTION
                </p>
              </div>
              <div>
                <span className="text-xs font-medium text-foreground-muted">Poppins — subheading</span>
                <p className="brand-subheading mt-1 font-(family-name:--font-poppins) text-2xl text-foreground">
                  Fast & Reliable Delivery Since 2016
                </p>
              </div>
              <div>
                <span className="text-xs font-medium text-foreground-muted">Inter — body</span>
                <p className="mt-1 text-base leading-relaxed text-foreground-secondary">
                  We move your packages with speed, safety, and precision. From local dispatch to nationwide delivery, Benediction Logistics is your trusted partner for all shipping and courier needs.
                </p>
              </div>
              <div>
                <span className="text-xs font-medium text-foreground-muted">Scale</span>
                <div className="mt-2 space-y-2">
                  <p className="font-(family-name:--font-poppins) text-5xl font-bold text-foreground">Heading 1</p>
                  <p className="font-(family-name:--font-poppins) text-4xl font-bold text-foreground">Heading 2</p>
                  <p className="font-(family-name:--font-poppins) text-3xl font-semibold text-foreground">Heading 3</p>
                  <p className="font-(family-name:--font-poppins) text-2xl font-semibold text-foreground">Heading 4</p>
                  <p className="font-(family-name:--font-poppins) text-xl font-medium text-foreground">Heading 5</p>
                  <p className="text-base text-foreground-secondary">Body</p>
                  <p className="text-sm text-foreground-muted">Small</p>
                  <p className="text-xs text-foreground-muted">Extra small</p>
                </div>
              </div>
            </div>
          </Section>

          <Section id="buttons" title="Buttons">
            <p className="mb-6 text-sm text-foreground-muted">
              Use the <code className="rounded bg-background-secondary px-1.5 py-0.5 text-foreground">Button</code> component with variants: primary, secondary, ghost, accent, danger.
            </p>
            <div className="flex flex-wrap gap-4 rounded-xl border border-border bg-background-secondary p-8">
              <button className="rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md">
                Primary
              </button>
              <button className="rounded-full border border-border-strong bg-background px-6 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-background-secondary hover:shadow-md">
                Secondary
              </button>
              <button className="rounded-full px-6 py-2.5 text-sm font-semibold text-primary-500 transition-all hover:bg-primary-50">
                Ghost
              </button>
              <button className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-600 hover:shadow-md">
                Accent
              </button>
              <button className="rounded-full bg-error px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md">
                Danger
              </button>
              <button className="cursor-not-allowed rounded-full bg-neutral-200 px-6 py-2.5 text-sm font-semibold text-neutral-400" disabled>
                Disabled
              </button>
            </div>
          </Section>

          <Section id="components" title="Component samples">
            <p className="mb-6 text-sm text-foreground-muted">
              Cards, badges, and alerts — copy patterns from here when building screens.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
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
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-6 shadow-sm">
                <p className="font-(family-name:--font-poppins) font-semibold text-foreground">Status badges</p>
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
          </Section>
        </div>
      </main>
    </div>
  );
}
