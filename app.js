const WHATSAPP_NUMBER = "584146470072";

const HERO_SPOTLIGHT = [
  {
    id: "prod-echo-pop",
    label: "Alexa Echo Pop",
    price: 39,
    marketPrice: 55,
    image: "assets/products/prod_echo_pop.webp"
  },
  {
    id: "prod-tablet-kids",
    label: "Tablet Kids 7\"",
    price: 59,
    marketPrice: 80,
    image: "assets/products/prod_tablet_kids.webp"
  },
  {
    id: "prod-fire-tv",
    label: "Fire TV Stick 4K",
    price: 45,
    marketPrice: 60,
    image: "assets/products/prod_fire_tv_4k.webp"
  },
  {
    id: "prod-ups",
    label: "Mini UPS 8 horas",
    price: 21,
    marketPrice: 29,
    image: "assets/products/prod_mini_ups.webp"
  }
];

const COMBOS = [
  {
    id: "combo-alexa",
    name: "Combo Casa Smart Alexa",
    badge: "Favorito Smart",
    badgeType: "green",
    price: 45,
    oldPrice: 67,
    featured: true,
    images: ["assets/products/prod_echo_pop.webp", "assets/products/prod_bombillo_smart.webp"],
    items: [
      "Amazon Echo Pop con asistente Alexa",
      "Bombillo Inteligente Wi-Fi RGB",
      "Controla música y luces con tu voz"
    ]
  },
  {
    id: "combo-casa",
    name: "Combo Casa Práctica",
    badge: "Desde $25",
    badgeType: "yellow",
    price: 25,
    oldPrice: 36,
    featured: false,
    images: ["assets/products/prod_bulb_cam.webp", "assets/products/prod_dispensador_agua.webp"],
    items: [
      "Cámara Inalámbrica tipo Bombillo 360°",
      "Dispensador Eléctrico de Agua",
      "Cable USB-C reforzado de regalo"
    ]
  },
  {
    id: "combo-apagon",
    name: "Combo Anti-Apagón Pro",
    badge: "Más buscado",
    badgeType: "orange",
    price: 30,
    oldPrice: 44,
    featured: false,
    images: ["assets/products/prod_mini_ups.webp", "assets/products/prod_mini_fan.webp"],
    items: [
      "Mini UPS fibra óptica (hasta 8 horas)",
      "Mini Ventilador Turbo recargable",
      "Internet activo y aire fresco sin luz"
    ]
  },
  {
    id: "combo-regalo",
    name: "Combo Regalo Tech",
    badge: "Ahorro real",
    badgeType: "green",
    price: 29,
    oldPrice: 44,
    featured: false,
    images: ["assets/products/prod_smartwatch.webp", "assets/products/prod_redmi_buds.webp"],
    items: [
      "Reloj Inteligente Ultra (llamadas)",
      "Audífonos Inalámbricos Bluetooth",
      "Regalo completo por menos de $30"
    ]
  }
];

const PRODUCTS = [
  // Alexa y Hogar Smart (4)
  {
    id: "prod-echo-pop",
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

  // Tablets y TV (3)
  {
    id: "prod-tablet-kids",
    name: "Tablet Infantil 7\" Kids (Funda Antigolpes)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 59,
    marketPrice: 80,
    image: "assets/products/prod_tablet_kids.webp",
    summary: "Tablet educativa con estuche protector grueso con asa, control parental y Wi-Fi.",
    points: [
      "Lista para tareas escolares, YouTube Kids y juegos",
      "Estuche resistente a caídas con soporte trasero"
    ]
  },
  {
    id: "prod-tablet-10",
    name: "Tablet Android 10\" Full HD (4 GB / 64 GB)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 89,
    marketPrice: 120,
    image: "assets/products/prod_tablet_10.webp",
    summary: "Pantalla grande Full HD ideal para estudio, clases virtuales, películas y trabajo.",
    points: [
      "Memoria expandible y batería para toda la jornada",
      "Compatible con aplicaciones de Google Play Store"
    ]
  },
  {
    id: "prod-fire-tv",
    name: "Amazon Fire TV Stick 4K (Control Alexa)",
    category: "tablets-tv",
    categoryLabel: "Tablets y TV",
    price: 45,
    marketPrice: 60,
    image: "assets/products/prod_fire_tv_4k.webp",
    summary: "Convierte cualquier televisor en Smart TV rápida en resolución 4K con control de voz.",
    points: [
      "Incluye control remoto con botón de Alexa y volumen TV",
      "Compatible con Netflix, YouTube, Disney+, Prime y más"
    ]
  },

  // Audio y Relojes (3)
  {
    id: "prod-redmi-buds",
    name: "Audífonos Inalámbricos Bluetooth (Tipo Redmi Buds)",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 15,
    marketPrice: 22,
    image: "assets/products/prod_redmi_buds.webp",
    summary: "Ligeros, cómodos y con estuche de carga portátil para música y llamadas claras.",
    points: [
      "Hasta 24 horas de uso combinado con su estuche",
      "Emparejamiento rápido con Android y iPhone"
    ]
  },
  {
    id: "prod-smartwatch",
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
    name: "Corneta Portátil Bluetooth Resistente al Agua",
    category: "audio-relojes",
    categoryLabel: "Audio y Relojes",
    price: 17,
    marketPrice: 26,
    image: "assets/products/prod_corneta_bt.webp",
    summary: "Sonido potente en tamaño compacto con cordón para llevar a casa, playa o piscina.",
    points: [
      "Resistente a salpicaduras y batería de larga duración",
      "Conexión Bluetooth estable y puerto de carga USB-C"
    ]
  },

  // Luz y Apagones (4)
  {
    id: "prod-ups",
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
    id: "prod-cargador-35w",
    name: "Kit Cargador Rápido 35W + Cable USB-C Reforzado",
    category: "luz-apagones",
    categoryLabel: "Luz y Apagones",
    price: 9,
    marketPrice: 15,
    image: "assets/products/prod_cargador_35w.webp",
    summary: "Cubo doble puerto de carga rápida con cable trenzado de alta resistencia.",
    points: [
      "Protección contra sobrecargas y subidas de voltaje",
      "Ideal para cargar rápido antes de cualquier corte"
    ]
  },

  // Gadgets y Regalos (4)
  {
    id: "prod-gamestick",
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

const ALL_ITEMS = [
  ...COMBOS.map((c) => ({ id: c.id, name: c.name, price: c.price, isCombo: true })),
  ...PRODUCTS.map((p) => ({ id: p.id, name: p.name, price: p.price, isCombo: false }))
];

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
      lines.push(`• ${item.qty}x ${item.name} ($${item.price * item.qty})`);
    });
    lines.push("");
    lines.push(`Total estimado: $${subtotal}`);
    lines.push(`Modalidad: ${state.delivery}`);
    if (state.city.trim()) {
      lines.push(`Ciudad / Zona: ${state.city.trim()}`);
    }
    lines.push("");
    lines.push("¿Me confirman disponibilidad y métodos de pago?");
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
    const actionControl =
      qty > 0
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
            <span class="badge badge--yellow">Ahorras $${combo.oldPrice - combo.price}</span>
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
            <span class="price-old">Ref. $${combo.oldPrice}</span>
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
      const saveAmt = p.marketPrice - p.price;
      const control =
        qty > 0
          ? `<div class="qty-stepper" aria-label="Cantidad de ${p.name}">
               <button type="button" data-action="dec" data-id="${p.id}" aria-label="Restar">−</button>
               <span>${qty}</span>
               <button type="button" data-action="inc" data-id="${p.id}" aria-label="Sumar">+</button>
             </div>`
          : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${p.id}">+ Agregar</button>`;

      return `
        <article class="product-card">
          <div class="product-card__media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="product-card__tag">${p.categoryLabel}</span>
            ${saveAmt > 0 ? `<span class="product-card__saving">-${Math.round((saveAmt / p.marketPrice) * 100)}% vs mercado</span>` : ""}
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
    list.innerHTML = `<div class="cart-empty">Tu carrito está vacío. Agrega un combo o elige cualquiera de los 18 productos del catálogo.</div>`;
  } else {
    list.innerHTML = entries
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item__info">
          <p class="cart-item__name">${item.name}</p>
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

function renderAll() {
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
  renderAll();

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
