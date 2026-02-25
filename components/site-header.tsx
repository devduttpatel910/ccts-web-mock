import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Compliance", href: "/compliance" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/digix-logo.png"
            alt="DigiX logo"
            width={42}
            height={42}
            className="rounded-lg border border-white/10"
            priority
          />
          <div className="min-w-0">
            <span className="block text-lg font-semibold text-white">DigiX</span>
            <span className="hidden text-xs text-cyan/80 md:inline">
              Decentralized Trust. Bankable Carbon Assets.
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild className="hidden sm:inline-flex">
            <Link href="/login">Operator Login</Link>
          </Button>
          <Button variant="lime" asChild>
            <Link href="/dashboard">Launch dMRV</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
