/* Cute World Cake Flight — logika toko, keranjang, dan kabin pesawat. */
import { CAKES, PACKS, STORE } from "./data.js";
import { cakeArt, flagArt, planeArt, crewArt } from "./art.js";
import { createGlobe } from "./globe.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const rp = (n) => "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const overlay = $("#overlay");
const badge = $("#badge");
const toastEl = $("#toast");
const viewGlobe = $("#viewGlobe");
const viewCabin = $("#viewCabin");
const cartList = $("#cartList");
const seatsEl = $("#seats");
const bubbleEl = $("#bubble");
const summaryEl = $("#summary");
const packsEl = $("#packs");
const noteEl = $("#note");
const iceEl = $("#icePack");

const cart = new Map();
let packId = PACKS[0].id;
let iceOn = true;
let note = "";
let toastTimer = 0;
let globe = null;
let lastFocus = null;

/* ---------- hitungan keranjang ---------- */
const items = () => CAKES.filter((c) => cart.has(c.id)).map((c) => ({ cake: c, qty: cart.get(c.id) }));
const count = () => items().reduce((n, i) => n + i.qty, 0);
const subtotal = () => items().reduce((n, i) => n + i.qty * i.cake.price, 0);
const pack = () => PACKS.find((p) => p.id === packId) || PACKS[0];
const fee = () => (count() === 0 ? 0 : subtotal() >= STORE.freeFlightFrom ? 0 : STORE.flightFee);
const total = () => (count() === 0 ? 0 : subtotal() + fee() + pack().price + (iceOn ? STORE.icePack : 0));

/* ---------- notifikasi kecil ---------- */
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}

function updateBadge() {
  const n = count();
  badge.hidden = n === 0;
  badge.textContent = n > 99 ? "99+" : String(n);
  if (n > 0) {
    badge.classList.remove("is-bump");
    void badge.offsetWidth;
    badge.classList.add("is-bump");
  }
}

/* ---------- tautan sosial ---------- */
function socialMarkup() {
  return `
    <a class="is-wa js-wa" href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">
      <em>💬</em>WhatsApp
    </a>
    <a class="is-tt" href="${STORE.tiktok}" target="_blank" rel="noopener">
      <em>🎵</em>TikTok
    </a>
    <a class="is-ig" href="${STORE.instagram}" target="_blank" rel="noopener">
      <em>📸</em>Instagram
    </a>`;
}

function waMessage() {
  const list = items();
  if (!list.length) {
    return "Halo Kak! Aku mau tanya-tanya soal kue imut di Cute World Cake Flight ya~ 🍰";
  }
  const lines = [
    "Halo Kak! Aku mau pesan kue dari Cute World Cake Flight ✈️🍰",
    "",
    ...list.map(({ cake, qty }) => `• ${qty}× ${cake.name} (${cake.country}) = ${rp(cake.price * qty)}`),
    "",
    `Kemasan: ${pack().label}${pack().price ? " (+" + rp(pack().price) + ")" : ""}`,
    `Ice pack: ${iceOn ? "Ya (+" + rp(STORE.icePack) + ")" : "Tidak"}`,
    `Ongkos terbang: ${fee() === 0 ? "Gratis" : rp(fee())}`,
    `TOTAL: ${rp(total())}`,
  ];
  if (note.trim()) lines.push(`Ucapan: ${note.trim()}`);
  lines.push("", "Terima kasih ya~ 💖");
  return lines.join("\n");
}

function updateWa() {
  const href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(waMessage())}`;
  $$(".js-wa").forEach((a) => a.setAttribute("href", href));
}

/* ---------- modal ---------- */
function openOverlay(html, mount) {
  lastFocus = document.activeElement;
  overlay.innerHTML = html;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  overlay.onclick = (e) => {
    if (e.target === overlay) closeOverlay();
  };
  if (typeof mount === "function") mount(overlay);
  const focusTarget = overlay.querySelector("[data-autofocus]") || overlay.querySelector(".sheet__close") || overlay.querySelector("button");
  if (focusTarget) focusTarget.focus({ preventScroll: true });
}

function closeOverlay() {
  overlay.hidden = true;
  overlay.innerHTML = "";
  overlay.onclick = null;
  document.body.style.overflow = "";
  if (globe) globe.clearActive();
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
}

/* ---------- pop-up kue ---------- */
function openCake(cake) {
  let qty = 1;
  openOverlay(
    `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="cakeName">
      <button class="sheet__close" type="button" aria-label="Tutup" data-close>✕</button>
      <div class="cakehero">${cakeArt(cake, 150)}</div>
      <p class="tag">${flagArt(cake.flag, 20)} ${cake.country}</p>
      <h2 id="cakeName">${cake.name}</h2>
      <p class="sheet__desc">${cake.desc}</p>
      <ul class="taste">${cake.taste.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="sheet__row">
        <div class="price">${rp(cake.price)}<small>per potong · dibuat fresh</small></div>
        <div class="qty">
          <button type="button" data-step="-1" aria-label="Kurangi jumlah">−</button>
          <b data-qty>1</b>
          <button type="button" data-step="1" aria-label="Tambah jumlah">+</button>
        </div>
      </div>
      <button class="btn btn--primary" type="button" data-ask data-autofocus>Mau pesan ini? 🍰</button>
      <p class="sheet__note">Dikemas manis dan diterbangkan langsung ke kamu ✈️</p>
    </div>`,
    (root) => {
      root.querySelector("[data-close]").addEventListener("click", closeOverlay);
      $$("[data-step]", root).forEach((btn) => {
        btn.addEventListener("click", () => {
          qty = Math.min(20, Math.max(1, qty + Number(btn.dataset.step)));
          root.querySelector("[data-qty]").textContent = String(qty);
          root.querySelector("[data-ask]").textContent = qty > 1 ? `Mau pesan ${qty} ini? 🍰` : "Mau pesan ini? 🍰";
        });
      });
      root.querySelector("[data-ask]").addEventListener("click", () => openConfirm(cake, qty));
    }
  );
}

function openConfirm(cake, qty) {
  openOverlay(
    `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">
      <div class="confirm">
        <div class="confirm__art">${cakeArt(cake, 122)}</div>
        <h2 id="confirmTitle">Yey! 🎉</h2>
        <p>Kue <b>${cake.name}</b>${qty > 1 ? ` ${qty}×` : ""} siap ikut terbang ke keranjangmu.<br>Tambahkan sekarang?</p>
        <div class="price" style="text-align:center">${rp(cake.price * qty)}<small>${qty} × ${rp(cake.price)}</small></div>
        <button class="btn btn--primary" type="button" data-yes data-autofocus>Ya, masukkan ke keranjang! ✈️</button>
        <button class="btn btn--soft" type="button" data-no>Lihat-lihat lagi</button>
      </div>
    </div>`,
    (root) => {
      root.querySelector("[data-yes]").addEventListener("click", () => {
        cart.set(cake.id, Math.min(20, (cart.get(cake.id) || 0) + qty));
        updateBadge();
        updateWa();
        if (!viewCabin.hidden) renderCabin();
        closeOverlay();
        toast(`✈️ ${cake.name} naik pesawat! Keranjangmu: ${count()} kue`);
      });
      root.querySelector("[data-no]").addEventListener("click", closeOverlay);
    }
  );
}

/* ---------- kabin ---------- */
function renderSeats() {
  const list = items();
  if (!list.length) {
    seatsEl.innerHTML = `<div class="seats__empty">
        💺 Semua kursi masih kosong melompong~<br>
        Balik ke bumi dulu, pilih kue imutnya, lalu naik ke kabin lagi ya!
        <br><br><a class="btn btn--ghost" href="#/">Kembali ke Bumi 🌍</a>
      </div>`;
    return;
  }
  const letters = ["A", "B", "C"];
  seatsEl.innerHTML = list
    .map(({ cake, qty }, i) => {
      const row = Math.floor(i / 3) + 1;
      const seat = `${row}${letters[i % 3]}`;
      return `<div class="seat">
          <span class="seat__num">${seat}</span>
          <div class="seat__cake">${cakeArt(cake, 78)}</div>
          <div class="seat__belt"></div>
          <div class="seat__tray"><b>${cake.name}</b>×${qty} · ${rp(cake.price * qty)}</div>
        </div>`;
    })
    .join("");
}

function renderCartList() {
  const list = items();
  if (!list.length) {
    cartList.innerHTML = `<p class="cartlist__empty">Belum ada penumpang kue.<br>Yuk pilih dulu di bumi~ 🌍</p>`;
    return;
  }
  cartList.innerHTML = list
    .map(
      ({ cake, qty }) => `<div class="ci">
        <div class="ci__art">${cakeArt(cake, 34)}</div>
        <div>
          <div class="ci__name">${cake.name}</div>
          <div class="ci__meta">${cake.country} · ${rp(cake.price)}</div>
        </div>
        <div class="ci__actions">
          <button class="stepbtn" type="button" data-act="dec" data-id="${cake.id}" aria-label="Kurangi ${cake.name}">−</button>
          <span class="ci__qty">${qty}</span>
          <button class="stepbtn" type="button" data-act="inc" data-id="${cake.id}" aria-label="Tambah ${cake.name}">+</button>
          <button class="delbtn" type="button" data-act="del" data-id="${cake.id}" aria-label="Hapus ${cake.name}">🗑️</button>
        </div>
      </div>`
    )
    .join("");
}

function renderBubble() {
  const list = items();
  if (!list.length) {
    bubbleEl.innerHTML = `<span class="bubble__empty">Halo Kak! Kabinnya masih kosong melompong nih~ 🌍<br>Yuk balik ke bumi dan pilih kue-kue imut dulu!</span>`;
    return;
  }
  const lines = list.map(({ cake, qty }) => `<li>${qty}× ${cake.name} — ${rp(cake.price * qty)}</li>`).join("");
  bubbleEl.innerHTML = `Halo Kak! Penumpang kue-kue manisnya sudah siap lepas landas nih~ 🛫
    <ul>${lines}</ul>
    <p class="bubble__total">Total ongkos terbang &amp; kuenya sebesar <strong>${rp(total())}</strong> ya!</p>`;
}

function renderSummary() {
  const n = count();
  summaryEl.innerHTML = `
    <div class="summary__row"><span>Subtotal kue</span><span>${rp(subtotal())}</span></div>
    <div class="summary__row ${n && fee() === 0 ? "summary__row--free" : ""}">
      <span>Ongkos terbang ✈️</span><span>${n && fee() === 0 ? "Gratis 🎉" : rp(fee())}</span>
    </div>
    <div class="summary__row"><span>Kemasan (${pack().label})</span><span>${rp(n ? pack().price : 0)}</span></div>
    <div class="summary__row"><span>Ice pack 🧊</span><span>${rp(n && iceOn ? STORE.icePack : 0)}</span></div>
    <div class="summary__row summary__row--total"><span>Total</span><span>${rp(total())}</span></div>`;
}

function renderPacks() {
  packsEl.innerHTML = PACKS.map(
    (p) => `<label class="opt ${p.id === packId ? "is-on" : ""}">
      <input type="radio" name="pack" value="${p.id}" ${p.id === packId ? "checked" : ""}>
      <span>${p.emoji} ${p.label}</span>
      <small>${p.price ? "+" + rp(p.price) : "gratis"}</small>
    </label>`
  ).join("");
}

function renderCabin() {
  renderSeats();
  renderCartList();
  renderBubble();
  renderSummary();
  updateWa();
}

/* ---------- pembayaran demo ---------- */
function celebrate() {
  const emojis = ["🎉", "⭐", "🍰", "💖", "✨", "🧁", "🌸", "🎈"];
  for (let i = 0; i < 44; i++) {
    const span = document.createElement("span");
    span.className = "confetti";
    span.textContent = emojis[i % emojis.length];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 2.6 + Math.random() * 2.4 + "s";
    span.style.animationDelay = Math.random() * 0.9 + "s";
    span.style.fontSize = 0.9 + Math.random() * 0.9 + "rem";
    document.body.appendChild(span);
    window.setTimeout(() => span.remove(), 7200);
  }
}

function payDemo() {
  const list = items();
  if (!list.length) {
    toast("Keranjang masih kosong, Kak~ pilih kue dulu ya 🍰");
    return;
  }
  const heroCake = list[0].cake;
  const paidTotal = rp(total());
  openOverlay(
    `<div class="sheet party" role="dialog" aria-modal="true" aria-labelledby="partyTitle">
      <div class="party__burst"><span class="party__rays"></span>${cakeArt(heroCake, 152)}</div>
      <h2 id="partyTitle">Hore! Pembayaran Berhasil! 🎉</h2>
      <p class="sheet__desc">Kue-kue manismu sudah mendarat dengan selamat di kabin. Terima kasih sudah terbang bersama kami, Kak!</p>
      <p class="party__total">${paidTotal}</p>
      <p class="sheet__note">Ini hanya simulasi pembayaran demonstrasi ya — tidak ada uang sungguhan yang terbang ✈️</p>
      <button class="btn btn--primary" type="button" data-home data-autofocus>Kembali ke Bumi 🌍</button>
    </div>`,
    (root) => {
      root.querySelector("[data-home]").addEventListener("click", () => {
        cart.clear();
        note = "";
        noteEl.value = "";
        packId = PACKS[0].id;
        iceOn = true;
        iceEl.checked = true;
        renderPacks();
        renderCabin();
        updateBadge();
        closeOverlay();
        location.hash = "#/";
        toast("Selamat menikmati kue-kue manisnya~ 💖");
      });
    }
  );
  celebrate();
}

/* ---------- navigasi tampilan ---------- */
function route() {
  const isCabin = location.hash === "#/kabin";
  viewCabin.hidden = !isCabin;
  viewGlobe.hidden = isCabin;
  if (isCabin) {
    renderCabin();
    if (globe) globe.stop();
  } else if (globe) {
    globe.start();
    globe.resize();
  }
  window.scrollTo(0, 0);
}

/* ---------- inisialisasi ---------- */
function init() {
  $("#cartPlane").innerHTML = planeArt(46);
  $("#crewArt").innerHTML = crewArt();
  $("#socialGlobe").innerHTML = socialMarkup();
  $("#socialCabin").innerHTML = socialMarkup();

  globe = createGlobe({
    canvas: $("#globeCanvas"),
    stage: $("#stage"),
    cakes: CAKES,
    onSelect: openCake,
  });

  const chips = $("#chips");
  for (const cake of CAKES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.setAttribute("aria-label", `${cake.name} dari ${cake.country}, ${rp(cake.price)}`);
    btn.innerHTML = `<span class="chip__art">${cakeArt(cake, 38)}</span>
      <span class="chip__text">
        <span class="chip__name">${cake.name}</span>
        <span class="chip__country">${flagArt(cake.flag, 15)}${cake.country}</span>
      </span>`;
    btn.addEventListener("click", () => {
      globe.focusCake(cake);
      openCake(cake);
    });
    chips.appendChild(btn);
  }

  renderPacks();

  packsEl.addEventListener("change", (e) => {
    const input = e.target.closest("input[name='pack']");
    if (!input) return;
    packId = input.value;
    renderPacks();
    renderCabin();
  });

  iceEl.addEventListener("change", () => {
    iceOn = iceEl.checked;
    renderCabin();
  });

  noteEl.addEventListener("input", () => {
    note = noteEl.value;
    updateWa();
  });

  cartList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = btn.dataset.id;
    const current = cart.get(id) || 0;
    if (btn.dataset.act === "inc") cart.set(id, Math.min(20, current + 1));
    if (btn.dataset.act === "dec") {
      if (current <= 1) cart.delete(id);
      else cart.set(id, current - 1);
    }
    if (btn.dataset.act === "del") cart.delete(id);
    renderCabin();
    updateBadge();
  });

  $("#payBtn").addEventListener("click", payDemo);
  $("#cartBtn").addEventListener("click", () => {
    location.hash = "#/kabin";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeOverlay();
  });

  window.addEventListener("hashchange", route);

  renderCabin();
  updateBadge();
  updateWa();
  route();
}

init();
