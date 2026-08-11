"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * On every client-side route change: close the mobile menu (main.js only wires
 * the toggle on first load) and scroll to top so a new page starts clean.
 */
export default function HeaderScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.remove("nav-lock");
    document.getElementById("nav")?.classList.remove("open");
    document.querySelector(".nav-backdrop")?.classList.remove("open");
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
