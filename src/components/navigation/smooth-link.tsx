"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";

function getScrollBehavior(): ScrollBehavior {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "auto";
    }
  }
  return "smooth";
}

export function smoothScrollToTop() {
  if (typeof window === "undefined") return;
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: getScrollBehavior(),
  });
}

export function smoothScrollToId(id: string) {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 80;
  const offset = headerHeight + 16;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

  window.scrollTo({
    top,
    left: 0,
    behavior: getScrollBehavior(),
  });
  return true;
}

type SmoothLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    children: React.ReactNode;
  };

export function SmoothLink({ href, onClick, ...props }: SmoothLinkProps) {
  const pathname = usePathname();
  const hrefStr = typeof href === "string" ? href : href.pathname || "/";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Preserve modifier-key clicks (new tab / download)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    // Pure same-page hash link: "#section-id"
    if (hrefStr.startsWith("#")) {
      const hashId = hrefStr.slice(1);
      if (hashId && smoothScrollToId(hashId)) {
        e.preventDefault();
        window.history.pushState(null, "", hrefStr);
      }
      return;
    }

    const [pathWithQuery = "/", hashPart] = hrefStr.split("#");
    const [targetPath = "/"] = pathWithQuery.split("?");

    if (targetPath === pathname) {
      if (hashPart) {
        if (smoothScrollToId(hashPart)) {
          e.preventDefault();
          window.history.pushState(null, "", hrefStr);
        }
        return;
      }

      // Clicking a link to the page we are already on (e.g., Footer/Header "Home" while on "/")
      if (!pathWithQuery.includes("?")) {
        e.preventDefault();
        smoothScrollToTop();
      }
    }
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
