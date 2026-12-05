"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HomeButton() {
  const pathname = usePathname();

  // Do NOT show on homepage "/"
  if (pathname === "/") return null;

  return (
    <Link
      href="/"
    className="home-button"
    aria-label="Back to Sub4Sub Plus Tools home"
    title="Back to home"
    >
      <span className="text-xl">🏠</span>
    </Link>
  );
}
