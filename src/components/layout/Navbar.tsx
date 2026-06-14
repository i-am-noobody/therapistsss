"use client";

import Link from "next/link";
import { Button } from "../ui/Button";

const navItems = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <Link href="/">
          <div>
            <h1 className="text-xl font-bold text-primary">
              Mindful Therapy
            </h1>

            <p className="text-xs text-muted-foreground">
              Compassion. Growth. Healing.
            </p>
          </div>
        </Link>

        <nav className="hidden gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button size="lg">
          Book Session
        </Button>
      </div>
    </header>
  );
}