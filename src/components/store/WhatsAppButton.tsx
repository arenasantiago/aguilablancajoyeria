"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
}

export function WhatsAppButton({
  phone = "573000000000",
  message = "Hola Águila Blanca Joyería, quisiera asesoría sobre sus piezas en plata ley 925 y 950.",
}: WhatsAppButtonProps) {
  const digits = phone.replace(/\D/g, "") || "573000000000";
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("click_whatsapp_assist", { source: "floating_button" })
      }
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#B7A18A]/50 bg-[#17191C] px-4 py-3 text-xs font-semibold tracking-wider text-[#F7F6F2] shadow-lg transition hover:border-[#B7A18A] hover:bg-[#22252A]"
      aria-label="Asesoría por WhatsApp Business"
    >
      <MessageCircle className="h-4 w-4 text-[#B7A18A]" />
      <span className="hidden sm:inline">Asesoría WhatsApp</span>
    </a>
  );
}
