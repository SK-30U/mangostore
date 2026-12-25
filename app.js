let WHATSAPP_NUMBER = "584146470072";
let HERO_SPOTLIGHT = [
  {
    "id": "prod-control-ps4",
    "label": "Control PS4 DualShock",
    "price": 20,
    "image": "assets/products/prod_control_ps4.webp"
  },
  {
    "id": "prod-philips-60w-gan",
    "label": "Philips 60W GaN + 2m",
    "price": 22,
    "image": "assets/products/prod_philips_60w_gan.webp"
  },
  {
    "id": "prod-roku-4k",
    "label": "Roku Stick 4K+",
    "price": 42,
    "image": "assets/products/prod_roku_4k.webp"
  },
  {
    "id": "prod-fire-tv",
    "label": "Fire TV Stick 4K",
    "price": 43,
    "image": "assets/products/prod_fire_tv_4k.webp"
  }
];
let COMBOS = [
  {
    "id": "combo-fibra-streaming",
    "sku": "CB-08",
    "name": "Combo Fibra Wi-Fi 6 + Roku 4K+",
    "badge": "Ahorro en Combo",
    "badgeType": "green",
    "price": 81,
    "oldPrice": 85,
    "featured": true,
    "images": [
      "assets/products/prod_router_wifi6.webp",
      "assets/products/prod_roku_4k.webp"
    ],
    "items": [
      "Router Linksys AX2200 Gigabit Wi-Fi 6 + Mesh ($43)",
      "Roku Streaming Stick 4K / 4K+ con Control por Voz ($42)",
      "Ahorro real ($85 → $81) · Internet Wi-Fi 6 estable y TV 4K sin lag"
    ],
    "inStock": true,
    "priceVerification": "mayorista_confirmado",
    "internalSum": 85
  },
  {
    "id": "combo-alexa",
    "sku": "CB-01",
    "name": "Combo Casa Smart Alexa",
    "badge": "Favorito Smart",
    "badgeType": "green",
    "price": 58,
    "oldPrice": 61,
    "featured": true,
    "images": [
      "assets/products/prod_echo_pop.webp",
      "assets/products/prod_bombillo_smart.webp"
    ],
    "items": [
      "Amazon Echo Pop con Alexa ($52)",
      "Bombillo Inteligente Wi-Fi RGB (Alexa) ($9)",
      "Ahorro real ($61 → $58) · Ahorro real sobre precios individuales"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 61
  },
  {
    "id": "combo-casa",
    "sku": "CB-02",
    "name": "Combo Casa Práctica 3 en 1",
    "badge": "Ahorro Real $39",
    "badgeType": "yellow",
    "price": 39,
    "oldPrice": 42,
    "featured": false,
    "images": [
      "assets/products/prod_bulb_cam.webp",
      "assets/products/prod_dispensador_agua.webp"
    ],
    "items": [
      "Cámara Inalámbrica tipo Bombillo 360° ($25)",
      "Dispensador Eléctrico Recargable de Agua ($8)",
      "Bombillo Inteligente Wi-Fi RGB (Alexa) ($9)",
      "Ahorro real ($42 → $39) · Cámara 360° + Dispensador + Bombillo Smart"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 42
  },
  {
    "id": "combo-apple",
    "sku": "CB-03",
    "name": "Combo Carga Apple Original",
    "badge": "Original Apple",
    "badgeType": "orange",
    "price": 46,
    "oldPrice": 49,
    "featured": false,
    "images": [
      "assets/products/prod_apple_20w_solo.webp",
      "assets/products/prod_apple_cable_solo.webp"
    ],
    "items": [
      "Cargador Apple 20W USB-C Original ($24)",
      "Cable Apple USB-C a Lightning 1 m Original ($25)",
      "Ahorro real ($49 → $46) · Protege la salud de tu batería con carga original"
    ],
    "inStock": true,
    "priceVerification": "mayorista_confirmado",
    "internalSum": 49
  },
  {
    "id": "combo-apagon",
    "sku": "CB-04",
    "name": "Combo Anti-Apagón Pro",
    "badge": "Más buscado",
    "badgeType": "green",
    "price": 45,
    "oldPrice": 48,
    "featured": false,
    "images": [
      "assets/products/prod_mini_ups.webp",
      "assets/products/prod_mini_fan.webp"
    ],
    "items": [
      "Mini UPS para Fibra Óptica (hasta 8 horas) ($36)",
      "Mini Ventilador Turbo Recargable con Pantalla ($12)",
      "Ahorro real ($48 → $45) · Internet activo y aire fresco sin luz"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 48
  },
  {
    "id": "combo-moto",
    "sku": "CB-05",
    "name": "Combo Moto Segura 2 en 1",
    "badge": "Favorito Motos",
    "badgeType": "orange",
    "price": 19,
    "oldPrice": 21,
    "featured": false,
    "images": [
      "assets/products/prod_soporte_moto.webp",
      "assets/products/prod_candado_alarma.webp"
    ],
    "items": [
      "Soporte Antivibración 6 Garras para Moto y Bicicleta ($9)",
      "Candado de Alarma Sonora 110 dB (Moto y Portón) ($12)",
      "Ahorro real ($21 → $19) · Protege tu celular y tu moto en un solo combo"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 21
  },
  {
    "id": "combo-creador",
    "sku": "CB-06",
    "name": "Combo Creador de Contenido",
    "badge": "Ahorro Real",
    "badgeType": "green",
    "price": 28,
    "oldPrice": 31,
    "featured": false,
    "images": [
      "assets/products/prod_aro_luz_26cm.webp",
      "assets/products/prod_microfono_inalambrico.webp"
    ],
    "items": [
      "Aro de Luz LED 26 cm con Trípode y Soporte ($16)",
      "Micrófonos Inalámbricos Solapa Dual (2 Transmisores + Receptor) ($15)",
      "Ahorro real ($31 → $28) · Graba Reels, clases y ventas con luz y audio pro"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 31
  },
  {
    "id": "combo-setup-gamer-rgb",
    "sku": "CB-07",
    "name": "Combo Setup Gamer RGB 3 en 1",
    "badge": "Nuevo · Gamer",
    "badgeType": "green",
    "price": 46,
    "oldPrice": 50,
    "featured": false,
    "images": [
      "assets/products/prod_combo_gamer_rgb.webp",
      "assets/products/prod_audifonos_gamer_rgb.webp"
    ],
    "items": [
      "Combo Teclado + Mouse Gamer RGB Iluminado ($15)",
      "Audífonos Diadema Gamer RGB con Micrófono (PS4 / PS5 / Xbox / PC) ($19)",
      "Mousepad Gamer XL Antideslizante con Borde LED RGB (80 × 30 cm) ($16)",
      "Ahorro real ($50 → $46) · Setup gamer RGB completo listo para jugar"
    ],
    "inStock": true,
    "priceVerification": "lista_publica_verificada",
    "internalSum": 50
  }
];
let PRODUCTS = [
  {
    "id": "prod-fire-tv",
    "sku": "MS-01",
    "name": "Amazon Fire TV Stick 4K (3ra Generación)",
    "category": "tablets-tv",
    "categoryLabel": "Tablets y TV",
    "price": 43,
    "image": "assets/products/prod_fire_tv_4k.webp",
    "summary": "Convierte cualquier televisor en Smart TV 4K rápida con control remoto por voz Alexa.",
    "points": [
      "Compatible con Netflix, YouTube, Disney+, Prime y más",
      "Incluye control remoto por voz Alexa y conexión directa HDMI"
    ],
    "inStock": true,
    "priceVerification": "detal_1u_verificado_dic2026",
    "marketPrice": 51
  },
  {
    "id": "prod-android-tv",
    "sku": "MS-02",
    "name": "Android TV Stick 4K Ultra HD",
    "category": "tablets-tv",
    "categoryLabel": "Tablets y TV",
    "price": 38,
    "image": "assets/products/prod_android_tv_stick.webp",
    "summary": "Opción económica en resolución 4K con Google Play Store y control remoto incluido.",
    "points": [
      "Conexión Wi-Fi doble banda y puerto HDMI directo",
      "Ideal para darle nueva vida a cualquier televisor"
    ],
    "inStock": true,
    "priceVerification": "detal_1u_verificado_dic2026",
    "marketPrice": 38
  },
  {
    "id": "prod-tablet-alcatel",
    "sku": "MS-03",
    "name": "Tablet Alcatel Tab 7\" (32 GB · Android)",
    "category": "tablets-tv",
    "categoryLabel": "Tablets y TV",
    "price": 57,
    "image": "assets/products/prod_tablet_alcatel_7.webp",
    "summary": "Tablet compacta con soporte trasero integrado, ideal para niños, tareas y videos.",
    "points": [
      "32 GB de almacenamiento, Wi-Fi y doble cámara",
      "La opción más económica y confiable de nuestra línea de tablets"
    ],
    "inStock": true,
    "priceVerification": "detal_1u_verificado_dic2026",
    "marketPrice": 58
  },
  {
    "id": "prod-tablet-kids",
    "sku": "MS-04",
    "name": "Tablet 7\" + Cover Protector (32 GB / 8 GB RAM)",
    "category": "tablets-tv",
    "categoryLabel": "Tablets y TV",
    "price": 70,
    "image": "assets/products/prod_tablet_kids.webp",
    "summary": "Procesador Octa Core, Android, Wi-Fi, Bluetooth y estuche protector incluido.",
    "points": [
      "Lista para tareas escolares, YouTube Kids y juegos",
      "Estuche resistente con soporte tipo atril incluido"
    ],
    "inStock": true,
    "priceVerification": "detal_1u_verificado_dic2026",
    "marketPrice": 75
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

const FX_CACHE_KEY = "mangostore_fx_v1";
const FX_STATE = {
  bcv: 948.97,
  gapFactor: 1.17,
  loaded: false
};

function getBcvUsd(divisaPrice) {
  const n = Number(divisaPrice) || 0;
  if (n <= 0) return 0;
  return Math.ceil(n * FX_STATE.gapFactor);
}

function getBcvBs(divisaPrice) {
  return Math.round(getBcvUsd(divisaPrice) * FX_STATE.bcv);
}

function formatBs(amount) {
  return "Bs. " + Math.round(Number(amount) || 0).toLocaleString("es-VE");
}

function getActiveUnitPrice(divisaPrice) {
  return state.paymentMethod === "bcv" ? getBcvUsd(divisaPrice) : Number(divisaPrice) || 0;
}

async function loadLiveFxRates() {
  try {
    const cached = JSON.parse(localStorage.getItem(FX_CACHE_KEY) || "null");
    if (cached && cached.ts && Date.now() - cached.ts < 2 * 60 * 60 * 1000 && cached.bcv > 10 && cached.gapFactor >= 1.05) {
      FX_STATE.bcv = cached.bcv;
      FX_STATE.gapFactor = cached.gapFactor;
      FX_STATE.loaded = true;
      renderAll();
      return;
    }
  } catch (_) {}
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch("https://ve.dolarapi.com/v1/dolares", { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) return;
    const arr = await res.json();
    if (!Array.isArray(arr)) return;
    const ofi = arr.find((x) => x.fuente === "oficial");
    const mkt = arr.find((x) => x.fuente === "paralelo");
    const bcv = Number(ofi && ofi.promedio);
    const refMkt = Number(mkt && mkt.promedio);
    if (Number.isFinite(bcv) && bcv > 10) {
      FX_STATE.bcv = bcv;
      if (Number.isFinite(refMkt) && refMkt > bcv) {
        const rawGap = refMkt / bcv;
        const clamped = Math.min(1.65, Math.max(1.05, rawGap * 1.015));
        FX_STATE.gapFactor = Number(clamped.toFixed(4));
      }
      FX_STATE.loaded = true;
      try {
        localStorage.setItem(FX_CACHE_KEY, JSON.stringify({ bcv: FX_STATE.bcv, gapFactor: FX_STATE.gapFactor, ts: Date.now() }));
      } catch (_) {}
      renderAll();
      if (state.quickViewId) renderQuickViewBody(state.quickViewId);
    }
  } catch (_) {}
}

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
  "prod-control-ps4",
  "prod-philips-60w-gan",
  "prod-roku-4k",
  "prod-fire-tv"
];

const state = {
  category: "all",
  priceBand: "all",
  query: "",
  sort: "featured",
  cart: {},
  paymentMethod: "divisas",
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
    if (saved.paymentMethod === "divisas" || saved.paymentMethod === "bcv") state.paymentMethod = saved.paymentMethod;
    if (typeof saved.delivery === "string") state.delivery = saved.delivery;
    if (typeof saved.city === "string") state.city = saved.city;
  } catch (_) {}
}

function persistState() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ cart: state.cart, paymentMethod: state.paymentMethod, delivery: state.delivery, city: state.city })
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
    if (data.pricingPolicy && !FX_STATE.loaded) {
      if (Number(data.pricingPolicy.fallbackBcvRate) > 10) FX_STATE.bcv = Number(data.pricingPolicy.fallbackBcvRate);
      if (Number(data.pricingPolicy.fallbackGapFactor) >= 1.05) FX_STATE.gapFactor = Number(data.pricingPolicy.fallbackGapFactor);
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
  const subtotalDivisas = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const subtotalBcv = entries.reduce((sum, item) => sum + getBcvUsd(item.price) * item.qty, 0);
  const subtotal = state.paymentMethod === "bcv" ? subtotalBcv : subtotalDivisas;
  const subtotalBs = Math.round(subtotalBcv * FX_STATE.bcv);
  return { entries, count, subtotal, subtotalDivisas, subtotalBcv, subtotalBs };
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
  const isBcv = state.paymentMethod === "bcv";
  const lines = [
    "Hola MangoStore, vengo del Catálogo Web (mangostore.net) y quiero consultar/pedir:"
  ];
  if (entries.length > 0) {
    lines.push("");
    entries.forEach((item) => {
      const unit = isBcv ? getBcvUsd(item.price) : item.price;
      lines.push(`• ${item.qty}x [${item.sku}] ${item.name} ($${unit * item.qty}${isBcv ? " BCV" : " divisas"})`);
    });
    lines.push("");
    if (isBcv) {
      const totalBs = Math.round(subtotal * FX_STATE.bcv);
      lines.push(`Método de pago: Bolívares — Pago Móvil / Transferencia (Tasa BCV)`);
      lines.push(`Total BCV estimado: $${subtotal} (${formatBs(totalBs)})`);
    } else {
      lines.push(`Método de pago: Oferta en Divisas (Efectivo USD o Binance)`);
      lines.push(`Total Oferta en Divisas: $${subtotal}`);
    }
    lines.push(`Modalidad: ${state.delivery}`);
    if (state.city.trim()) {
      lines.push(`Ciudad / Zona: ${state.city.trim()}`);
    }
    lines.push("");
    lines.push("¿Me confirman disponibilidad para concretar el pago?");
  } else {
    lines.push("Quisiera información de los productos y combos disponibles.");
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function quickWhatsAppItem(itemId) {
  const item = getItemById(itemId);
  if (!item) return;
  const unit = getActiveUnitPrice(item.price);
  const url = buildWhatsAppUrl([{ ...item, qty: 1 }], unit);
  window.open(url, "_blank", "noopener,noreferrer");
}

function getSpotlightItems() {
  if (Array.isArray(HERO_SPOTLIGHT) && HERO_SPOTLIGHT.length > 0) {
    return HERO_SPOTLIGHT.map((item) => {
      const match = getProductById(item.id);
      return {
        ...item,
        sku: match ? match.sku : "",
        categoryLabel: match ? match.categoryLabel : "Destacado"
      };
    });
  }
  return SPOTLIGHT_PREFERRED_IDS.map((id) => getProductById(id)).filter(Boolean).map((p) => ({
    id: p.id,
    sku: p.sku,
    label: p.name,
    categoryLabel: p.categoryLabel,
    price: p.price,
    image: p.image
  }));
}

function renderHeroShowcase() {
  const items = getSpotlightItems();
  if (items.length === 0) return;
  if (state.spotlightIndex >= items.length) state.spotlightIndex = 0;

  const current = items[state.spotlightIndex];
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
        <img src="${current.image}" alt="${current.label}" width="360" height="360" decoding="async" fetchpriority="high" />
      </div>
      <div class="stage-card__meta">
        <span class="stage-card__cat">${current.sku ? `${current.sku} · ` : ""}${current.categoryLabel}</span>
        <h3 class="stage-card__name" data-action="quick-view" data-id="${current.id}">${current.label}</h3>
        <div class="stage-card__prices" style="flex-direction:column;align-items:flex-start;gap:2px">
          <span class="price-divisa-tag">Oferta en Divisas</span>
          <span class="stage-card__price">$${current.price}</span>
          <span class="price-bcv-line">Pago Móvil BCV: <strong>$${getBcvUsd(current.price)}</strong></span>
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
          <img src="${item.image}" alt="${item.label}" width="88" height="88" decoding="async" />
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
          <img src="${cat.image}" alt="${cat.label}" width="120" height="120" loading="lazy" decoding="async" />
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

    const sepTotal = combo.internalSum || combo.oldPrice;
    const savings = sepTotal - combo.price;
    return `
      <article class="combo-card ${combo.featured ? "combo-card--featured" : ""} ${isFlagship ? "combo-card--flagship" : ""}">
        <div>
          <div class="combo-card__badges">
            <span class="badge badge--${combo.badgeType}">${combo.badge}</span>
            ${savings > 0 ? `<span class="badge badge--red">Ahorras $${savings}</span>` : ""}
          </div>
          <div class="combo-card__thumbs">
            <img src="${combo.images[0]}" alt="${combo.name} artículo 1" width="140" height="140" loading="lazy" decoding="async" />
            <img src="${combo.images[1]}" alt="${combo.name} artículo 2" width="140" height="140" loading="lazy" decoding="async" />
          </div>
          <h3 class="combo-card__title">${combo.name}</h3>
          <ul class="combo-card__items">
            ${combo.items.map((txt) => `<li>${txt}</li>`).join("")}
          </ul>
        </div>
        <div class="combo-card__footer">
          <div class="price-row" style="flex-direction:column;align-items:flex-start;gap:2px">
            <span class="price-divisa-tag">Oferta en Divisas</span>
            <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap">
              <span class="price-current">$${combo.price}</span>
              <span class="price-old">Por separado $${sepTotal}</span>
            </div>
            <span class="price-bcv-line">Pago Móvil BCV: <strong>$${getBcvUsd(combo.price)}</strong></span>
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
            <img src="${p.image}" alt="${p.name}" width="360" height="360" loading="lazy" decoding="async" />
            <span class="product-card__tag">${p.sku} · ${p.categoryLabel}</span>
            ${agotado ? `<span class="product-card__saving" style="background:#555">Agotado</span>` : ""}
            <button type="button" class="product-card__qv" data-action="quick-view" data-id="${p.id}">Vista rápida</button>
          </div>
          <div class="product-card__body">
            ${p.dispatchTier === "verified_mcbo"
              ? '<span class="dispatch-pill dispatch-pill--mcbo">✓ Entrega hoy · Maracaibo</span>'
              : (p.dispatchTier === "on_request"
                  ? '<span class="dispatch-pill dispatch-pill--ask">Consultar disponibilidad</span>'
                  : "")}
            <h3 class="product-card__title" data-action="quick-view" data-id="${p.id}">${p.name}</h3>
            <p class="product-card__summary">${p.summary}</p>
            <ul class="product-card__points">
              ${p.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="product-card__footer">
              <div class="product-card__price-wrap">
                <span class="price-divisa-tag">Oferta en Divisas</span>
                <span class="product-card__price">$${p.price}</span>
                <span class="price-bcv-line">Pago Móvil BCV: <strong>$${getBcvUsd(p.price)}</strong></span>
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
      <img src="${p.image}" alt="${p.name}" width="420" height="420" decoding="async" />
    </div>
    <div class="qv-info">
      <div class="qv-meta-row">
        <span class="badge badge--orange">${p.sku} · ${p.categoryLabel}</span>
        ${p.dispatchTier === "verified_mcbo"
          ? '<span class="dispatch-pill dispatch-pill--mcbo" style="margin:0">✓ Entrega hoy · Maracaibo</span>'
          : (p.dispatchTier === "on_request"
              ? '<span class="dispatch-pill dispatch-pill--ask" style="margin:0">Consultar disponibilidad</span>'
              : "")}
      </div>
      <h2 id="qvTitle" class="qv-title">${p.name}</h2>
      <p class="qv-summary">${p.summary}</p>
      <ul class="product-card__points">
        ${p.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
      <div class="qv-price-box">
        <div>
          <span class="price-divisa-tag">Oferta en Divisas · Efectivo USD o Binance</span>
          <span class="qv-price-main" style="display:block">$${p.price}</span>
        </div>
        <div class="qv-price-bcv">
          Pago Móvil / Transferencia (Tasa BCV): <strong>$${getBcvUsd(p.price)}</strong> · <strong>${formatBs(getBcvBs(p.price))}</strong>
        </div>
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
  const { entries, count, subtotal, subtotalDivisas, subtotalBcv, subtotalBs } = getCartTotals();
  const isBcv = state.paymentMethod === "bcv";

  document.getElementById("headerCartCount").textContent = String(count);

  const floatingBar = document.getElementById("floatingBar");
  document.getElementById("floatingCount").textContent =
    count === 1 ? "1 artículo en tu pedido" : `${count} artículos en tu pedido`;
  document.getElementById("floatingTotal").textContent = isBcv ? `$${subtotal} BCV` : `$${subtotal}`;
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
          <span class="cart-item__price">$${isBcv ? getBcvUsd(item.price) : item.price} c/u · Subtotal: $${(isBcv ? getBcvUsd(item.price) : item.price) * item.qty}${isBcv ? " BCV" : " divisas"}</span>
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

  const totalLbl = document.getElementById("drawerTotalLabel");
  if (totalLbl) totalLbl.textContent = isBcv ? "Total Pago Móvil (BCV)" : "Total Oferta en Divisas";
  const payNote = document.getElementById("paymentMethodNote");
  if (payNote) {
    payNote.textContent = isBcv
      ? `Equivalente estimado a tasa oficial BCV vigente (Bs. ${FX_STATE.bcv.toFixed(2)}).`
      : "Precio Oferta en Divisas: Efectivo USD o Binance.";
  }
  document.getElementById("drawerSubtotal").textContent = isBcv ? `$${subtotalBcv} BCV` : `$${subtotalDivisas}`;
  const bsEl = document.getElementById("drawerSubtotalBs");
  if (bsEl) {
    if (isBcv && entries.length > 0) {
      bsEl.textContent = `Aprox. ${formatBs(subtotalBs)}`;
      bsEl.hidden = false;
    } else {
      bsEl.hidden = true;
    }
  }
  const waBtn = document.getElementById("drawerWhatsAppBtn");
  waBtn.href = buildWhatsAppUrl(entries, subtotal);
  waBtn.textContent =
    entries.length > 0
      ? (isBcv ? `Enviar pedido ($${subtotalBcv} BCV) por WhatsApp` : `Enviar pedido ($${subtotalDivisas} divisas) por WhatsApp`)
      : "Consultar disponibilidad por WhatsApp";
}

function updateDynamicCounters() {
  const total = PRODUCTS.length;
  const navLink = document.getElementById("navCatalogLink");
  if (navLink) navLink.textContent = `Catálogo (${total})`;
  const heroTotal = document.getElementById("heroTotalCount");
  if (heroTotal) heroTotal.textContent = String(total);
  const kicker = document.getElementById("catalogKicker");
  if (kicker) kicker.textContent = `Catálogo Completo · ${total} Artículos Disponibles`;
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
              <img class="dd-item__img" src="${cat.image}" alt="${cat.label}" width="44" height="44" loading="lazy" decoding="async" />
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
        <button type="button" class="dd-footer__link" data-action="jump-combos">8 Combos Oficiales</button>
        <button type="button" class="dd-footer__link" data-action="reset-filters">Ver los ${PRODUCTS.length} artículos →</button>
      </div>
    `;
  }

  if (mobileCat) {
    mobileCat.innerHTML = CATEGORY_META.map((cat) => {
      const cnt = PRODUCTS.filter((p) => p.category === cat.slug).length;
      return `
        <button type="button" class="mobile-cat-item" data-action="jump-category" data-cat="${cat.slug}">
          <img src="${cat.image}" alt="${cat.label}" width="44" height="44" loading="lazy" decoding="async" />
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
          const save = (cb.internalSum || cb.oldPrice) - cb.price;
          return `
            <button type="button" class="dd-item" data-action="jump-combos">
              <img class="dd-item__img" src="${cb.images[0]}" alt="${cb.name}" width="44" height="44" loading="lazy" decoding="async" />
              <span class="dd-item__body">
                <span class="dd-item__title">${cb.name}</span>
                <span class="dd-item__sub">${save > 0 ? `Ahorras $${save} en combo` : cb.badge}</span>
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

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.checked = radio.value === state.paymentMethod;
    const pill = radio.closest(".radio-pill");
    if (pill) pill.classList.toggle("is-selected", radio.checked);
  });

  loadExternalCatalog().then((loaded) => {
    if (!loaded) renderAll();
    const urlCat = new URLSearchParams(window.location.search).get("cat");
    if (urlCat && CATEGORY_META.some((c) => c.slug === urlCat)) {
      jumpToCategory(urlCat);
    }
    loadLiveFxRates();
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
      document.getElementById("combos")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.paymentMethod = e.target.value === "bcv" ? "bcv" : "divisas";
      document.querySelectorAll('.payment-box .radio-pill').forEach((pill) => {
        pill.classList.toggle("is-selected", pill.querySelector("input").checked);
      });
      persistState();
      renderCartUI();
    });
  });

  document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.delivery = e.target.value;
      document.querySelectorAll('.delivery-box .radio-pill').forEach((pill) => {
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


