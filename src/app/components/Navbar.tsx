"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <nav className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <Link href="/" className="font-display text-xl font-extrabold">
          Zayyan Shaikh
        </Link>
        <ul className="flex gap-1 text-sm font-semibold">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={path === link.href ? "page" : undefined}
                className={`block rounded-full px-3 py-2 ${
                  path === link.href ? "bg-ink text-white" : "hover:bg-ink/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
