import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed de Águila Blanca Joyería...");

  // 1. Usuario SUPER_ADMIN (desde variables de entorno o valor de desarrollo documentado en .env.example)
  const adminEmail = (
    process.env.ADMIN_SEED_EMAIL || "admin@aguilablancajoyeria.store"
  )
    .trim()
    .toLowerCase();
  const adminPassword =
    process.env.ADMIN_SEED_PASSWORD || "AdminDev2026!ChangeMe";
  const adminName =
    process.env.ADMIN_SEED_NAME || "Administrador Águila Blanca";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { fullName: adminName, role: "SUPER_ADMIN", isActive: true },
    create: {
      email: adminEmail,
      passwordHash,
      fullName: adminName,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });

  // 2. Categorías oficiales (6 categorías)
  const categoriesData = [
    {
      name: "Anillos",
      slug: "anillos",
      description:
        "Anillos en plata sólida ley 925 y 950: bandas minimalistas, texturizados y solitarios con guía de tallas Colombia.",
      imageUrl: "/img/06-categoria-anillos.jpeg",
      sortOrder: 1,
    },
    {
      name: "Cadenas",
      slug: "cadenas",
      description:
        "Cadenas en plata ley 925 y 950 en largos de 45, 50 y 55 cm para usar solas, en capas o con tu dije favorito.",
      imageUrl: "/img/07-categoria-cadenas.jpeg",
      sortOrder: 2,
    },
    {
      name: "Pulseras",
      slug: "pulseras",
      description:
        "Pulseras y esclavas en plata auténtica 925 y 950 con acabados pulido espejo y satinado.",
      imageUrl: "/img/08-categoria-pulseras.jpeg",
      sortOrder: 3,
    },
    {
      name: "Aretes",
      slug: "aretes",
      description:
        "Topos, argollas huggies y aretes orgánicos en plata ley 925 y 950 de uso diario y ocasiones especiales.",
      imageUrl: "/img/09-categoria-aretes.jpeg",
      sortOrder: 4,
    },
    {
      name: "Dijes",
      slug: "dijes",
      description:
        "Dijes simbólicos y medallones en plata ley 925 y 950 con diámetro pasa-cadena especificado.",
      imageUrl: "/img/10-categoria-dijes.jpeg",
      sortOrder: 5,
    },
    {
      name: "Collares",
      slug: "collares",
      description:
        "Collares con diseño central integrado en plata ley 925 y 950 listos para usar o regalar.",
      imageUrl: "/img/11-categoria-collares.jpeg",
      sortOrder: 6,
    },
  ];

  const categoryMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }

  // 3. Colecciones curadas (4 colecciones)
  const collectionsData = [
    {
      name: "Alta Pureza 950",
      slug: "alta-pureza-950",
      description:
        "Piezas seleccionadas en plata ley 950 con lustre superior y acabado artesanal.",
      imageUrl: "/img/15-macro-plata.jpeg",
      sortOrder: 1,
    },
    {
      name: "Esenciales 925",
      slug: "esenciales-925",
      description:
        "Diseños atemporales en plata ley 925 pensados para acompañarte todos los días.",
      imageUrl: "/img/12-editorial-joyeria-en-uso.jpeg",
      sortOrder: 2,
    },
    {
      name: "Para Regalar",
      slug: "para-regalar",
      description:
        "Selección curada con presentación en empaque Águila Blanca y opción de dedicatoria.",
      imageUrl: "/img/14-editorial-regalo.jpeg",
      sortOrder: 3,
    },
    {
      name: "Más Elegidos",
      slug: "mas-elegidos",
      description:
        "Las siluetas insignia de Águila Blanca Joyería en plata ley 925 y 950.",
      imageUrl: "/img/13-editorial-detalle.jpeg",
      sortOrder: 4,
    },
  ];

  const collectionMap = new Map<string, string>();
  for (const col of collectionsData) {
    const record = await prisma.collection.upsert({
      where: { slug: col.slug },
      update: col,
      create: col,
    });
    collectionMap.set(col.slug, record.id);
  }

  // 4. Catálogo inicial administrable (12 productos curados en las 6 categorías, plata 925 y 950)
  // Nota: Inventario inicial administrable desde /admin/products; precios en COP con IVA 19% incluido.
  const productsData = [
    {
      categorySlug: "anillos",
      collectionSlugs: ["alta-pureza-950", "mas-elegidos"],
      name: "Anillo Banda Satinada Ley 950",
      slug: "anillo-banda-satinada-950",
      shortDescription:
        "Banda sobria de perfil anatómico en plata sólida ley 950 con acabado satinado suave.",
      description:
        "Diseñado para uso diario o apilado minimalista. Elaborado en plata ley 950 con interior confort y acabado satinado a mano. Inventario inicial administrable desde el panel de Águila Blanca.",
      silverPurity: "950",
      finish: "Satinado / Mate",
      hasStone: false,
      dimensionsMm: "Ancho banda 4.0 mm × Espesor 1.6 mm",
      caliberMm: 1.6,
      sizeGuideType: "RINGS",
      careInstructions:
        "Limpiar con paño seco de microfibra y guardar en estuche cerrado lejos de humedad y perfumes.",
      badges: "DESTACADO,NUEVO",
      isFeatured: true,
      images: [
        { url: "/img/06-categoria-anillos.jpeg", alt: "Anillo Banda Satinada Ley 950", isPrimary: true },
        { url: "/img/15-macro-plata.jpeg", alt: "Detalle de plata sólida ley 950", isPrimary: false },
        { url: "/img/16-empaque-marca.jpeg", alt: "Empaque rígido Águila Blanca", isPrimary: false },
      ],
      variants: [
        { sku: "AB-ANI-950-001-T06", weightGrams: 4.2, sizeOrLength: "Talla 6", priceCop: 165000, stock: 5 },
        { sku: "AB-ANI-950-001-T07", weightGrams: 4.5, sizeOrLength: "Talla 7", priceCop: 165000, stock: 7 },
        { sku: "AB-ANI-950-001-T08", weightGrams: 4.8, sizeOrLength: "Talla 8", priceCop: 165000, stock: 2 },
      ],
    },
    {
      categorySlug: "anillos",
      collectionSlugs: ["esenciales-925", "para-regalar"],
      name: "Anillo Solitario Luz Blanca Ley 925",
      slug: "anillo-solitario-luz-blanca-925",
      shortDescription:
        "Anillo fino en plata ley 925 con circonia cúbica blanca de engaste biselado limpio.",
      description:
        "Silueta delicada en plata ley 925 pulido espejo que realza el brillo central sin enganches. Ideal para regalo o combinación con bandas lisas.",
      silverPurity: "925",
      finish: "Pulido espejo",
      hasStone: true,
      stoneDetails: "Circonia cúbica blanca · Engaste biselado · 4 mm",
      dimensionsMm: "Ancho banda 2.0 mm · Piedra 4.0 mm",
      caliberMm: 1.4,
      sizeGuideType: "RINGS",
      badges: "PARA_REGALAR",
      isFeatured: true,
      images: [
        { url: "/img/06-categoria-anillos.jpeg", alt: "Anillo Solitario Luz Blanca Ley 925", isPrimary: true },
        { url: "/img/14-editorial-regalo.jpeg", alt: "Presentación para regalo Águila Blanca", isPrimary: false },
      ],
      variants: [
        { sku: "AB-ANI-925-002-T06", weightGrams: 2.6, sizeOrLength: "Talla 6", priceCop: 129000, stock: 6 },
        { sku: "AB-ANI-925-002-T07", weightGrams: 2.8, sizeOrLength: "Talla 7", priceCop: 129000, stock: 4 },
        { sku: "AB-ANI-925-002-T08", weightGrams: 3.0, sizeOrLength: "Talla 8", priceCop: 129000, stock: 0 },
      ],
    },
    {
      categorySlug: "cadenas",
      collectionSlugs: ["esenciales-925", "mas-elegidos"],
      name: "Cadena Eslabón Clásico Veneciana Ley 925",
      slug: "cadena-eslabon-veneciana-925",
      shortDescription:
        "Cadena veneciana en plata ley 925 con broche mosquetón, compatible con la mayoría de dijes.",
      description:
        "Eslabón veneciano resistente de caída fluida en plata ley 925. Calibre de 1.5 mm diseñado para llevar sola o con dijes de pasa-cadena de 2 mm o superior.",
      silverPurity: "925",
      finish: "Pulido espejo",
      hasStone: false,
      dimensionsMm: "Calibre 1.5 mm",
      caliberMm: 1.5,
      claspType: "Mosquetón",
      sizeGuideType: "CHAINS_NECKLACES",
      badges: "DESTACADO",
      isFeatured: true,
      images: [
        { url: "/img/07-categoria-cadenas.jpeg", alt: "Cadena Eslabón Clásico Veneciana Ley 925", isPrimary: true },
        { url: "/img/12-editorial-joyeria-en-uso.jpeg", alt: "Cadena en uso editorial", isPrimary: false },
      ],
      variants: [
        { sku: "AB-CAD-925-001-L45", weightGrams: 5.4, sizeOrLength: "45 cm", priceCop: 145000, stock: 8 },
        { sku: "AB-CAD-925-001-L50", weightGrams: 6.1, sizeOrLength: "50 cm", priceCop: 159000, stock: 6 },
        { sku: "AB-CAD-925-001-L55", weightGrams: 6.8, sizeOrLength: "55 cm", priceCop: 175000, stock: 3 },
      ],
    },
    {
      categorySlug: "cadenas",
      collectionSlugs: ["alta-pureza-950"],
      name: "Cadena Cordón Torsade Ley 950",
      slug: "cadena-cordon-torsade-950",
      shortDescription:
        "Cadena tejida tipo cordón en plata ley 950 con presencia protagónica y brillo profundo.",
      description:
        "Tejido torsade en plata ley 950 que refleja la luz en cada ángulo. Broche mosquetón reforzado para seguridad diaria.",
      silverPurity: "950",
      finish: "Pulido espejo",
      hasStone: false,
      dimensionsMm: "Calibre 2.4 mm",
      caliberMm: 2.4,
      claspType: "Mosquetón",
      sizeGuideType: "CHAINS_NECKLACES",
      badges: "NUEVO",
      isFeatured: false,
      images: [
        { url: "/img/07-categoria-cadenas.jpeg", alt: "Cadena Cordón Torsade Ley 950", isPrimary: true },
        { url: "/img/15-macro-plata.jpeg", alt: "Textura plata ley 950", isPrimary: false },
      ],
      variants: [
        { sku: "AB-CAD-950-002-L45", weightGrams: 9.8, sizeOrLength: "45 cm", priceCop: 249000, stock: 4 },
        { sku: "AB-CAD-950-002-L50", weightGrams: 11.2, sizeOrLength: "50 cm", priceCop: 269000, stock: 2 },
      ],
    },
    {
      categorySlug: "pulseras",
      collectionSlugs: ["esenciales-925", "para-regalar"],
      name: "Pulsera Eslabón Fino con Extensión Ley 925",
      slug: "pulsera-eslabon-fino-925",
      shortDescription:
        "Pulsera minimalista en plata ley 925 con cadena extensora de +2 cm para ajuste cómodo.",
      description:
        "Pieza versátil para uso diario o layering en muñeca. Incluye cadena extensora de 2 cm y broche reasa seguro.",
      silverPurity: "925",
      finish: "Pulido espejo",
      hasStone: false,
      dimensionsMm: "Calibre 1.8 mm · Extensión +2 cm",
      caliberMm: 1.8,
      claspType: "Reasa",
      sizeGuideType: "BRACELETS",
      badges: "PARA_REGALAR",
      isFeatured: true,
      images: [
        { url: "/img/08-categoria-pulseras.jpeg", alt: "Pulsera Eslabón Fino Ley 925", isPrimary: true },
        { url: "/img/16-empaque-marca.jpeg", alt: "Caja Águila Blanca", isPrimary: false },
      ],
      variants: [
        { sku: "AB-PUL-925-001-L17", weightGrams: 3.9, sizeOrLength: "17 cm (+2 cm)", priceCop: 118000, stock: 9 },
        { sku: "AB-PUL-925-001-L19", weightGrams: 4.3, sizeOrLength: "19 cm (+2 cm)", priceCop: 125000, stock: 5 },
      ],
    },
    {
      categorySlug: "pulseras",
      collectionSlugs: ["alta-pureza-950", "mas-elegidos"],
      name: "Esclava Rígida Texturizada Ley 950",
      slug: "esclava-rigida-texturizada-950",
      shortDescription:
        "Brazalete abierto en plata sólida ley 950 con martillado sutil y bordes suavizados.",
      description:
        "Esclava semi-rígida en plata ley 950 de ajuste anatómico. Su textura martillada refleja la luz de forma sobria y atemporal.",
      silverPurity: "950",
      finish: "Texturizado",
      hasStone: false,
      dimensionsMm: "Ancho 5.0 mm · Espesor 2.0 mm",
      caliberMm: 2.0,
      claspType: "N/A",
      sizeGuideType: "BRACELETS",
      badges: "DESTACADO",
      isFeatured: true,
      images: [
        { url: "/img/08-categoria-pulseras.jpeg", alt: "Esclava Rígida Texturizada Ley 950", isPrimary: true },
        { url: "/img/13-editorial-detalle.jpeg", alt: "Detalle de textura en plata 950", isPrimary: false },
      ],
      variants: [
        { sku: "AB-PUL-950-002-AJU", weightGrams: 12.4, sizeOrLength: "Ajustable (16-19 cm)", priceCop: 289000, stock: 3 },
      ],
    },
    {
      categorySlug: "aretes",
      collectionSlugs: ["esenciales-925", "mas-elegidos"],
      name: "Argollas Huggies Lisas 12 mm Ley 925",
      slug: "argollas-huggies-lisas-12mm-925",
      shortDescription:
        "Argollas pequeñas tipo huggie en plata ley 925 con cierre click cómodo y liviano.",
      description:
        "Un esencial diario en plata ley 925. Diámetro de 12 mm con cierre click seguro que permite dormir o entrenar con comodidad. Por higiene, verificar política de cambios.",
      silverPurity: "925",
      finish: "Pulido espejo",
      hasStone: false,
      dimensionsMm: "Diámetro 12 mm × Grosor 2.2 mm",
      claspType: "Huggie / Click",
      sizeGuideType: "NONE",
      badges: "DESTACADO",
      isFeatured: true,
      images: [
        { url: "/img/09-categoria-aretes.jpeg", alt: "Argollas Huggies Lisas 12 mm Ley 925", isPrimary: true },
        { url: "/img/12-editorial-joyeria-en-uso.jpeg", alt: "Aretes en uso", isPrimary: false },
      ],
      variants: [
        { sku: "AB-ARE-925-001-UNI", weightGrams: 2.4, sizeOrLength: "12 mm (Par)", priceCop: 98000, stock: 12 },
      ],
    },
    {
      categorySlug: "aretes",
      collectionSlugs: ["alta-pureza-950", "para-regalar"],
      name: "Topos Orgánicos Gota de Plata Ley 950",
      slug: "topos-organicos-gota-950",
      shortDescription:
        "Topos escultóricos en plata ley 950 con broche mariposa firme y acabado satinado.",
      description:
        "Diseño orgánico inspirado en líneas limpias de luz. Hechos en plata ley 950 de bajo peso para confort prolongado.",
      silverPurity: "950",
      finish: "Satinado / Mate",
      hasStone: false,
      dimensionsMm: "Alto 11 mm × Ancho 7 mm",
      claspType: "Presión / Mariposa",
      sizeGuideType: "NONE",
      badges: "PARA_REGALAR,NUEVO",
      isFeatured: false,
      images: [
        { url: "/img/09-categoria-aretes.jpeg", alt: "Topos Orgánicos Gota Ley 950", isPrimary: true },
        { url: "/img/14-editorial-regalo.jpeg", alt: "Empaque de regalo", isPrimary: false },
      ],
      variants: [
        { sku: "AB-ARE-950-002-UNI", weightGrams: 3.1, sizeOrLength: "11 mm (Par)", priceCop: 135000, stock: 6 },
      ],
    },
    {
      categorySlug: "dijes",
      collectionSlugs: ["alta-pureza-950", "mas-elegidos"],
      name: "Dije Emblema Águila Blanca Ley 950",
      slug: "dije-emblema-aguila-blanca-950",
      shortDescription:
        "Dije insignia en plata sólida ley 950. Se vende solo el dije (sin cadena); pasa-cadena de 3.5 mm.",
      description:
        "Símbolo de precisión y presencia atemporal de Águila Blanca en plata ley 950. Incluye pasa-cadena de 3.5 mm compatible con cadenas de hasta 3.0 mm de calibre. Nota: no incluye cadena.",
      silverPurity: "950",
      finish: "Satinado / Mate",
      hasStone: false,
      dimensionsMm: "Alto 22 mm × Ancho 16 mm × Espesor 1.8 mm",
      bailDiameterMm: 3.5,
      includesChain: false,
      sizeGuideType: "NONE",
      badges: "DESTACADO",
      isFeatured: true,
      images: [
        { url: "/img/10-categoria-dijes.jpeg", alt: "Dije Emblema Águila Blanca Ley 950", isPrimary: true },
        { url: "/img/19-historia-aguila.jpeg", alt: "Universo Águila Blanca", isPrimary: false },
      ],
      variants: [
        { sku: "AB-DIJ-950-001-UNI", weightGrams: 4.8, sizeOrLength: "22 mm (Solo dije)", priceCop: 185000, stock: 5 },
      ],
    },
    {
      categorySlug: "dijes",
      collectionSlugs: ["esenciales-925", "para-regalar"],
      name: "Dije Medallón Brújula Norte Ley 925",
      slug: "dije-medallon-brujula-925",
      shortDescription:
        "Medallón grabado en bajo relieve en plata ley 925. Solo dije (sin cadena); pasa-cadena 3.0 mm.",
      description:
        "Medallón redondo de 16 mm con relieve sutil en plata ley 925 ligeramente oxidada para contraste. Compatible con cadenas de calibre hasta 2.5 mm. No incluye cadena.",
      silverPurity: "925",
      finish: "Oxidado",
      hasStone: false,
      dimensionsMm: "Diámetro 16 mm × Espesor 1.5 mm",
      bailDiameterMm: 3.0,
      includesChain: false,
      sizeGuideType: "NONE",
      badges: "PARA_REGALAR",
      isFeatured: false,
      images: [
        { url: "/img/10-categoria-dijes.jpeg", alt: "Dije Medallón Brújula Norte Ley 925", isPrimary: true },
      ],
      variants: [
        { sku: "AB-DIJ-925-002-UNI", weightGrams: 3.4, sizeOrLength: "16 mm (Solo dije)", priceCop: 115000, stock: 7 },
      ],
    },
    {
      categorySlug: "collares",
      collectionSlugs: ["esenciales-925", "para-regalar", "mas-elegidos"],
      name: "Collar Punto de Luz Solitario Ley 925",
      slug: "collar-punto-de-luz-925",
      shortDescription:
        "Collar con cadena fina y punto de luz integrado en plata ley 925 listo para regalar.",
      description:
        "Clásico indispensable en plata ley 925 con circonia cúbica blanca de 5 mm montada en bisel limpio. Incluye cadena integrada y extensión de +3 cm.",
      silverPurity: "925",
      finish: "Pulido espejo",
      hasStone: true,
      stoneDetails: "Circonia cúbica blanca · 5 mm · Engaste biselado",
      dimensionsMm: "Dije 5 mm · Cadena 1.2 mm · Extensión +3 cm",
      caliberMm: 1.2,
      claspType: "Reasa",
      includesChain: true,
      sizeGuideType: "CHAINS_NECKLACES",
      badges: "PARA_REGALAR,DESTACADO",
      isFeatured: true,
      images: [
        { url: "/img/11-categoria-collares.jpeg", alt: "Collar Punto de Luz Solitario Ley 925", isPrimary: true },
        { url: "/img/14-editorial-regalo.jpeg", alt: "Presentación de regalo", isPrimary: false },
      ],
      variants: [
        { sku: "AB-COL-925-001-L40", weightGrams: 3.6, sizeOrLength: "40 cm (+3 cm)", priceCop: 149000, stock: 8 },
        { sku: "AB-COL-925-001-L45", weightGrams: 4.0, sizeOrLength: "45 cm (+3 cm)", priceCop: 159000, stock: 6 },
      ],
    },
    {
      categorySlug: "collares",
      collectionSlugs: ["alta-pureza-950"],
      name: "Collar Barra Horizonte Ley 950",
      slug: "collar-barra-horizonte-950",
      shortDescription:
        "Collar arquitectónico con barra horizontal integrada en plata sólida ley 950.",
      description:
        "Pieza minimalista de lujo silencioso en plata ley 950 con barra satinada de 28 mm integrada a la cadena. Ideal para escotes abiertos o uso sobre prendas neutras.",
      silverPurity: "950",
      finish: "Satinado / Mate",
      hasStone: false,
      dimensionsMm: "Barra 28 mm × 3 mm · Extensión +3 cm",
      caliberMm: 1.4,
      claspType: "Mosquetón",
      includesChain: true,
      sizeGuideType: "CHAINS_NECKLACES",
      badges: "NUEVO",
      isFeatured: false,
      images: [
        { url: "/img/11-categoria-collares.jpeg", alt: "Collar Barra Horizonte Ley 950", isPrimary: true },
        { url: "/img/13-editorial-detalle.jpeg", alt: "Detalle acabado satinado", isPrimary: false },
      ],
      variants: [
        { sku: "AB-COL-950-002-L45", weightGrams: 6.2, sizeOrLength: "45 cm (+3 cm)", priceCop: 215000, stock: 4 },
        { sku: "AB-COL-950-002-L50", weightGrams: 6.7, sizeOrLength: "50 cm (+3 cm)", priceCop: 229000, stock: 2 },
      ],
    },
  ];

  for (const p of productsData) {
    const categoryId = categoryMap.get(p.categorySlug);
    if (!categoryId) continue;

    const existing = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (existing) continue;

    const created = await prisma.product.create({
      data: {
        categoryId,
        name: p.name,
        slug: p.slug,
        shortDescription: p.shortDescription,
        description: p.description,
        silverPurity: p.silverPurity,
        finish: p.finish,
        hasStone: p.hasStone,
        stoneDetails: p.stoneDetails ?? null,
        dimensionsMm: p.dimensionsMm ?? null,
        caliberMm: p.caliberMm ?? null,
        bailDiameterMm: p.bailDiameterMm ?? null,
        claspType: p.claspType ?? null,
        includesChain: p.includesChain ?? null,
        sizeGuideType: p.sizeGuideType,
        careInstructions:
          p.careInstructions ??
          "Evita el contacto directo con perfumes, cremas y cloro. Limpia periódicamente con paño seco suave y guarda tu pieza en su estuche cerrado.",
        badges: p.badges,
        isFeatured: p.isFeatured,
        status: "PUBLISHED",
        images: {
          create: p.images.map((img, idx) => ({
            url: img.url,
            alt: img.alt,
            sortOrder: idx,
            isPrimary: img.isPrimary,
          })),
        },
        variants: {
          create: p.variants.map((v) => ({
            sku: v.sku,
            silverPurity: p.silverPurity,
            weightGrams: v.weightGrams,
            sizeOrLength: v.sizeOrLength,
            finish: p.finish,
            priceCop: v.priceCop,
            stock: v.stock,
            reservedStock: 0,
            lowStockThreshold: 2,
            isActive: true,
          })),
        },
      },
      include: { variants: true },
    });

    // Vincular colecciones
    for (const colSlug of p.collectionSlugs) {
      const collectionId = collectionMap.get(colSlug);
      if (collectionId) {
        await prisma.productCollection.create({
          data: { productId: created.id, collectionId },
        });
      }
    }

    // Registrar movimiento inicial de inventario para trazabilidad
    for (const variant of created.variants) {
      if (variant.stock > 0) {
        await prisma.inventoryMovement.create({
          data: {
            variantId: variant.id,
            delta: variant.stock,
            stockAfter: variant.stock,
            reason: "TALLER_IN",
            actorUserId: adminUser.id,
            note: "Carga inicial administrable (seed)",
          },
        });
      }
    }
  }

  // 5. Cupón de bienvenida BIENVENIDA (10% primera compra con opt-in Ley 1581)
  await prisma.coupon.upsert({
    where: { code: "BIENVENIDA" },
    update: {
      isActive: true,
      isWelcomeCoupon: true,
    },
    create: {
      code: "BIENVENIDA",
      description:
        "10% de descuento en primera compra con consentimiento explícito Ley 1581.",
      type: "PERCENTAGE",
      value: 10,
      minOrderCop: 90000,
      onePerCustomer: true,
      isWelcomeCoupon: true,
      isActive: true,
    },
  });

  // 6. Configuración inicial de tienda (StoreSetting)
  const settingsData = [
    {
      key: "tax_regime",
      value: JSON.stringify({
        regime: "IVA_INCLUDED_19",
        ivaRate: 0.19,
        label: "Precios en COP con IVA incluido (19%)",
      }),
      description: "Régimen tributario Colombia (Responsable de IVA 19%)",
    },
    {
      key: "shipping_config",
      value: JSON.stringify({
        principalCityRateCop: 14000,
        intermediateCityRateCop: 18000,
        specialZoneRateCop: 24000,
        freeShippingThresholdCop: 200000,
        estimatedDaysPrincipal: "2 a 4 días hábiles",
        estimatedDaysIntermediate: "3 a 6 días hábiles",
        dispatchCity: "Colombia",
      }),
      description: "Tarifas de envío por zona y umbral configurable de envío gratis",
    },
    {
      key: "warranty_policy",
      value: JSON.stringify({
        enabled: true,
        durationDays: 90,
        summary:
          "Garantía de autenticidad en plata ley 925 y 950 y 90 días por defectos de fabricación (excluye oxidación natural por pH o mal uso). Cumplimiento del Derecho de Retracto (5 días hábiles, Ley 1480 de 2011).",
      }),
      description: "Política de garantía y retracto configurable desde Admin",
    },
    {
      key: "whatsapp_config",
      value: JSON.stringify({
        businessNumber: process.env.WHATSAPP_BUSINESS_NUMBER || "573000000000",
        defaultGreeting:
          "Hola Águila Blanca Joyería, quisiera asesoría sobre sus piezas en plata ley 925 y 950.",
        cloudApiEnabled: Boolean(
          process.env.WHATSAPP_PHONE_NUMBER_ID &&
            process.env.WHATSAPP_ACCESS_TOKEN
        ),
      }),
      description: "Configuración de canal consultivo y notificaciones WhatsApp",
    },
    {
      key: "welcome_coupon_config",
      value: JSON.stringify({
        enabled: true,
        code: "BIENVENIDA",
        discountPercent: 10,
        policyVersion: "2026-v1",
      }),
      description: "Activación de cupón de bienvenida con opt-in Ley 1581",
    },
  ];

  for (const s of settingsData) {
    await prisma.storeSetting.upsert({
      where: { key: s.key },
      update: { value: s.value, description: s.description },
      create: s,
    });
  }

  console.log(
    `Seed completado: 6 categorías, 4 colecciones, 12 productos, cupón BIENVENIDA, StoreSettings y admin (${adminEmail}).`
  );
}

main()
  .catch((err) => {
    console.error("Error ejecutando seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
