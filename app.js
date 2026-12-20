const WHATSAPP_NUMBER = "584146470072";

const COMBOS = [
  {
    id: "combo-casa",
    name: "Combo Casa Práctica y Segura",
    badge: "Ideal para el hogar",
    badgeType: "green",
    price: 25,
    oldPrice: 28,
    featured: true,
    images: ["assets/products/prod_bulb_cam.webp", "assets/products/prod_dispensador_agua.webp"],
    items: [
      "Cámara Inalámbrica tipo Bombillo 360°",
      "Dispensador Eléctrico Recargable de Agua",
      "Ahorro directo en un solo envío"
    ]
  },
  {
    id: "combo-regalo",
    name: "Combo Regalo Mágico",
    badge: "Favorito para regalar",
    badgeType: "yellow",
    price: 28,
    oldPrice: 30,
    featured: false,
    images: ["assets/products/prod_astronauta.webp", "assets/products/prod_lampara_g63.webp"],
    items: [
      "Proyector Astronauta de Galaxia con control",
      "Lámpara Corneta G63 con carga inalámbrica",
      "Dos regalos memorables por menos de $30"
    ]
  },
  {
    id: "combo-apagon",
    name: "Combo Anti-Apagón Pro",
    badge: "Más buscado en Venezuela",
    badgeType: "orange",
    price: 32,
    oldPrice: 34,
    featured: false,
    images: ["assets/products/prod_mini_ups.webp", "assets/products/prod_mini_fan.webp"],
    items: [
      "Mini UPS para fibra óptica (hasta 8 horas)",
      "Mini Ventilador Turbo recargable con pantalla",
      "Internet activo y aire fresco sin apagones"
    ]
  }
];

const PRODUCTS = [
  {
    id: "prod-ups",
    name: "Mini UPS para Fibra Óptica (hasta 8 horas)",
    category: "luz-calor",
    categoryLabel: "Luz y Calor",
    price: 22,
    image: "assets/products/prod_mini_ups.webp",
    summary: "Sistema de Alimentación Ininterrumpida compacto para tu enrutador y módem.",
    points: [
      "Mantiene tu internet activo hasta 8 horas sin electricidad",
      "Cambio automático sin cortar videollamadas ni clases"
    ]
  },
  {
    id: "prod-fan",
    name: "Mini Ventilador Turbo Recargable",
    category: "luz-calor",
    categoryLabel: "Luz y Calor",
    price: 12,
    image: "assets/products/prod_mini_fan.webp",
    summary: "Flujo de aire concentrado con pantalla digital de batería para cartera o escritorio.",
    points: [
      "Pantalla digital con porcentaje exacto de carga",
      "Recargable por cable USB-C, ligero y silencioso"
    ]
  },
  {
    id: "prod-cam",
    name: "Cámara Inalámbrica tipo Bombillo 360°",
    category: "hogar-seguridad",
    categoryLabel: "Hogar y Seguridad",
    price: 15,
    image: "assets/products/prod_bulb_cam.webp",
    summary: "Vigila entrada, patio o cuarto desde tu teléfono sin técnicos ni taladros.",
    points: [
      "Se enrosca en cualquier sócate estándar en 1 minuto",
      "Visión nocturna, alertas al celular y audio bidireccional"
    ]
  },
  {
    id: "prod-agua",
    name: "Dispensador Eléctrico Recargable de Agua",
    category: "hogar-seguridad",
    categoryLabel: "Hogar y Seguridad",
    price: 8,
    image: "assets/products/prod_dispensador_agua.webp",
    summary: "Sirve agua del botellón con un toque sin levantar peso en la cocina.",
    points: [
      "Compatible con botellones estándar de 20 litros",
      "Batería recargable de larga duración y pico inoxidable"
    ]
  },
  {
    id: "prod-g63",
    name: "Lámpara Corneta Inteligente G63",
    category: "hogar-seguridad",
    categoryLabel: "Hogar y Seguridad",
    price: 15,
    image: "assets/products/prod_lampara_g63.webp",
    summary: "Luz ambiental suave, corneta Bluetooth y base de carga inalámbrica en un solo equipo.",
    points: [
      "Elimina cables en tu mesa de noche o escritorio",
      "Colores regulables y sonido claro para tu habitación"
    ]
  },
  {
    id: "prod-astro",
    name: "Proyector Astronauta de Galaxia",
    category: "regalos-familia",
    categoryLabel: "Regalos y Familia",
    price: 15,
    image: "assets/products/prod_astronauta.webp",
    summary: "Proyecta nebulosas y estrellas en el techo con cabeza magnética orientable.",
    points: [
      "Incluye control remoto y temporizador de apagado",
      "Regalo favorito para niños, jóvenes y decoración"
    ]
  },
  {
    id: "prod-gamestick",
    name: "Consola Game Stick 4K Retro (2 Controles)",
    category: "regalos-familia",
    categoryLabel: "Regalos y Familia",
    price: 20,
    image: "assets/products/prod_game_stick.webp",
    summary: "Se conecta directo al puerto HDMI del televisor con más de 10.000 clásicos.",
    points: [
      "Incluye 2 controles inalámbricos listos para jugar",
      "Instalación inmediata sin internet ni suscripciones"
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
  cart: {}, // { itemId: qty }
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
  let lines = [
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
    lines.push("Quisiera ver los combos disponibles desde $25.");
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function quickWhatsAppCombo(comboId) {
  const item = getItemById(comboId);
  if (!item) return;
  const url = buildWhatsAppUrl([{ ...item, qty: 1 }], item.price);
  window.open(url, "_blank", "noopener,noreferrer");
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
        : `<button type="button" class="btn btn--primary btn--sm" data-action="inc" data-id="${combo.id}">+ Agregar combo</button>`;

    return `
      <article class="combo-card ${combo.featured ? "combo-card--featured" : ""}">
        <div>
          <div class="combo-card__badges">
            <span class="badge badge--${combo.badgeType}">${combo.badge}</span>
            <span class="badge badge--yellow">Ahorras $${combo.oldPrice - combo.price}</span>
          </div>
          <div class="combo-card__thumbs" style="margin-top: 14px;">
            <img src="${combo.images[0]}" alt="${combo.name} artículo 1" loading="lazy" />
            <img src="${combo.images[1]}" alt="${combo.name} artículo 2" loading="lazy" />
          </div>
          <h3 class="combo-card__title" style="margin-top: 14px;">${combo.name}</h3>
          <ul class="combo-card__items">
            ${combo.items.map((txt) => `<li>${txt}</li>`).join("")}
          </ul>
        </div>
        <div class="combo-card__footer">
          <div class="price-row">
            <span class="price-current">$${combo.price}</span>
            <span class="price-old">$${combo.oldPrice}</span>
          </div>
          <div class="combo-card__actions">
            ${actionControl}
            <button type="button" class="btn btn--secondary btn--sm" data-action="quick-wa" data-id="${combo.id}">Pedir ya</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const q = state.query.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No encontramos productos con "${state.query}". Prueba limpiando el buscador o seleccionando otra categoría.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const qty = state.cart[p.id] || 0;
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
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__summary">${p.summary}</p>
            <ul class="product-card__points">
              ${p.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="product-card__footer">
              <div class="product-card__price-wrap">
                <span class="product-card__price-label">Desde</span>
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
    count === 1 ? "1 producto en tu pedido" : `${count} productos en tu pedido`;
  document.getElementById("floatingTotal").textContent = `$${subtotal}`;
  floatingBar.classList.toggle("is-visible", count > 0);

  // Medidor de combo desde $25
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
      Te faltan <strong>$${missing}</strong> para llegar al umbral recomendado de <strong>$25</strong> y sacarle provecho al envío.
      <div class="combo-meter__bar"><div class="combo-meter__fill" style="width:${pct}%"></div></div>
    `;
  }

  const list = document.getElementById("cartItemsList");
  if (entries.length === 0) {
    list.innerHTML = `<div class="cart-empty">Tu carrito está vacío. Agrega un combo desde $25 o elige los gadgets que necesites.</div>`;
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
      : "Consultar combos por WhatsApp";
}

function renderAll() {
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

  // Delegación global de botones de productos/combos/carrito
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
      quickWhatsAppCombo(id);
    } else if (action === "hero-combo") {
      addToCart("combo-casa", 1);
      openDrawer();
    }
  });

  // Filtros de categoría
  document.getElementById("filterTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.category = tab.dataset.cat;
    document.querySelectorAll(".filter-tab").forEach((el) => {
      el.classList.toggle("is-active", el === tab);
    });
    renderProducts();
  });

  // Buscador en vivo
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProducts();
  });

  // Modalidad de entrega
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

  // Abrir / cerrar carrito
  document.getElementById("headerCartBtn").addEventListener("click", openDrawer);
  document.getElementById("floatingOpenBtn").addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });
});
