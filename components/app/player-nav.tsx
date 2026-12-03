"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Gamepad2, Users, UserRound } from "lucide-react";
import { playerNavigation } from "@/lib/site-routes";

export function PlayerSidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="sidebar-nav" aria-label="Player navigation">
      {playerNavigation.map(({ label, href, icon: Icon }) => (
        <Link
          className={pathname === href ? "active" : ""}
          href={href}
          key={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          <Icon size={16} strokeWidth={1.8} />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function PlayerMobileNav() {
  const pathname = usePathname();
  const items = [
    { label: "Home", href: "/dashboard", icon: Home },
    { label: "Games", href: "/games", icon: Gamepad2 },
    { label: "Friends", href: "/friends", icon: Users },
    { label: "Profile", href: "/profile", icon: UserRound },
  ];
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile player navigation">
      {items.map(({ label, href, icon: Icon }) => (
        <Link
          className={pathname === href ? "active" : ""}
          href={href}
          key={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          <Icon strokeWidth={1.8} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
