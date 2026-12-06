"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export function NavLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  return <Link {...props} href={href} aria-current={pathname === href ? "page" : undefined} />;
}
