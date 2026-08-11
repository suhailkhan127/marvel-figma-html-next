"use client";

import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";

const Chev = () => (
  <svg className="chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="nav__list">
      {navigation.map((item) => {
        const active = item.children
          ? pathname.startsWith(item.href)
          : pathname === item.href;

        return item.children ? (
          <li className={`nav__item has-sub${active ? " active" : ""}`} key={item.href}>
            <a href={item.href} className="nav__link">
              {item.label} <Chev />
            </a>
            <div className="nav__sub">
              {item.children.map((c) => (
                <a href={c.href} key={c.href} className={pathname === c.href ? "active" : undefined}>
                  {c.label}
                </a>
              ))}
            </div>
          </li>
        ) : (
          <li className={`nav__item${active ? " active" : ""}`} key={item.href}>
            <a href={item.href} className="nav__link">
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
