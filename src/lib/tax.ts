/**
 * Cálculo de IVA 19% en Colombia sobre precios en enteros COP con IVA incluido.
 * Regla contable: totalConIva = subtotalBase + ivaCop (siempre exacto en enteros COP).
 */

export const COLOMBIA_IVA_RATE = 0.19;

export interface TaxBreakdown {
  subtotalBaseCop: number;
  ivaCop: number;
  totalWithIvaCop: number;
}

export function breakdownIvaIncludedCop(totalWithIvaCop: number): TaxBreakdown {
  const safeTotal = Math.max(0, Math.round(totalWithIvaCop));
  const subtotalBaseCop = Math.round(safeTotal / (1 + COLOMBIA_IVA_RATE));
  const ivaCop = safeTotal - subtotalBaseCop;
  return {
    subtotalBaseCop,
    ivaCop,
    totalWithIvaCop: safeTotal,
  };
}

export interface OrderTotalsInput {
  itemsGrossCop: number; // Suma de líneas con IVA 19% incluido
  discountCop: number; // Descuento aplicado antes del total
  shippingCop: number; // Envío en COP
}

export interface OrderTotalsOutput {
  itemsGrossCop: number;
  discountCop: number;
  netMerchandiseCop: number;
  subtotalBaseCop: number;
  ivaCop: number;
  shippingCop: number;
  totalCop: number;
}

export function calculateOrderTotalsCop(
  input: OrderTotalsInput
): OrderTotalsOutput {
  const itemsGrossCop = Math.max(0, Math.round(input.itemsGrossCop));
  const discountCop = Math.min(
    itemsGrossCop,
    Math.max(0, Math.round(input.discountCop))
  );
  const netMerchandiseCop = itemsGrossCop - discountCop;
  const { subtotalBaseCop, ivaCop } = breakdownIvaIncludedCop(netMerchandiseCop);
  const shippingCop = Math.max(0, Math.round(input.shippingCop));
  const totalCop = netMerchandiseCop + shippingCop;

  return {
    itemsGrossCop,
    discountCop,
    netMerchandiseCop,
    subtotalBaseCop,
    ivaCop,
    shippingCop,
    totalCop,
  };
}
