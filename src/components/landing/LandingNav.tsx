"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function LandingNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/images/logo.png" alt="Benediction" width={36} height={36} className="rounded" />
          <span className="font-(family-name:--font-poppins) text-base font-bold tracking-wide text-foreground sm:text-lg">
            BENEDICTION
          </span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
          <Link href="#features" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">
            Pricing
          </Link>
          <Link href="#about" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">
            About
          </Link>
          <Link href="/tracking" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">
            Track Shipment
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-500">
            Dashboard
          </Link>
        </div>

        <div className="hidden md:flex md:items-center md:gap-3">
          <Link
            href="/auth/login"
            className="rounded-full border border-border-strong bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-background-secondary"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className="rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground-muted hover:bg-background-secondary md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            <Link href="#features" className="rounded-lg py-2.5 px-3 text-sm font-medium text-foreground-muted hover:bg-background-secondary hover:text-foreground">
              Features
            </Link>
            <Link href="#pricing" className="rounded-lg py-2.5 px-3 text-sm font-medium text-foreground-muted hover:bg-background-secondary hover:text-foreground">
              Pricing
            </Link>
            <Link href="#about" className="rounded-lg py-2.5 px-3 text-sm font-medium text-foreground-muted hover:bg-background-secondary hover:text-foreground">
              About
            </Link>
            <Link href="/tracking" className="rounded-lg py-2.5 px-3 text-sm font-medium text-foreground-muted hover:bg-background-secondary hover:text-foreground">
              Track Shipment
            </Link>
            <Link href="/dashboard" className="rounded-lg py-2.5 px-3 text-sm font-medium text-foreground-muted hover:bg-background-secondary hover:text-foreground">
              Dashboard
            </Link>
            <div className="mt-3 flex gap-2 border-t border-border pt-3">
              <Link
                href="/auth/login"
                className="flex-1 rounded-full border border-border-strong bg-background py-2.5 text-center text-sm font-semibold text-foreground"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="flex-1 rounded-full bg-primary-500 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
