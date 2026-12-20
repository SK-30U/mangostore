let WHATSAPP_NUMBER = "584146470072";

let HERO_SPOTLIGHT = [
  {
    id: "prod-fire-tv",
    label: "Fire TV Stick 4K",
    price: 38,
    marketPrice: 51,
    image: "assets/products/prod_fire_tv_4k.webp"
  },
  {
    id: "prod-tablet-alcatel",
    label: "Tablet Alcatel 7\"",
    price: 48,
    marketPrice: 58,
    image: "assets/products/prod_tablet_alcatel_7.webp"
  },
  {
    id: "prod-echo-pop",
    label: "Alexa Echo Pop",
    price: 39,
    marketPrice: 55,
    image: "assets/products/prod_echo_pop.webp"
  },
  {
    id: "prod-ups",
    label: "Mini UPS 8 horas",
    price: 21,
    marketPrice: 29,
    image: "assets/products/prod_mini_ups.webp"
  }
];

let COMBOS = [
  {
    id: "combo-alexa",
    sku: "CB-01",
    name: "Combo Casa Smart Alexa",
    badge: "Favorito Smart",
    badgeType: "green",
    price: 45,
    oldPrice: 68,
    featured: true,
    images: ["assets/products/prod_echo_pop.webp", "assets/products/prod_bombillo_smart.webp"],
    items: [
      "Amazon Echo Pop con asistente Alexa",
      "Bombillo Inteligente Wi-Fi RGB",
      "Ahorro real sobre precios individuales ($47 → $45)"
    ]
  },
  {
    id: "combo-casa",
    sku: "CB-02",
    name: "Combo Casa Práctica 3 en 1",
    badge: "Ahorro Real $25",
    badgeType: "yellow",
    price: 25,
    oldPrice: 44,
    featured: false,
    images: ["assets/products/prod_bulb_cam.webp", "assets/products/prod_dispensador_agua.webp"],
    items: [
      "Cámara Inalámbrica tipo Bombillo 360° ($14)",
      "Dispensador Eléctrico de Agua ($7)",
      "Bombillo Inteligente Wi-Fi RGB ($8) · Llevas $29 por $25"
    ]
  },
  {
    id: "combo-apple",
    sku: "CB-03",
    name: "Combo Carga Apple Original",
    badge: "Original Apple",
    badgeType: "orange",
    price: 35,
    oldPrice: 44,
    featured: false,
    images: ["assets/products/prod_apple_20w_solo.webp", "assets/products/prod_apple_cable_solo.webp"],
    items: [
      "Cargador Apple 20W USB-C Original",
      "Cable Apple USB-C a Lightning 1 m Original",
      "Protege la salud de la batería de tu iPhone"
    ]
  },
  {
    id: "combo-apagon",
    sku: "CB-04",
    name: "Combo Anti-Apagón Pro",
    badge: "Más buscado",
    badgeType: "green",
    price: 30,
    oldPrice: 45,
    featured: false,
    images: ["assets/products/prod_mini_ups.webp", "assets/products/prod_mini_fan.webp"],
    items: [
      "Mini UPS fibra óptica (hasta 8 horas)",
      "Mini Ventilador Turbo recargable",
      "Internet activo y aire fresco sin luz ($32 → $30)"
    ]
  }
];

let PRODUCTS = [
  // Tablets y TV (5 — calibrados contra @somostiendas911, Sigma y GoStore)
  {
    id: "prod-fire-tv",
    sku: "MS-01",
    name: "Amazon Fire TV Stick 4K (3ra Generación)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 38,
    marketPrice: 51,
    image: "assets/products/prod_fire_tv_4k.webp",
    summary: "Convierte cualquier televisor en Smart TV 4K rápida con control remoto por voz Alexa.",
    points: [
      "Compatible con Netflix, YouTube, Disney+, Prime y más",
      "Hasta $34 menos que en tiendas tradicionales ($51–$72)"
    ]
  },
  {
    id: "prod-android-tv",
    sku: "MS-02",
    name: "Android TV Stick 4K Ultra HD",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 31,
    marketPrice: 38,
    image: "assets/products/prod_android_tv_stick.webp",
    summary: "Opción económica en resolución 4K con Google Play Store y control remoto incluido.",
    points: [
      "Conexión Wi-Fi doble banda y puerto HDMI directo",
      "Ideal para darle nueva vida a cualquier televisor"
    ]
  },
  {
    id: "prod-tablet-alcatel",
    sku: "MS-03",
    name: "Tablet Alcatel Tab 7\" (32 GB · Android)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 48,
    marketPrice: 58,
    image: "assets/products/prod_tablet_alcatel_7.webp",
    summary: "Tablet compacta con soporte trasero integrado, ideal para niños, tareas y videos.",
    points: [
      "32 GB de almacenamiento, Wi-Fi y doble cámara",
      "La opción más económica y confiable bajo $50"
    ]
  },
  {
    id: "prod-tablet-kids",
    sku: "MS-04",
    name: "Tablet 7\" + Cover Protector (32 GB / 8 GB RAM)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 60,
    marketPrice: 75,
    image: "assets/products/prod_tablet_kids.webp",
    summary: "Procesador Octa Core, Android, Wi-Fi, Bluetooth y estuche protector incluido.",
    points: [
      "Lista para tareas escolares, YouTube Kids y juegos",
      "Estuche resistente con soporte tipo atril incluido"
    ]
  },
  {
    id: "prod-tablet-10",
    sku: "MS-05",
    name: "Tablet Dialn S10 10\" LTE (64 GB / 4 GB RAM + Estuche)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 104,
    marketPrice: 130,
    image: "assets/products/prod_tablet_10.webp",
    summary: "Pantalla grande 10\" HD, Android 13, batería de 5.000 mAh, ranura SIM celular LTE (no solo Wi-Fi) y estuche.",
    points: [
      "Funciona con Wi-Fi o con tarjeta SIM de datos móviles LTE",
      "Estuche protector incluido y doble cámara de 8 MP"
    ]
  },

  // Alexa y Hogar Smart (4)
  {
    id: "prod-echo-pop",
    sku: "MS-06",
    name: "Amazon Echo Pop con Alexa",
    category: "alexa-smart",
    categoryLabel: "Alexa y Smart",
    price: 39,
    marketPrice: 55,
    image: "assets/products/prod_echo_pop.webp",
    summary: "Corneta inteligente compacta con control por voz en español y conexión Bluetooth.",
    points: [
      "Pide música, alarmas, recordatorios y noticias por voz",
      "Controla bombillos y enchufes inteligentes en casa"
    ]
  },
  {
    id: "prod-echo-dot-5",
    sku: "MS-07",
    name: "Amazon Echo Dot 5ta Generación (Alexa)",
    category: "alexa-smart",
    categoryLabel: "Alexa y Smart",
    price: 55,
    marketPrice: 69,
    image: "assets/products/prod_echo_dot_5.webp",
    summary: "Sonido más potente con bajos profundos y sensor de temperatura integrado.",
    points: [
      "Voces más claras y audio envolvente para sala o cuarto",
      "Compatible con rutinas automáticas del hogar"
    ]
  },
  {
    id: "prod-bombillo-smart",
    sku: "MS-08",
    name: "Bombillo Inteligente Wi-Fi RGB (Alexa)",
    category: "alexa-smart",
    categoryLabel: "Alexa y Smart",
    price: 8,
    marketPrice: 13,
    image: "assets/products/prod_bombillo_smart.webp",
    summary: "Enciende, apaga y cambia colores desde el teléfono o con tu voz usando Alexa.",
    points: [
      "Luz blanca cálida, fría y 16 millones de colores",
      "Se conecta directo al Wi-Fi sin concentradores extra"
    ]
  },
  {
    id: "prod-cam",
    sku: "MS-09",
    name: "Cámara Inalámbrica tipo Bombillo 360°",
    category: "alexa-smart",
    categoryLabel: "Alexa y Smart",
    price: 14,
    marketPrice: 20,
    image: "assets/products/prod_bulb_cam.webp",
    summary: "Vigila entrada, patio o cuarto desde tu celular sin técnicos ni taladros.",
    points: [
      "Se enrosca en cualquier sócate estándar en 1 minuto",
      "Visión nocturna, alertas al teléfono y audio en vivo"
    ]
  },

  // Audio y Relojes (4)
  {
    id: "prod-redmi-buds",
    sku: "MS-10",
    name: "Audífonos Inalámbricos Bluetooth (Estuche Carga)",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 10,
    marketPrice: 18,
    image: "assets/products/prod_redmi_buds.webp",
    summary: "Ligeros, cómodos y con estuche de carga portátil para música y llamadas claras.",
    points: [
      "Precio agresivo de lanzamiento para música y llamadas",
      "Emparejamiento rápido con Android y iPhone"
    ]
  },
  {
    id: "prod-smartwatch",
    sku: "MS-11",
    name: "Reloj Inteligente Ultra (Llamadas y WhatsApp)",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 18,
    marketPrice: 28,
    image: "assets/products/prod_smartwatch.webp",
    summary: "Pantalla grande brillante con recepción de llamadas, notificaciones y modos deportivos.",
    points: [
      "Lee mensajes de WhatsApp y contesta desde la muñeca",
      "Correa de silicona intercambiable y carga magnética"
    ]
  },
  {
    id: "prod-corneta-bt",
    sku: "MS-12",
    name: "Corneta Portátil Bluetooth Resistente al Agua",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 13,
    marketPrice: 22,
    image: "assets/products/prod_corneta_bt.webp",
    summary: "Sonido potente en tamaño compacto con cordón para llevar a casa, playa o piscina.",
    points: [
      "Resistente a salpicaduras y batería de larga duración",
      "Conexión Bluetooth estable y puerto de carga USB-C"
    ]
  },
  {
    id: "prod-mic-solapa",
    sku: "MS-21",
    name: "Micrófonos Inalámbricos Solapa Dual (Con Estuche)",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 13,
    marketPrice: 20,
    image: "assets/products/prod_microfono_inalambrico.webp",
    summary: "Par de micrófonos inalámbricos para grabar Reels, TikTok, clases y entrevistas con audio limpio.",
    points: [
      "Incluye 2 transmisores, receptor directo y estuche de carga",
      "Cancelación de ruido sin aplicaciones (disponible USB-C / iPhone)"
    ]
  },

  // Luz, Carga y Apagones (4)
  {
    id: "prod-ups",
    sku: "MS-13",
    name: "Mini UPS para Fibra Óptica (hasta 8 horas)",
    category: "luz-apagones",
    categoryLabel: "Luz y Apagones",
    price: 21,
    marketPrice: 29,
    image: "assets/products/prod_mini_ups.webp",
    summary: "Sistema de Alimentación Ininterrumpida compacto para tu módem y enrutador.",
    points: [
      "Mantiene tu internet activo hasta 8 horas sin luz",
      "Cambio automático sin cortar reuniones ni clases"
    ]
  },
  {
    id: "prod-powerbank",
    sku: "MS-14",
    name: "Batería Portátil (Power Bank) 20.000 mAh",
    category: "luz-apagones",
    categoryLabel: "Luz y Apagones",
    price: 19,
    marketPrice: 28,
    image: "assets/products/prod_powerbank.webp",
    summary: "Hasta 4 cargas completas para tu celular con pantalla digital de porcentaje exacto.",
    points: [
      "Carga rápida por puerto USB-C para dos equipos a la vez",
      "Imprescindible para cortes eléctricos y viajes"
    ]
  },
  {
    id: "prod-fan",
    sku: "MS-15",
    name: "Mini Ventilador Turbo Recargable con Pantalla",
    category: "luz-apagones",
    categoryLabel: "Luz y Apagones",
    price: 11,
    marketPrice: 16,
    image: "assets/products/prod_mini_fan.webp",
    summary: "Flujo de aire concentrado con pantalla digital de batería para cartera o escritorio.",
    points: [
      "Sopla mucho más fuerte que los ventiladores básicos",
      "Recargable por cable USB-C, ligero y silencioso"
    ]
  },
  {
    id: "prod-cargador-apple",
    sku: "MS-16",
    name: "Cargador Apple 20W USB-C Original",
    category: "luz-apagones",
    categoryLabel: "Luz y Apagones",
    price: 18,
    marketPrice: 23,
    image: "assets/products/prod_apple_20w_solo.webp",
    summary: "Adaptador original Apple de carga rápida 20W para iPhone y iPad (disponible con cable).",
    points: [
      "Carga rápida segura que cuida la salud de tu batería",
      "Llévatelo en combo con Cable Apple Original por $35"
    ]
  },

  // Gadgets y Regalos (4)
  {
    id: "prod-gamestick",
    sku: "MS-17",
    name: "Consola Game Stick 4K Retro (2 Controles)",
    category: "gadgets-regalos",
    categoryLabel: "Gadgets y Regalos",
    price: 18,
    marketPrice: 26,
    image: "assets/products/prod_game_stick.webp",
    summary: "Se conecta directo al puerto HDMI del televisor con más de 10.000 clásicos.",
    points: [
      "Incluye 2 controles inalámbricos listos para jugar",
      "Instalación inmediata sin internet ni mensualidades"
    ]
  },
  {
    id: "prod-astro",
    sku: "MS-18",
    name: "Proyector Astronauta de Galaxia",
    category: "gadgets-regalos",
    categoryLabel: "Gadgets y Regalos",
    price: 14,
    marketPrice: 20,
    image: "assets/products/prod_astronauta.webp",
    summary: "Proyecta nebulosas y estrellas en el techo con cabeza magnética orientable.",
    points: [
      "Incluye control remoto y temporizador de apagado",
      "Regalo favorito para niños, jóvenes y habitaciones"
    ]
  },
  {
    id: "prod-g63",
    sku: "MS-19",
    name: "Lámpara Corneta Inteligente G63",
    category: "gadgets-regalos",
    categoryLabel: "Gadgets y Regalos",
    price: 14,
    marketPrice: 20,
    image: "assets/products/prod_lampara_g63.webp",
    summary: "Luz ambiental suave, corneta Bluetooth y base de carga inalámbrica en un equipo.",
    points: [
      "Elimina el enredo de cables en tu mesa de noche",
      "Colores regulables y sonido claro para tu cuarto"
    ]
  },
  {
    id: "prod-agua",
    sku: "MS-20",
    name: "Dispensador Eléctrico Recargable de Agua",
    category: "gadgets-regalos",
    categoryLabel: "Gadgets y Regalos",
    price: 7,
    marketPrice: 11,
    image: "assets/products/prod_dispensador_agua.webp",
    summary: "Sirve agua del botellón con un toque sin levantar peso en la cocina.",
    points: [
      "Compatible con botellones estándar de 20 litros",
      "Batería recargable y tubo de acero inoxidable"
    ]
  }
];

let ALL_ITEMS = [];
function rebuildAllItems() {
  ALL_ITEMS = [
    ...COMBOS.map((c) => ({ id: c.id, sku: c.sku, name: c.name, price: c.price, isCombo: true, inStock: c.inStock !== false })),
    ...PRODUCTS.map((p) => ({ id: p.id, sku: p.sku, name: p.name, price: p.price, isCombo: false, inStock: p.inStock !== false }))
  ];
}
rebuildAllItems();

async function loadExternalCatalog() {
  try {
    const res = await fetch(`./catalog.json?v=${Math.floor(Date.now() / 60000)}`, { cache: "no-store" });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || typeof data !== "object") return false;
    if (typeof data.whatsappNumber === "string" && /^\d{10,15}$/.test(data.whatsappNumber.trim())) {
      WHATSAPP_NUMBER = data.whatsappNumber.trim();
    }
    if (Array.isArray(data.products) && data.products.length > 0) {
      PRODUCTS = data.products;
    }
    if (Array.isArray(data.combos) && data.combos.length > 0) {
      COMBOS = data.combos;
    }
    if (Array.isArray(data.heroSpotlight) && data.heroSpotlight.length > 0) {
      HERO_SPOTLIGHT = data.heroSpotlight;
    }
    rebuildAllItems();
    renderAll();
    return true;
  } catch (_) {
    return false;
  }
}

const state = {
  category: "all",
  query: "",
  sort: "featured",
  cart: {},
  delivery: "Delivery en Maracaibo",
  city: ""
};

function getItemById(id) {
  return ALL_ITEMS.find((item) => item.id === id);
}

function getCartEntries() {
  return Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...getItemById(id), qty }));
}

function getCartTotals() {
  const entries = getCartEntries();
  const count = entries.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { entries, count, subtotal };
}

function addToCart(id, delta = 1) {
  const item = getItemById(id);
  if (delta > 0 && item && item.inStock === false) return;
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  renderAll();
}

function buildWhatsAppUrl(entries, subtotal) {
  const lines = [
    "Hola MangoStore, vengo del Catálogo Web y quiero consultar/pedir:"
  ];
  if (entries.length > 0) {
    lines.push("");
    entries.forEach((item) => {
      lines.push(`• ${item.qty}x [${item.sku}] ${item.name} ($${item.price * item.qty})`);
    });
    lines.push("");
    lines.push(`Total estimado: $${subtotal}`);
    lines.push(`Modalidad: ${state.delivery}`);
    if (state.city.trim()) {
      lines.push(`Ciudad / Zona: ${state.city.trim()}`);
    }
    lines.push("");
    lines.push("¿Me confirman disponibilidad y métodos de pago (divisas o bolívares)?");
  } else {
    lines.push("Quisiera información de los productos y combos disponibles.");
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function quickWhatsAppItem(itemId) {
  const item = getItemById(itemId);
  if (!item) return;
  const url = buildWhatsAppUrl([{ ...item, qty: 1 }], item.price);
  window.open(url, "_blank", "noopener,noreferrer");
}

function renderHeroShowcase() {
  const grid = document.getElementById("heroShowcaseGrid");
  grid.innerHTML = HERO_SPOTLIGHT.map(
    (item) => `
      <button type="button" class="showcase-tile" data-action="spotlight-add" data-id="${item.id}" aria-label="Agregar ${item.label} por $${item.price}">
        <img class="showcase-tile__img" src="${item.image}" alt="${item.label}" />
        <span class="showcase-tile__name">${item.label}</span>
        <span class="showcase-tile__prices">
          <span class="showcase-tile__price">$${item.price}</span>
          <span class="showcase-tile__ref">$${item.marketPrice}</span>
        </span>
      </button>
    `
  ).join("");
}

function renderCombos() {
  const grid = document.getElementById("combosGrid");
  grid.innerHTML = COMBOS.map((combo) => {
    const qty = state.cart[combo.id] || 0;
    const agotado = combo.inStock === false;
    const actionControl = agotado
      ? `<button type="button" class="btn btn--secondary btn--sm" disabled style="opacity:.55;cursor:not-allowed">Agotado</button>`
      : qty > 0
        ? `<div class="qty-stepper" aria-label="Cantidad de ${combo.name}">
             <button type="button" data-action="dec" data-id="${combo.id}" aria-label="Restar">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${combo.id}" aria-label="Sumar">+</button>
           </div>`
        : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${combo.id}">+ Agregar</button>`;

    return `
      <article class="combo-card ${combo.featured ? "combo-card--featured" : ""}">
        <div>
          <div class="combo-card__badges">
            <span class="badge badge--${combo.badgeType}">${combo.badge}</span>
            <span class="badge badge--yellow">Ahorras $${combo.oldPrice - combo.price} vs mercado</span>
          </div>
          <div class="combo-card__thumbs">
            <img src="${combo.images[0]}" alt="${combo.name} artículo 1" />
            <img src="${combo.images[1]}" alt="${combo.name} artículo 2" />
          </div>
          <h3 class="combo-card__title">${combo.name}</h3>
          <ul class="combo-card__items">
            ${combo.items.map((txt) => `<li>${txt}</li>`).join("")}
          </ul>
        </div>
        <div class="combo-card__footer">
          <div class="price-row">
            <span class="price-current">$${combo.price}</span>
            <span class="price-old">Ref. mercado $${combo.oldPrice}</span>
          </div>
          <div class="combo-card__actions">
            ${actionControl}
            <button type="button" class="btn btn--secondary btn--sm" data-action="quick-wa" data-id="${combo.id}">Pedir</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const q = state.query.trim().toLowerCase();

  let filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (state.sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No encontramos productos con "${state.query}". Prueba limpiando el buscador o cambiando de categoría.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const agotado = p.inStock === false;
      const saveAmt = p.marketPrice - p.price;
      const control = agotado
        ? `<button type="button" class="btn btn--secondary btn--sm" disabled style="opacity:.55;cursor:not-allowed">Agotado</button>`
        : qty > 0
          ? `<div class="qty-stepper" aria-label="Cantidad de ${p.name}">
               <button type="button" data-action="dec" data-id="${p.id}" aria-label="Restar">−</button>
               <span>${qty}</span>
               <button type="button" data-action="inc" data-id="${p.id}" aria-label="Sumar">+</button>
             </div>`
          : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${p.id}">+ Agregar</button>`;

      return `
        <article class="product-card"${agotado ? ' style="opacity:.72"' : ""}>
          <div class="product-card__media">
            <img src="${p.image}" alt="${p.name}" />
            <span class="product-card__tag">${p.sku} · ${p.categoryLabel}${!agotado && p.badge ? ` · ${p.badge}` : ""}</span>
            ${agotado ? `<span class="product-card__saving" style="background:#dc2626;color:#fff">Agotado</span>` : saveAmt > 0 ? `<span class="product-card__saving">-${Math.round((saveAmt / p.marketPrice) * 100)}% vs mercado</span>` : ""}
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__summary">${p.summary}</p>
            <ul class="product-card__points">
              ${p.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="product-card__footer">
              <div class="product-card__price-wrap">
                <span class="product-card__ref">Ref. $${p.marketPrice}</span>
                <span class="product-card__price">$${p.price}</span>
              </div>
              ${control}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCartUI() {
  const { entries, count, subtotal } = getCartTotals();

  document.getElementById("headerCartCount").textContent = String(count);

  const floatingBar = document.getElementById("floatingBar");
  document.getElementById("floatingCount").textContent =
    count === 1 ? "1 artículo en tu pedido" : `${count} artículos en tu pedido`;
  document.getElementById("floatingTotal").textContent = `$${subtotal}`;
  floatingBar.classList.toggle("is-visible", count > 0);

  const meter = document.getElementById("comboMeter");
  const pct = Math.min(100, Math.round((subtotal / 25) * 100));
  if (subtotal >= 25) {
    meter.className = "combo-meter is-reached";
    meter.innerHTML = `
      <strong>¡Pedido óptimo desde $25!</strong> Aprovechas al máximo tu delivery en Maracaibo o envío nacional.
      <div class="combo-meter__bar"><div class="combo-meter__fill" style="width:100%"></div></div>
    `;
  } else {
    const missing = 25 - subtotal;
    meter.className = "combo-meter";
    meter.innerHTML = `
      Te faltan <strong>$${missing}</strong> para llegar a <strong>$25</strong> y aprovechar mejor el costo de envío.
      <div class="combo-meter__bar"><div class="combo-meter__fill" style="width:${pct}%"></div></div>
    `;
  }

  const list = document.getElementById("cartItemsList");
  if (entries.length === 0) {
    list.innerHTML = `<div class="cart-empty">Tu carrito está vacío. Agrega un combo o elige cualquiera de los artículos de nuestro amplio catálogo.</div>`;
  } else {
    list.innerHTML = entries
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item__info">
          <p class="cart-item__name">[${item.sku}] ${item.name}</p>
          <span class="cart-item__price">$${item.price} c/u · Subtotal: $${item.price * item.qty}</span>
        </div>
        <div class="qty-stepper">
          <button type="button" data-action="dec" data-id="${item.id}" aria-label="Restar">−</button>
          <span>${item.qty}</span>
          <button type="button" data-action="inc" data-id="${item.id}" aria-label="Sumar">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  document.getElementById("drawerSubtotal").textContent = `$${subtotal}`;
  const waBtn = document.getElementById("drawerWhatsAppBtn");
  waBtn.href = buildWhatsAppUrl(entries, subtotal);
  waBtn.textContent =
    entries.length > 0
      ? `Enviar pedido ($${subtotal}) por WhatsApp`
      : "Consultar disponibilidad por WhatsApp";
}

function updateDynamicCounters() {
  const total = PRODUCTS.length;
  const navLink = document.getElementById("navCatalogLink");
  if (navLink) navLink.textContent = `Catálogo (${total})`;
  const kicker = document.getElementById("catalogKicker");
  if (kicker) kicker.textContent = `Catálogo en Expansión · ${total} Artículos con Código SKU`;
  const combosTitle = document.getElementById("combosTitle");
  if (combosTitle && COMBOS.length > 0) {
    const minPrice = Math.min(...COMBOS.map((c) => Number(c.price) || 999));
    combosTitle.textContent = `${COMBOS.length} Combos Oficiales desde $${minPrice}`;
  }
  const labels = {
    all: "Todos",
    "tablets-tv": "Tablets y TV",
    "alexa-smart": "Alexa y Smart",
    "audio-relojes": "Audio y Relojes",
    "luz-apagones": "Luz y Carga",
    "carros-motos": "Carros y Motos",
    "oficina-gamer": "Oficina y Gamer",
    "gadgets-regalos": "Gadgets y Regalos",
  };
  document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
    const slug = tab.dataset.cat;
    const base = labels[slug] || tab.textContent.replace(/\s*\(\d+\)$/, "");
    const cnt = slug === "all" ? total : PRODUCTS.filter((p) => p.category === slug).length;
    tab.textContent = `${base} (${cnt})`;
  });
}

function renderAll() {
  updateDynamicCounters();
  renderHeroShowcase();
  renderCombos();
  renderProducts();
  renderCartUI();
}

function openDrawer() {
  document.getElementById("drawerBackdrop").classList.add("is-open");
  document.getElementById("cartDrawer").classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  document.getElementById("drawerBackdrop").classList.remove("is-open");
  document.getElementById("cartDrawer").classList.remove("is-open");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  loadExternalCatalog().then((loaded) => {
    if (!loaded) renderAll();
  });

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === "inc") {
      addToCart(id, 1);
    } else if (action === "dec") {
      addToCart(id, -1);
    } else if (action === "quick-wa") {
      quickWhatsAppItem(id);
    } else if (action === "spotlight-add") {
      addToCart(id, 1);
      openDrawer();
    }
  });

  document.getElementById("filterTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.category = tab.dataset.cat;
    document.querySelectorAll(".filter-tab").forEach((el) => {
      el.classList.toggle("is-active", el === tab);
    });
    renderProducts();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.delivery = e.target.value;
      document.querySelectorAll(".radio-pill").forEach((pill) => {
        pill.classList.toggle("is-selected", pill.querySelector("input").checked);
      });
      renderCartUI();
    });
  });

  document.getElementById("cityInput").addEventListener("input", (e) => {
    state.city = e.target.value;
    renderCartUI();
  });

  document.getElementById("headerCartBtn").addEventListener("click", openDrawer);
  document.getElementById("floatingOpenBtn").addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });
});
