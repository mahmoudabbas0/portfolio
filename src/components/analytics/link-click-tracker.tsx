"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

/** Track anchor clicks without sending email addresses, phone numbers, or URL query strings. */
export function LinkClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link || !window.umami) return;

      const url = new URL(link.href, window.location.href);
      if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return;
      const kind =
        link.hasAttribute("download") || url.pathname === "/cv.pdf" ? "download" :
        url.protocol === "mailto:" ? "email" :
        url.protocol === "tel:" ? "phone" :
        url.origin === window.location.origin ? "internal" : "external";
      const destination =
        kind === "email" || kind === "phone" ? kind :
        kind === "internal" || kind === "download" ? `${url.pathname}${url.hash}` :
        `${url.hostname}${url.pathname}`;

      window.umami.track("link_click", { kind, destination });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
