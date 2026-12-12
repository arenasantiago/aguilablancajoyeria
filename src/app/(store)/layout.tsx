import React from "react";
import { CartProvider } from "@/components/store/CartProvider";
import { StoreHeader } from "@/components/store/StoreHeader";
import { CartDrawer } from "@/components/store/CartDrawer";
import { StoreFooter } from "@/components/store/StoreFooter";
import { ConsentBanner } from "@/components/store/ConsentBanner";
import { WhatsAppButton } from "@/components/store/WhatsAppButton";
import { getPublicStoreSettings } from "@/lib/settings";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getPublicStoreSettings();

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#17191C]">
        <StoreHeader />
        <main className="flex-1">{children}</main>
        <StoreFooter />
        <CartDrawer />
        <ConsentBanner />
        <WhatsAppButton
          phone={settings.whatsappConfig.businessNumber}
          message={settings.whatsappConfig.defaultGreeting}
        />
      </div>
    </CartProvider>
  );
}
