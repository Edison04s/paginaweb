/* ============================================================
   Kiosko ACOMI · Chivay — main.js
   Render del catálogo (data.js) + búsqueda, filtros, orden,
   favoritos y pedido (localStorage) y modal de detalle.
   ============================================================ */
(() => {
  "use strict";

  const PRODUCTS = window.PRODUCTS || [];
  const WA_NUMBER = window.WHATSAPP_NUMBER || "51900000000";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Estado ---------- */
  const loadJSON = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
  const state = {
    query: "",
    category: "Todos",
    sort: "rating",
    onlyFavs: false,
    favorites: new Set(loadJSON("acomi-favs", []).filter(id => PRODUCTS.some(p => p.id === id))),
    cart: new Map(Object.entries(loadJSON("acomi-cart", {})).map(([k, v]) => [+k, v]).filter(([id]) => PRODUCTS.some(p => p.id === id)))
  };

  const els = {
    grid: $("#productsGrid"), empty: $("#emptyState"), info: $("#resultsInfo"),
    search: $("#searchInput"), sort: $("#sortSelect"), favToggle: $("#favToggle"),
    filters: $("#categoryFilters"), favCount: $("#favCount"),
    marquee: $("#marqueeTrack"), modal: $("#productModal"),
    drawer: $("#cartDrawer"), cartItems: $("#cartItems"),
    cartTotal: $("#cartTotal"), cartCount: $("#cartCount"),
    checkout: $("#checkoutBtn"), toTop: $("#toTop")
  };

  /* ---------- Utilidades ---------- */
  const normalize = (t) =>
    t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
  const money = (n) => "S/ " + n.toFixed(2);
  const byId = (id) => PRODUCTS.find(p => p.id === id);
  const saveFavs = () => localStorage.setItem("acomi-favs", JSON.stringify([...state.favorites]));
  const saveCart = () => localStorage.setItem("acomi-cart", JSON.stringify(Object.fromEntries(state.cart)));
  const cartQty = () => [...state.cart.values()].reduce((a, b) => a + b, 0);
  const cartTotal = () => [...state.cart].reduce((sum, [id, q]) => sum + (byId(id)?.price || 0) * q, 0);

  /* ---------- Marquee ---------- */
  const words = ["BORDADOS DEL WITITI", "POLLERAS BORDADAS", "CORPIÑOS CON LENTEJUELAS", "CAMISAS BORDADAS", "SOMBREROS MONTERA", "HECHO A MANO EN CAYLLOMA"];
  const seq = words.join(' <b>✦</b> ') + ' <b>✦</b> ';
  els.marquee.innerHTML = `<span>${seq}</span><span>${seq}</span>`;

  /* ---------- Filtros por categoría (autogenerados) ---------- */
  const categories = ["Todos", ...new Set(PRODUCTS.map(p => p.category))];
  els.filters.innerHTML = categories.map(c =>
    `<button class="filter-btn${c === state.category ? " active" : ""}" data-cat="${c}" aria-pressed="${c === state.category}">${c}</button>`
  ).join("");

  els.filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    $$(".filter-btn", els.filters).forEach(b => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });
    render();
  });

  /* ---------- Filtrado + orden ---------- */
  function getVisible() {
    const q = normalize(state.query.trim());
    const list = PRODUCTS.filter(p => {
      const byCat = state.category === "Todos" || p.category === state.category;
      const byFav = !state.onlyFavs || state.favorites.has(p.id);
      const byQuery = !q || normalize(`${p.name} ${p.category} ${p.material} ${p.origin} ${(p.tags || []).join(" ")}`).includes(q);
      return byCat && byFav && byQuery;
    });
    const by = {
      "rating":     (a, b) => b.rating - a.rating,
      "price-asc":  (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "name":       (a, b) => a.name.localeCompare(b.name, "es")
    };
    return list.sort(by[state.sort] || by.rating);
  }

  /* ---------- Render de tarjetas ---------- */
  function cardHTML(p) {
    const fav = state.favorites.has(p.id);
    return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__media" data-details="${p.id}" title="Ver detalle de ${p.name}">
        <img src="${p.image}" alt="Ilustración de ${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ""}
        <span class="product-card__stock">Quedan ${p.stock}</span>
      </div>
      <div class="product-card__body">
        <p class="product-card__cat">${p.category}</p>
        <h3>${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__foot">
          <span class="price">S/ ${p.price}${p.oldPrice ? ` <s>S/ ${p.oldPrice}</s>` : ""}</span>
          <span class="rating" title="Valoración ${p.rating}/5">${stars(p.rating)} <strong>${p.rating.toFixed(1)}</strong></span>
        </div>
        <div class="product-card__actions">
          <button class="add-btn" data-add="${p.id}">🧺 Agregar</button>
          <button class="fav-btn${fav ? " active" : ""}" data-fav="${p.id}" aria-label="${fav ? "Quitar" : "Agregar"} ${p.name} de favoritos" aria-pressed="${fav}">${fav ? "♥" : "♡"}</button>
        </div>
        <button class="details-btn" data-details="${p.id}">Ver detalle</button>
      </div>
    </article>`;
  }

  function render() {
    const list = getVisible();
    els.grid.innerHTML = list.map(cardHTML).join("");
    els.empty.hidden = list.length > 0;
    els.grid.hidden = list.length === 0;
    els.info.textContent = list.length
      ? `Mostrando ${list.length} de ${PRODUCTS.length} productos${state.category !== "Todos" ? ` · ${state.category}` : ""}`
      : "";
    els.favCount.textContent = state.favorites.size;
    els.cartCount.textContent = cartQty();
  }

  /* ---------- Favoritos y pedido (delegación) ---------- */
  function toggleFav(id) {
    state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
    saveFavs();
    render();
    if (current?.id === id) syncModalButtons();
  }

  function addToCart(id, qty = 1) {
    state.cart.set(id, (state.cart.get(id) || 0) + qty);
    saveCart();
    render();
  }

  els.grid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) return toggleFav(+favBtn.dataset.fav);
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) return addToCart(+addBtn.dataset.add);
    const det = e.target.closest("[data-details]");
    if (det) openModal(+det.dataset.details);
  });

  /* ---------- Buscador / orden / toggle ---------- */
  els.search.addEventListener("input", (e) => { state.query = e.target.value; render(); });
  els.sort.addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  els.favToggle.addEventListener("change", (e) => { state.onlyFavs = e.target.checked; render(); });
  $("#clearFilters").addEventListener("click", () => {
    state.query = ""; state.category = "Todos"; state.onlyFavs = false;
    els.search.value = ""; els.favToggle.checked = false;
    $$(".filter-btn", els.filters).forEach(b => b.classList.toggle("active", b.dataset.cat === "Todos"));
    render();
  });

  /* ---------- Modal de detalle ---------- */
  let current = null, lastFocus = null;

  function openModal(id) {
    current = byId(id);
    if (!current) return;
    const p = current;
    lastFocus = document.activeElement;

    $("#modalMedia").innerHTML = `<img src="${p.image}" alt="Ilustración de ${p.name}">`;
    $("#modalMeta").textContent = `${p.category} · ${p.origin}`;
    $("#modalTitle").textContent = p.name;
    $("#modalRating").innerHTML = `<span class="rating">${stars(p.rating)} <strong>${p.rating.toFixed(1)}</strong></span> / 5`;
    $("#modalPrice").innerHTML = `<span class="price">S/ ${p.price}${p.oldPrice ? ` <s>S/ ${p.oldPrice}</s>` : ""}</span>`;
    $("#modalDesc").textContent = p.desc;
    $("#modalSpecs").innerHTML = `
      <div><dt>Material</dt><dd>${p.material}</dd></div>
      <div><dt>Origen</dt><dd>${p.origin}</dd></div>
      <div><dt>Artesano</dt><dd>${p.artisan}</dd></div>
      <div><dt>Disponibles</dt><dd>${p.stock} unid.</dd></div>`;
    $("#modalTags").innerHTML = (p.tags || []).map(t => `<span>#${t}</span>`).join("");

    syncModalButtons();
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal__close", els.modal).focus();
  }

  function syncModalButtons() {
    const fav = state.favorites.has(current.id);
    const favBtn = $("#modalFavBtn");
    favBtn.textContent = fav ? "♥ En favoritos" : "♡ Favorito";
    favBtn.setAttribute("aria-pressed", fav);
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.style.overflow = "";
    current = null;
    lastFocus?.focus?.();
  }

  els.modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeModal();
  });
  $("#modalFavBtn").addEventListener("click", () => current && toggleFav(current.id));
  $("#modalAddBtn").addEventListener("click", () => {
    if (!current) return;
    addToCart(current.id);
    closeModal();
    openDrawer();
  });
  $$("[data-open-product]").forEach(b =>
    b.addEventListener("click", () => openModal(+b.dataset.openProduct)));

  /* ---------- Panel de pedido ---------- */
  function renderCart() {
    const items = [...state.cart];
    els.cartCount.textContent = cartQty();
    els.cartTotal.textContent = money(cartTotal());

    if (!items.length) {
      els.cartItems.innerHTML = `<div class="cart-empty"><p class="empty-state__icon">🧺</p><p>Tu pedido está vacío.<br>Agrega productos desde el catálogo.</p></div>`;
    } else {
      els.cartItems.innerHTML = items.map(([id, qty]) => {
        const p = byId(id);
        return `
        <div class="cart-item" data-id="${id}">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <p class="cart-item__name">${p.name}</p>
            <p class="cart-item__price">${money(p.price)} c/u</p>
            <span class="qty">
              <button data-dec="${id}" aria-label="Quitar uno">−</button>
              <span>${qty}</span>
              <button data-inc="${id}" aria-label="Agregar uno">+</button>
            </span>
          </div>
          <div>
            <p class="cart-item__sub">${money(p.price * qty)}</p>
            <button class="cart-remove" data-remove="${id}">Quitar</button>
          </div>
        </div>`;
      }).join("");
    }

    const lines = items.map(([id, qty]) => `• ${byId(id).name} x${qty} — ${money(byId(id).price * qty)}`);
    const text = `Hola Kiosko ACOMI (Chivay) 👋 Quiero hacer este pedido:\n${lines.join("\n")}\nTotal: ${money(cartTotal())}`;
    els.checkout.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    els.checkout.classList.toggle("disabled", !items.length);
  }

  function openDrawer() {
    renderCart();
    els.drawer.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    els.drawer.hidden = true;
    document.body.style.overflow = "";
  }

  $("#cartBtn").addEventListener("click", openDrawer);
  els.drawer.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-cart]")) return closeDrawer();
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rem = e.target.closest("[data-remove]");
    if (inc) state.cart.set(+inc.dataset.inc, state.cart.get(+inc.dataset.inc) + 1);
    else if (dec) {
      const id = +dec.dataset.dec, q = state.cart.get(id) - 1;
      q <= 0 ? state.cart.delete(id) : state.cart.set(id, q);
    } else if (rem) state.cart.delete(+rem.dataset.remove);
    else return;
    saveCart(); renderCart(); render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!els.drawer.hidden) closeDrawer();
    if (!els.modal.hidden) closeModal();
  });

  /* ---------- Menú móvil ---------- */
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a,button")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Formulario de contacto ---------- */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#nameInput").value.trim();
    const contact = $("#contactInput").value.trim();
    const message = $("#messageInput").value.trim();
    const msg = $("#formMsg");
    const valid = name.length >= 2 && contact.length >= 6 && message.length >= 5;
    msg.className = "form-msg " + (valid ? "ok" : "error");
    msg.textContent = valid
      ? `✓ Gracias, ${name.split(" ")[0]}. Recibimos tu consulta y te responderemos pronto.`
      : "⚠ Completa tu nombre, un WhatsApp/correo válido y tu mensaje.";
    if (valid) e.target.reset();
  });

  /* ---------- Volver arriba / año ---------- */
  addEventListener("scroll", () =>
    els.toTop.classList.toggle("visible", scrollY > 600), { passive: true });
  els.toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Arranque ---------- */
  render();
  renderCart();
})();
