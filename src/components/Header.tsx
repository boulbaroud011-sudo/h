"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { logoutAction } from "@/app/actions";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/#collections", label: "Collections" },
  { href: "/#contact", label: "Contact" },
];

export default function Header({ admin }: { admin: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/95 backdrop-blur">
      {admin && (
        <div className="flex items-center justify-between bg-[#1c1c1a] px-4 py-2 text-xs text-white sm:px-8">
          <span>Mode administrateur active — vous pouvez modifier photos, produits et avis.</span>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="underline underline-offset-2">
              Tableau de bord
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="underline underline-offset-2">
                Deconnexion
              </button>
            </form>
          </div>
        </div>
      )}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="TCM deco" width={110} height={65} priority />
        </Link>

        <nav className="hidden items-center gap-8 text-sm tracking-wide text-foreground/80 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Menu"
        >
          <span className="h-px w-6 bg-foreground" />
          <span className="h-px w-6 bg-foreground" />
          <span className="h-px w-6 bg-foreground" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 text-sm md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
