import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SustaiNet | Solar Pump Intelligence",
  description:
    "Vendor-neutral retrofit intelligence for public solar-pump fleets in Vidarbha, Maharashtra."
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/agency", label: "Agency" },
  { href: "/farmer", label: "Farmer SMS" },
  { href: "/impact", label: "Impact" }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-field text-sm font-black text-white">
                SN
              </span>
              <span>
                <span className="block text-base font-black tracking-tight text-slateInk">
                  SustaiNet
                </span>
                <span className="block text-xs font-medium text-slate-500">Public fleet intelligence</span>
              </span>
            </Link>
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-field"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/dashboard"
              className="rounded-md bg-field px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-leaf"
            >
              Judge demo
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
