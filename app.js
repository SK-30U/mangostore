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

const CART_STORAGE_KEY = "mangostore_order_v2";

const CATEGORY_META = [
  {
    slug: "oficina-gamer",
    label: "Oficina y Gamer",
    tagline: "PS5, PS4, Xbox, R36S y PC",
    theme: "cat-card--gamer",
    image: "assets/products/prod_control_ps5.webp",
    wide: true
  },
  {
    slug: "tablets-tv",
    label: "Tablets y TV",
    tagline: "Fire TV 4K, Roku y Tablets",
    theme: "cat-card--tv",
    image: "assets/products/prod_fire_tv_4k.webp"
  },
  {
    slug: "alexa-smart",
    label: "Alexa y Smart",
    tagline: "Echo Dot, Cámaras y LED",
    theme: "cat-card--smart",
    image: "assets/products/prod_echo_dot_5.webp"
  },
  {
    slug: "luz-apagones",
    label: "Luz y Carga",
    tagline: "Mini UPS 8h y Carga Apple",
    theme: "cat-card--energy",
    image: "assets/products/prod_mini_ups.webp"
  },
  {
    slug: "audio-relojes",
    label: "Audio y Relojes",
    tagline: "Audífonos, Karaoke y Aro LED",
    theme: "cat-card--audio",
    image: "assets/products/prod_audifonos_p9max.webp"
  },
  {
    slug: "carros-motos",
    label: "Carros y Motos",
    tagline: "Hidrojet, Intercom y Soporte",
    theme: "cat-card--auto",
    image: "assets/products/prod_hidrojet_portatil.webp"
  },
  {
    slug: "gadgets-regalos",
    label: "Gadgets y Regalos",
    tagline: "Astronauta, GPS y Hogar",
    theme: "cat-card--gifts",
    image: "assets/products/prod_astronauta.webp"
  }
];

const SPOTLIGHT_PREFERRED_IDS = [
  "prod-control-ps5",
  "prod-fire-tv",
  "prod-consola-r36s",
  "prod-ups"
];

const state = {
  category: "all",
  priceBand: "all",
  query: "",
  sort: "featured",
  cart: {},
  delivery: "Delivery en Maracaibo",
  city: "",
  spotlightIndex: 0,
  quickViewId: null
};

let spotlightTimer = null;
let toastTimer = null;
let revealObserver = null;

function restorePersistedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return;
    if (saved.cart && typeof saved.cart === "object") state.cart = saved.cart;
    if (typeof saved.delivery === "string") state.delivery = saved.delivery;
    if (typeof saved.city === "string") state.city = saved.city;
  } catch (_) {}
}

function persistState() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ cart: state.cart, delivery: state.delivery, city: state.city })
    );
  } catch (_) {}
}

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

function getItemById(id) {
  return ALL_ITEMS.find((item) => item.id === id);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCartEntries() {
  return Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = getItemById(id);
      return item ? { ...item, qty } : null;
    })
    .filter(Boolean);
}

function getCartTotals() {
  const entries = getCartEntries();
  const count = entries.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { entries, count, subtotal };
}

function bumpCartButton() {
  const btn = document.getElementById("headerCartBtn");
  if (!btn) return;
  btn.classList.remove("is-bumping");
  void btn.offsetWidth;
  btn.classList.add("is-bumping");
}

function showCartToast(message) {
  const toast = document.getElementById("cartToast");
  const msgEl = document.getElementById("cartToastMsg");
  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

function addToCart(id, delta = 1, notify = true) {
  const item = getItemById(id);
  if (!item) return;
  if (delta > 0 && item.inStock === false) return;
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  persistState();
  renderAll();
  if (state.quickViewId) {
    renderQuickViewBody(state.quickViewId);
  }
  if (delta > 0 && notify) {
    bumpCartButton();
    const shortName = item.name.length > 34 ? item.name.slice(0, 33) + "…" : item.name;
    showCartToast(`✓ Agregado: ${shortName}`);
  }
}

function buildWhatsAppUrl(entries, subtotal) {
  const lines = [
    "Hola MangoStore, vengo del Catálogo Web (mangostore.net) y quiero consultar/pedir:"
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

function getSpotlightItems() {
  const preferred = SPOTLIGHT_PREFERRED_IDS.map((id) => getProductById(id)).filter(Boolean);
  if (preferred.length >= 4) {
    return preferred.map((p) => ({
      id: p.id,
      sku: p.sku,
      label: p.name,
      categoryLabel: p.categoryLabel,
      price: p.price,
      marketPrice: p.marketPrice,
      image: p.image
    }));
  }
  return HERO_SPOTLIGHT.map((item) => {
    const match = getProductById(item.id);
    return {
      ...item,
      sku: match ? match.sku : "",
      categoryLabel: match ? match.categoryLabel : "Destacado"
    };
  });
}

function renderHeroShowcase() {
  const items = getSpotlightItems();
  if (items.length === 0) return;
  if (state.spotlightIndex >= items.length) state.spotlightIndex = 0;

  const current = items[state.spotlightIndex];
  const discPct =
    current.marketPrice > current.price
      ? Math.round(((current.marketPrice - current.price) / current.marketPrice) * 100)
      : 0;
  const qty = state.cart[current.id] || 0;

  const activeWrap = document.getElementById("heroSpotlightActive");
  if (activeWrap) {
    const actionBtn =
      qty > 0
        ? `<div class="qty-stepper" aria-label="Cantidad de ${current.label}">
             <button type="button" data-action="dec" data-id="${current.id}" aria-label="Restar">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${current.id}" aria-label="Sumar">+</button>
           </div>`
        : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${current.id}">+ Agregar</button>`;

    activeWrap.innerHTML = `
      <div class="stage-card__img-wrap" data-action="quick-view" data-id="${current.id}" role="button" tabindex="0" aria-label="Ver detalles de ${current.label}">
        <img src="${current.image}" alt="${current.label}" />
        ${discPct > 0 ? `<span class="stage-card__disc">-${discPct}%</span>` : ""}
      </div>
      <div class="stage-card__meta">
        <span class="stage-card__cat">${current.sku ? `${current.sku} · ` : ""}${current.categoryLabel}</span>
        <h3 class="stage-card__name" data-action="quick-view" data-id="${current.id}">${current.label}</h3>
        <div class="stage-card__prices">
          <span class="stage-card__price">$${current.price}</span>
          ${current.marketPrice > current.price ? `<span class="stage-card__ref">Ref. $${current.marketPrice}</span>` : ""}
        </div>
        <div class="stage-card__actions">
          ${actionBtn}
          <button type="button" class="btn btn--secondary btn--sm" data-action="quick-view" data-id="${current.id}">Ver detalle</button>
        </div>
      </div>
    `;
  }

  const grid = document.getElementById("heroShowcaseGrid");
  if (grid) {
    grid.innerHTML = items
      .map(
        (item, idx) => `
        <button
          type="button"
          role="tab"
          aria-selected="${idx === state.spotlightIndex}"
          class="stage-thumb ${idx === state.spotlightIndex ? "is-active" : ""}"
          data-action="spotlight-select"
          data-index="${idx}"
          aria-label="Destacar ${item.label} por $${item.price}"
        >
          <img src="${item.image}" alt="${item.label}" />
          <span class="stage-thumb__price">$${item.price}</span>
        </button>
      `
      )
      .join("");
  }
}

function startSpotlightRotation() {
  clearInterval(spotlightTimer);
  spotlightTimer = setInterval(() => {
    const items = getSpotlightItems();
    if (items.length <= 1) return;
    state.spotlightIndex = (state.spotlightIndex + 1) % items.length;
    renderHeroShowcase();
  }, 5500);
}

function renderCategoryExplorer() {
  const container = document.getElementById("categoryExplorer");
  if (!container) return;

  container.innerHTML = CATEGORY_META.map((cat) => {
    const cnt = PRODUCTS.filter((p) => p.category === cat.slug).length;
    return `
      <button
        type="button"
        class="cat-card ${cat.theme} ${cat.wide ? "cat-card--wide" : ""}"
        data-action="jump-category"
        data-cat="${cat.slug}"
      >
        <div class="cat-card__info">
          <span class="cat-card__count">${cnt} artículos</span>
          <span class="cat-card__title">${cat.label}</span>
          <span class="cat-card__cta">${cat.tagline}</span>
        </div>
        <div class="cat-card__thumb">
          <img src="${cat.image}" alt="${cat.label}" loading="lazy" />
        </div>
      </button>
    `;
  }).join("");
}

function renderCombos() {
  const grid = document.getElementById("combosGrid");
  if (!grid) return;

  const hasFlagshipTail = COMBOS.length % 3 === 1 && COMBOS.length > 3;

  grid.innerHTML = COMBOS.map((combo, idx) => {
    const qty = state.cart[combo.id] || 0;
    const agotado = combo.inStock === false;
    const isFlagship = hasFlagshipTail && idx === COMBOS.length - 1;
    const actionControl = agotado
      ? `<button type="button" class="btn btn--secondary btn--sm" disabled style="opacity:.55;cursor:not-allowed">Agotado</button>`
      : qty > 0
        ? `<div class="qty-stepper" aria-label="Cantidad de ${combo.name}">
             <button type="button" data-action="dec" data-id="${combo.id}" aria-label="Restar">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${combo.id}" aria-label="Sumar">+</button>
           </div>`
        : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${combo.id}">+ Agregar</button>`;

    const savings = combo.oldPrice - combo.price;
    return `
      <article class="combo-card ${combo.featured ? "combo-card--featured" : ""} ${isFlagship ? "combo-card--flagship" : ""}">
        <div>
          <div class="combo-card__badges">
            <span class="badge badge--${combo.badgeType}">${combo.badge}</span>
            ${savings > 0 ? `<span class="badge badge--red">Ahorras $${savings}</span>` : ""}
          </div>
          <div class="combo-card__thumbs">
            <img src="${combo.images[0]}" alt="${combo.name} artículo 1" loading="lazy" />
            <img src="${combo.images[1]}" alt="${combo.name} artículo 2" loading="lazy" />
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

function matchesPriceBand(price, band) {
  if (band === "under15") return price <= 15;
  if (band === "15to40") return price > 15 && price <= 40;
  if (band === "over40") return price > 40;
  return true;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const q = state.query.trim().toLowerCase();

  let filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const matchPrice = matchesPriceBand(p.price, state.priceBand);
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchPrice && matchQuery;
  });

  if (state.sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (state.sort === "savings") {
    filtered = [...filtered].sort((a, b) => {
      const pctA = a.marketPrice ? (a.marketPrice - a.price) / a.marketPrice : 0;
      const pctB = b.marketPrice ? (b.marketPrice - b.price) / b.marketPrice : 0;
      return pctB - pctA;
    });
  }

  const counterEl = document.getElementById("catalogResultCount");
  if (counterEl) {
    counterEl.textContent = `Mostrando ${filtered.length} de ${PRODUCTS.length} productos`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div>No encontramos productos con esos filtros${state.query ? ` ("${state.query}")` : ""}.</div>
        <button type="button" class="btn btn--primary btn--sm" data-action="reset-filters">Ver los ${PRODUCTS.length} productos</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const agotado = p.inStock === false;
      const saveAmt = p.marketPrice - p.price;
      const savePct = p.marketPrice > 0 ? Math.round((saveAmt / p.marketPrice) * 100) : 0;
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
          <div class="product-card__media" data-action="quick-view" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="product-card__tag">${p.sku} · ${p.categoryLabel}</span>
            ${
              agotado
                ? `<span class="product-card__saving" style="background:#555">Agotado</span>`
                : savePct > 0
                  ? `<span class="product-card__saving">-${savePct}%</span>`
                  : ""
            }
            <button type="button" class="product-card__qv" data-action="quick-view" data-id="${p.id}">Vista rápida</button>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title" data-action="quick-view" data-id="${p.id}">${p.name}</h3>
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

function renderQuickViewBody(productId) {
  const p = getProductById(productId);
  const content = document.getElementById("quickViewContent");
  if (!p || !content) return;

  const qty = state.cart[p.id] || 0;
  const saveAmt = Math.max(0, p.marketPrice - p.price);
  const savePct = p.marketPrice > 0 ? Math.round((saveAmt / p.marketPrice) * 100) : 0;

  const addControl =
    qty > 0
      ? `<div class="qty-stepper" style="justify-content:center;width:100%;height:44px">
           <button type="button" data-action="dec" data-id="${p.id}" style="width:44px;height:40px">−</button>
           <span style="min-width:44px;font-size:1rem">${qty}</span>
           <button type="button" data-action="inc" data-id="${p.id}" style="width:44px;height:40px">+</button>
         </div>`
      : `<button type="button" class="btn btn--lime btn--full" data-action="inc" data-id="${p.id}">+ Agregar ($${p.price})</button>`;

  content.innerHTML = `
    <div class="qv-media">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="qv-info">
      <div class="qv-meta-row">
        <span class="badge badge--orange">${p.sku} · ${p.categoryLabel}</span>
        ${savePct > 0 ? `<span class="badge badge--red">-${savePct}% vs mercado</span>` : ""}
      </div>
      <h2 id="qvTitle" class="qv-title">${p.name}</h2>
      <p class="qv-summary">${p.summary}</p>
      <ul class="product-card__points">
        ${p.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
      <div class="qv-price-box">
        <div>
          <span class="product-card__ref" style="display:block">Referencia mercado $${p.marketPrice}</span>
          <span class="qv-price-main">$${p.price}</span>
        </div>
        ${saveAmt > 0 ? `<span class="qv-save-badge">Ahorras $${saveAmt} hoy</span>` : ""}
      </div>
      <div class="qv-actions">
        ${addControl}
        <button type="button" class="btn btn--secondary btn--full" data-action="quick-wa" data-id="${p.id}">Pedir por WhatsApp</button>
      </div>
    </div>
  `;
}

function openQuickView(productId) {
  if (!getProductById(productId)) return;
  state.quickViewId = productId;
  renderQuickViewBody(productId);
  const backdrop = document.getElementById("quickViewBackdrop");
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  state.quickViewId = null;
  const backdrop = document.getElementById("quickViewBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  if (!document.getElementById("cartDrawer").classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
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
    list.innerHTML = `<div class="cart-empty">Tu carrito está vacío. Agrega un combo o elige cualquiera de nuestros artículos disponibles.</div>`;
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
  const heroTotal = document.getElementById("heroTotalCount");
  if (heroTotal) heroTotal.textContent = String(total);
  const kicker = document.getElementById("catalogKicker");
  if (kicker) kicker.textContent = `Catálogo Completo · ${total} Artículos con Código SKU`;
  const combosTitle = document.getElementById("combosTitle");
  if (combosTitle && COMBOS.length > 0) {
    const minPrice = Math.min(...COMBOS.map((c) => Number(c.price) || 999));
    combosTitle.textContent = `${COMBOS.length} Combos Oficiales desde $${minPrice}`;
  }
  const labels = {
    all: "Todos",
    "oficina-gamer": "Oficina y Gamer",
    "tablets-tv": "Tablets y TV",
    "alexa-smart": "Alexa y Smart",
    "luz-apagones": "Luz y Carga",
    "audio-relojes": "Audio y Relojes",
    "carros-motos": "Carros y Motos",
    "gadgets-regalos": "Gadgets y Regalos"
  };
  document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
    const slug = tab.dataset.cat;
    const base = labels[slug] || tab.textContent.replace(/\s*\(\d+\)$/, "");
    const cnt = slug === "all" ? total : PRODUCTS.filter((p) => p.category === slug).length;
    tab.textContent = `${base} (${cnt})`;
    tab.classList.toggle("is-active", slug === state.category);
  });
}

function jumpToCategory(slug) {
  state.category = slug;
  state.priceBand = "all";
  state.query = "";
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.hidden = true;
  document.querySelectorAll(".price-chip").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.price === "all");
  });
  updateDynamicCounters();
  renderProducts();
  const section = document.getElementById("catalogo");
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderHeaderMenus() {
  const desktopCat = document.getElementById("desktopCatDropdown");
  const mobileCat = document.getElementById("mobileCatList");
  const desktopCombo = document.getElementById("desktopComboDropdown");
  const mobileCombo = document.getElementById("mobileComboList");
  const mobileComboLbl = document.getElementById("mobileCombosAccLabel");

  if (mobileComboLbl) {
    mobileComboLbl.textContent = `Combos Oficiales (${COMBOS.length})`;
  }

  if (desktopCat) {
    desktopCat.innerHTML = `
      <div class="dd-grid">
        ${CATEGORY_META.map((cat) => {
          const cnt = PRODUCTS.filter((p) => p.category === cat.slug).length;
          return `
            <button type="button" class="dd-item" data-action="jump-category" data-cat="${cat.slug}">
              <img class="dd-item__img" src="${cat.image}" alt="${cat.label}" />
              <span class="dd-item__body">
                <span class="dd-item__title">${cat.label} (${cnt})</span>
                <span class="dd-item__sub">${cat.tagline}</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="dd-footer">
        <button type="button" class="dd-footer__link" data-action="shortcut-under15">Hasta $15</button>
        <button type="button" class="dd-footer__link" data-action="shortcut-savings">Mayor descuento</button>
        <button type="button" class="dd-footer__link" data-action="reset-filters">Ver los ${PRODUCTS.length} artículos →</button>
      </div>
    `;
  }

  if (mobileCat) {
    mobileCat.innerHTML = CATEGORY_META.map((cat) => {
      const cnt = PRODUCTS.filter((p) => p.category === cat.slug).length;
      return `
        <button type="button" class="mobile-cat-item" data-action="jump-category" data-cat="${cat.slug}">
          <img src="${cat.image}" alt="${cat.label}" />
          <div>
            <strong>${cat.label}</strong>
            <span>${cnt} artículos</span>
          </div>
        </button>
      `;
    }).join("");
  }

  if (desktopCombo) {
    desktopCombo.innerHTML = `
      <div class="dd-list">
        ${COMBOS.map((cb) => {
          const save = cb.oldPrice - cb.price;
          return `
            <button type="button" class="dd-item" data-action="jump-combos">
              <img class="dd-item__img" src="${cb.images[0]}" alt="${cb.name}" />
              <span class="dd-item__body">
                <span class="dd-item__title">${cb.name}</span>
                <span class="dd-item__sub">${save > 0 ? `Ahorras $${save} vs mercado` : cb.badge}</span>
              </span>
              <span class="dd-item__price">$${cb.price}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  if (mobileCombo) {
    mobileCombo.innerHTML = COMBOS.map(
      (cb) => `
      <button type="button" class="mobile-combo-item" data-action="jump-combos">
        <strong>${cb.name}</strong>
        <span>$${cb.price}</span>
      </button>
    `
    ).join("");
  }
}

function closeDesktopDropdowns() {
  document.querySelectorAll(".nav-dropdown.is-open").forEach((dd) => {
    dd.classList.remove("is-open");
    dd.querySelector(".nav-dropdown__trigger")?.setAttribute("aria-expanded", "false");
  });
}

function closeMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  const btn = document.getElementById("mobileMenuBtn");
  if (drawer) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  if (btn) {
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  }
}

function closeAllHeaderMenus() {
  closeDesktopDropdowns();
  closeMobileNav();
}

function renderAll() {
  updateDynamicCounters();
  renderHeaderMenus();
  renderHeroShowcase();
  renderCategoryExplorer();
  renderCombos();
  renderProducts();
  renderCartUI();
}

function openDrawer() {
  closeQuickView();
  closeAllHeaderMenus();
  document.getElementById("cartToast")?.classList.remove("is-visible");
  clearTimeout(toastTimer);
  document.getElementById("drawerBackdrop").classList.add("is-open");
  document.getElementById("cartDrawer").classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  document.getElementById("drawerBackdrop").classList.remove("is-open");
  document.getElementById("cartDrawer").classList.remove("is-open");
  document.body.style.overflow = "";
}

function initScrollReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-revealed"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
  );
  nodes.forEach((el) => revealObserver.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  restorePersistedState();

  const cityInput = document.getElementById("cityInput");
  if (cityInput && state.city) cityInput.value = state.city;
  document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.checked = radio.value === state.delivery;
    const pill = radio.closest(".radio-pill");
    if (pill) pill.classList.toggle("is-selected", radio.checked);
  });

  loadExternalCatalog().then((loaded) => {
    if (!loaded) renderAll();
  });
  startSpotlightRotation();
  initScrollReveal();

  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
    },
    { passive: true }
  );

  // Desplegables de escritorio (clic y cierre fuera)
  document.querySelectorAll(".nav-dropdown").forEach((dd) => {
    const trigger = dd.querySelector(".nav-dropdown__trigger");
    if (!trigger) return;
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains("is-open");
      closeDesktopDropdowns();
      if (willOpen) {
        dd.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Botón hamburguesa móvil + acordeones desplegables
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !mobileNavDrawer.classList.contains("is-open");
      mobileNavDrawer.classList.toggle("is-open", willOpen);
      mobileNavDrawer.setAttribute("aria-hidden", String(!willOpen));
      mobileMenuBtn.classList.toggle("is-open", willOpen);
      mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  document.querySelectorAll(".mobile-acc__head").forEach((head) => {
    head.addEventListener("click", () => {
      const acc = head.closest(".mobile-acc");
      if (!acc) return;
      const willOpen = !acc.classList.contains("is-open");
      acc.classList.toggle("is-open", willOpen);
      head.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.querySelectorAll("[data-close-mobile]").forEach((el) => {
    el.addEventListener("click", closeMobileNav);
  });

  const heroStage = document.querySelector(".hero__stage");
  if (heroStage) {
    heroStage.addEventListener("mouseenter", () => clearInterval(spotlightTimer));
    heroStage.addEventListener("mouseleave", startSpotlightRotation);
  }

  document.getElementById("stagePrevBtn")?.addEventListener("click", () => {
    const items = getSpotlightItems();
    state.spotlightIndex = (state.spotlightIndex - 1 + items.length) % items.length;
    renderHeroShowcase();
  });

  document.getElementById("stageNextBtn")?.addEventListener("click", () => {
    const items = getSpotlightItems();
    state.spotlightIndex = (state.spotlightIndex + 1) % items.length;
    renderHeroShowcase();
  });

  document.body.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-dropdown")) {
      closeDesktopDropdowns();
    }
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === "inc") {
      e.stopPropagation();
      addToCart(id, 1, true);
    } else if (action === "dec") {
      e.stopPropagation();
      addToCart(id, -1, false);
    } else if (action === "quick-wa") {
      e.stopPropagation();
      quickWhatsAppItem(id);
    } else if (action === "quick-view") {
      e.stopPropagation();
      openQuickView(id);
    } else if (action === "spotlight-select") {
      state.spotlightIndex = Number(btn.dataset.index) || 0;
      renderHeroShowcase();
    } else if (action === "jump-category") {
      closeAllHeaderMenus();
      jumpToCategory(btn.dataset.cat || "all");
    } else if (action === "jump-combos") {
      closeAllHeaderMenus();
      document.getElementById("combos")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "shortcut-under15") {
      closeAllHeaderMenus();
      state.category = "all";
      state.priceBand = "under15";
      state.sort = "price-asc";
      document.getElementById("sortSelect").value = "price-asc";
      document.querySelectorAll(".price-chip").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.price === "under15");
      });
      updateDynamicCounters();
      renderProducts();
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "shortcut-savings") {
      closeAllHeaderMenus();
      state.category = "all";
      state.priceBand = "all";
      state.sort = "savings";
      document.getElementById("sortSelect").value = "savings";
      document.querySelectorAll(".price-chip").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.price === "all");
      });
      updateDynamicCounters();
      renderProducts();
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "reset-filters") {
      closeAllHeaderMenus();
      jumpToCategory("all");
    }
  });

  document.getElementById("filterTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.category = tab.dataset.cat;
    updateDynamicCounters();
    renderProducts();
  });

  document.querySelectorAll(".price-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.priceBand = chip.dataset.price;
      document.querySelectorAll(".price-chip").forEach((el) => {
        el.classList.toggle("is-active", el === chip);
      });
      renderProducts();
    });
  });

  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    clearBtn.hidden = !state.query.trim();
    renderProducts();
  });

  clearBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    clearBtn.hidden = true;
    renderProducts();
    searchInput.focus();
  });

  document.getElementById("headerSearchBtn")?.addEventListener("click", () => {
    closeAllHeaderMenus();
    setTimeout(() => searchInput.focus(), 350);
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
      persistState();
      renderCartUI();
    });
  });

  cityInput.addEventListener("input", (e) => {
    state.city = e.target.value;
    persistState();
    renderCartUI();
  });

  document.getElementById("headerCartBtn").addEventListener("click", openDrawer);
  document.getElementById("floatingOpenBtn").addEventListener("click", openDrawer);
  document.getElementById("cartToastBtn").addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.getElementById("closeQuickViewBtn").addEventListener("click", closeQuickView);
  document.getElementById("quickViewBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "quickViewBackdrop") closeQuickView();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllHeaderMenus();
      closeQuickView();
      closeDrawer();
    }
  });
});


