"use client";

import { useEffect } from "react";

import { isWhatsAppLink } from "@/lib/whatsapp-tracking";

export function trackWhatsAppClick() {
  if (navigator.sendBeacon("/api/bio/whatsapp-click")) return;

  void fetch("/api/bio/whatsapp-click", {
    method: "POST",
    keepalive: true,
  }).catch((error: unknown) => {
    console.error("Não foi possível registrar o clique no WhatsApp:", error);
  });
}

export function WhatsAppClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (link && isWhatsAppLink(link.href)) trackWhatsAppClick();
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
