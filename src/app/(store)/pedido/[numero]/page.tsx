import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Package } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCop } from "@/lib/format";

export const dynamic = "force-dynamic";

interface OrderPageProps {
  params: Promise<{ numero: string }>;
}

export default async function OrderConfirmationPage({
  params,
}: OrderPageProps) {
  const { numero } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber: numero },
    include: { items: true },
  });

  if (!order) notFound();

  const isPaid = order.paymentStatus === "APPROVED";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-[#C7CBD0]/50 bg-white p-8">
        <div className="text-center">
          {isPaid ? (
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
          ) : (
            <Clock className="mx-auto h-12 w-12 text-[#B7A18A]" />
          )}
          <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
            Pedido {order.orderNumber}
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold">
            {isPaid
              ? "¡Gracias por tu compra!"
              : "Tu pedido ha sido registrado"}
          </h1>
          <p className="mt-2 text-sm text-[#555B61]">
            {isPaid
              ? "Hemos confirmado tu pago con Wompi. Nuestro equipo alistará tus piezas y te enviará la guía de despacho por correo y WhatsApp."
              : "Tu pedido está pendiente de confirmación de pago por Wompi. Si pagaste por PSE, la verificación puede tardar unos minutos."}
          </p>
        </div>

        <div className="mt-8 grid gap-4 rounded-md bg-[#F7F6F2] p-4 text-xs sm:grid-cols-3">
          <div>
            <span className="text-[#555B61]">Estado del pedido</span>
            <p className="mt-1 font-semibold">{order.status}</p>
          </div>
          <div>
            <span className="text-[#555B61]">Estado de pago</span>
            <p className="mt-1 font-semibold">{order.paymentStatus}</p>
          </div>
          <div>
            <span className="text-[#555B61]">Destino</span>
            <p className="mt-1 font-semibold">
              {order.city}, {order.department}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xs font-semibold tracking-[0.16em] text-[#555B61] uppercase">
            Piezas incluidas
          </h2>
          <ul className="mt-3 divide-y divide-[#E8EEF1]">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-xs text-[#555B61]">
                    SKU: {item.sku} · Ley {item.silverPurity} ·{" "}
                    {item.sizeOrLength} · Cant: {item.quantity}
                  </p>
                </div>
                <span className="tabular-cop font-semibold">
                  {formatCop(item.lineTotalCop)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-1.5 border-t border-[#E8EEF1] pt-4 text-sm">
          <div className="flex justify-between text-xs text-[#555B61]">
            <span>Base gravable</span>
            <span className="tabular-cop">
              {formatCop(order.subtotalBaseCop)}
            </span>
          </div>
          <div className="flex justify-between text-xs text-[#555B61]">
            <span>IVA (19%)</span>
            <span className="tabular-cop">{formatCop(order.ivaCop)}</span>
          </div>
          {order.discountCop > 0 && (
            <div className="flex justify-between text-xs text-emerald-800">
              <span>Descuento ({order.couponCode})</span>
              <span className="tabular-cop">
                -{formatCop(order.discountCop)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-xs text-[#555B61]">
            <span>Envío</span>
            <span className="tabular-cop">
              {order.shippingCop === 0 ? "Gratis" : formatCop(order.shippingCop)}
            </span>
          </div>
          <div className="flex justify-between pt-2 text-base font-semibold">
            <span>Total COP</span>
            <span className="tabular-cop">{formatCop(order.totalCop)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/rastrear-pedido"
            className="inline-flex items-center gap-2 rounded-md bg-[#17191C] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#F7F6F2] uppercase"
          >
            <Package className="h-4 w-4" /> Rastrear Envío
          </Link>
          <Link
            href="/catalogo"
            className="inline-flex rounded-md border border-[#C7CBD0] px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase"
          >
            Volver al Catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}
