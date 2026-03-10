import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";

export default function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-secondary py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Benediction"
                width={36}
                height={36}
                className="rounded"
              />
              <span className="font-(family-name:--font-poppins) text-base font-bold tracking-wide text-foreground">
                BENEDICTION
              </span>
            </div>
            <p className="mt-4 text-sm text-foreground-muted">
              Premium logistics management platform. Fast, reliable delivery since 2016.
            </p>
          </div>
          <div>
            <h3 className="font-(family-name:--font-poppins) text-sm font-semibold text-foreground">
              Product
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#features" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Tracking
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-(family-name:--font-poppins) text-sm font-semibold text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#about" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/design-system" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Design System
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-(family-name:--font-poppins) text-sm font-semibold text-foreground">
              Legal
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-sm text-foreground-muted transition-colors hover:text-primary-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-foreground-muted">
            © {year} Benediction Logistics. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm text-foreground-muted">
            Built with <Heart className="h-4 w-4 text-primary-500" /> for logistics excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
