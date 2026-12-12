export interface DepartmentInfo {
  code: string;
  name: string;
  cities: string[];
}

export const COLOMBIA_DEPARTMENTS: DepartmentInfo[] = [
  {
    code: "11",
    name: "Bogotá D.C.",
    cities: ["Bogotá D.C."],
  },
  {
    code: "05",
    name: "Antioquia",
    cities: ["Medellín", "Envigado", "Sabaneta", "Bello", "Itagüí", "Rionegro", "Apartadó"],
  },
  {
    code: "76",
    name: "Valle del Cauca",
    cities: ["Cali", "Palmira", "Jamundí", "Yumbo", "Buga", "Tuluá", "Cartago"],
  },
  {
    code: "08",
    name: "Atlántico",
    cities: ["Barranquilla", "Soledad", "Puerto Colombia", "Malambo"],
  },
  {
    code: "13",
    name: "Bolívar",
    cities: ["Cartagena de Indias", "Turbaco", "Magangué"],
  },
  {
    code: "68",
    name: "Santander",
    cities: ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja"],
  },
  {
    code: "25",
    name: "Cundinamarca",
    cities: ["Chía", "Cajicá", "Soacha", "Zipaquirá", "Mosquera", "Funza", "Madrid", "Fusagasugá", "Girardot"],
  },
  {
    code: "66",
    name: "Risaralda",
    cities: ["Pereira", "Dosquebradas", "Santa Rosa de Cabal"],
  },
  {
    code: "17",
    name: "Caldas",
    cities: ["Manizales", "Villamaría", "Chinchiná"],
  },
  {
    code: "63",
    name: "Quindío",
    cities: ["Armenia", "Calarcá", "Montenegro"],
  },
  {
    code: "73",
    name: "Tolima",
    cities: ["Ibagué", "Espinal", "Melgar"],
  },
  {
    code: "41",
    name: "Huila",
    cities: ["Neiva", "Pitalito", "Garzón"],
  },
  {
    code: "50",
    name: "Meta",
    cities: ["Villavicencio", "Acacías", "Granada"],
  },
  {
    code: "54",
    name: "Norte de Santander",
    cities: ["Cúcuta", "Los Patios", "Villa del Rosario", "Ocaña"],
  },
  {
    code: "47",
    name: "Magdalena",
    cities: ["Santa Marta", "Ciénaga"],
  },
  {
    code: "20",
    name: "Cesar",
    cities: ["Valledupar", "Aguachica"],
  },
  {
    code: "23",
    name: "Córdoba",
    cities: ["Montería", "Lorica", "Cereté"],
  },
  {
    code: "70",
    name: "Sucre",
    cities: ["Sincelejo", "Corozal"],
  },
  {
    code: "15",
    name: "Boyacá",
    cities: ["Tunja", "Duitama", "Sogamoso", "Villa de Leyva"],
  },
  {
    code: "52",
    name: "Nariño",
    cities: ["Pasto", "Ipiales", "Tumaco"],
  },
  {
    code: "19",
    name: "Cauca",
    cities: ["Popayán", "Santander de Quilichao"],
  },
  {
    code: "44",
    name: "La Guajira",
    cities: ["Riohacha", "Maicao"],
  },
  {
    code: "85",
    name: "Casanare",
    cities: ["Yopal", "Aguazul"],
  },
  {
    code: "18",
    name: "Caquetá",
    cities: ["Florencia"],
  },
  {
    code: "27",
    name: "Chocó",
    cities: ["Quibdó"],
  },
  {
    code: "81",
    name: "Arauca",
    cities: ["Arauca"],
  },
  {
    code: "86",
    name: "Putumayo",
    cities: ["Mocoa", "Puerto Asís"],
  },
  {
    code: "88",
    name: "San Andrés y Providencia",
    cities: ["San Andrés"],
  },
  {
    code: "91",
    name: "Amazonas",
    cities: ["Leticia"],
  },
];

const PRINCIPAL_CITIES = new Set([
  "bogotá d.c.",
  "medellín",
  "envigado",
  "sabaneta",
  "bello",
  "itagüí",
  "cali",
  "barranquilla",
  "cartagena de indias",
  "bucaramanga",
  "floridablanca",
  "pereira",
  "manizales",
  "armenia",
  "chía",
  "cajicá",
  "soacha",
]);

const SPECIAL_DEPARTMENTS = new Set([
  "san andrés y providencia",
  "amazonas",
  "chocó",
  "putumayo",
  "arauca",
  "caquetá",
]);

export type ShippingZone = "PRINCIPAL" | "INTERMEDIATE" | "SPECIAL";

export function resolveShippingZone(
  department: string,
  city: string
): ShippingZone {
  if (SPECIAL_DEPARTMENTS.has(department.trim().toLowerCase())) {
    return "SPECIAL";
  }
  if (PRINCIPAL_CITIES.has(city.trim().toLowerCase())) {
    return "PRINCIPAL";
  }
  return "INTERMEDIATE";
}

export interface ShippingConfig {
  principalCityRateCop: number;
  intermediateCityRateCop: number;
  specialZoneRateCop: number;
  freeShippingThresholdCop: number | null;
}

export function calculateShippingCop(
  department: string,
  city: string,
  netMerchandiseCop: number,
  config: ShippingConfig
): { shippingCop: number; zone: ShippingZone; isFree: boolean } {
  const zone = resolveShippingZone(department, city);
  if (
    config.freeShippingThresholdCop !== null &&
    config.freeShippingThresholdCop > 0 &&
    netMerchandiseCop >= config.freeShippingThresholdCop &&
    zone !== "SPECIAL"
  ) {
    return { shippingCop: 0, zone, isFree: true };
  }

  const rate =
    zone === "PRINCIPAL"
      ? config.principalCityRateCop
      : zone === "SPECIAL"
      ? config.specialZoneRateCop
      : config.intermediateCityRateCop;

  return { shippingCop: rate, zone, isFree: rate === 0 };
}

export const COLOMBIA_CARRIERS = [
  "Servientrega",
  "Coordinadora",
  "Interrapidísimo",
  "Envía",
  "Deprisa",
  "Mensajería Local",
] as const;

export function buildCarrierTrackingUrl(
  carrier?: string | null,
  trackingNumber?: string | null
): string | null {
  if (!carrier || !trackingNumber) return null;
  const cleanGuide = encodeURIComponent(trackingNumber.trim());
  switch (carrier.toLowerCase()) {
    case "servientrega":
      return `https://www.servientrega.com/wps/portal/rastreo-envio?guia=${cleanGuide}`;
    case "coordinadora":
      return `https://coordinadora.com/rastreo/rastreo-de-guia/detalle-de-rastreo-de-guia/?guia=${cleanGuide}`;
    case "interrapidísimo":
    case "interrapidisimo":
      return `https://www.interrapidisimo.com/sigue-tu-envio/?guia=${cleanGuide}`;
    case "envía":
    case "envia":
      return `https://envia.co/rastreo/?guia=${cleanGuide}`;
    case "deprisa":
      return `https://www.deprisa.com/Tracking/?track=${cleanGuide}`;
    default:
      return null;
  }
}
