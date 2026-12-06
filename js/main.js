/* «Зерно» — лендинг кофейни (демо). Vanilla JS, без зависимостей. */
(function () {
  "use strict";

  /* ---------- Меню (выдуманные позиции) ---------- */
  const ICONS = {
    cup: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 15h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8v-9Z"/><path d="M28 18h2a4 4 0 0 1 0 8h-2"/><path d="M14 6c0 2 2 2 2 4M20 6c0 2 2 2 2 4"/></svg>',
    glass: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 8h18l-2 24H13L11 8Z"/><path d="M12 16h16"/><circle cx="17" cy="22" r="1.6"/><circle cx="23" cy="26" r="1.6"/></svg>',
    croissant: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26c4-10 24-10 28 0"/><path d="M12 22l3 6M20 20v8M28 22l-3 6"/><path d="M6 26c2 3 6 4 10 3M34 26c-2 3-6 4-10 3"/></svg>',
    cake: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 32V20h24v12H8Z"/><path d="M8 25c3 2 5 2 8 0s5-2 8 0 5 2 8 0"/><path d="M20 20v-5M20 9v2"/></svg>',
  };

  const MENU = {
    coffee: [
      { name: "Эспрессо", desc: "Бразилия + Эфиопия, шоколад и ягоды", price: 140, icon: "cup", tint: "#c8743a" },
      { name: "Капучино", desc: "Плотная пенка, 300 мл", price: 210, icon: "cup", tint: "#a0582b" },
      { name: "Флэт уайт", desc: "Двойной эспрессо, бархатное молоко", price: 230, icon: "cup", tint: "#7a4a2a" },
      { name: "Раф «Зерно»", desc: "Сливки, ваниль, щепотка соли", price: 260, icon: "cup", tint: "#c8743a", tag: "хит" },
      { name: "Фильтр-кофе", desc: "Сезонное зерно, V60 или батч", price: 180, icon: "cup", tint: "#5d3a24" },
      { name: "Какао на овсяном", desc: "Тёмный шоколад 70%", price: 220, icon: "cup", tint: "#7a8c5b" },
    ],
    cold: [
      { name: "Айс латте", desc: "Эспрессо, молоко, лёд", price: 240, icon: "glass", tint: "#7a8c5b" },
      { name: "Эспрессо-тоник", desc: "Тоник, апельсин, двойной шот", price: 260, icon: "glass", tint: "#c8743a", tag: "new" },
      { name: "Колд брю", desc: "Холодная экстракция 18 часов", price: 230, icon: "glass", tint: "#5d3a24" },
      { name: "Лимонад облепиха-розмарин", desc: "Домашний, 400 мл", price: 210, icon: "glass", tint: "#d79a3b" },
    ],
    food: [
      { name: "Круассан классический", desc: "Сливочное масло 82%", price: 150, icon: "croissant", tint: "#d79a3b" },
      { name: "Круассан с ветчиной и сыром", desc: "Тёплый, из печи", price: 260, icon: "croissant", tint: "#a0582b" },
      { name: "Баскский чизкейк", desc: "Карамельная корочка", price: 290, icon: "cake", tint: "#c8743a", tag: "хит" },
      { name: "Морковный торт", desc: "Грецкий орех, сливочный крем", price: 270, icon: "cake", tint: "#7a8c5b" },
    ],
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function dishHTML(d) {
    return `
      <article class="dish">
        <div class="dish-ico" style="background:${d.tint}1f;color:${d.tint}" aria-hidden="true">${ICONS[d.icon]}</div>
        <div>
          <h3>${d.name}${d.tag ? `<span class="tag">${d.tag}</span>` : ""}</h3>
          <p>${d.desc}</p>
        </div>
        <span class="price">${d.price} ₽</span>
      </article>`;
  }

  /* ---------- Вкладки меню ---------- */
  function initTabs() {
    const tabs = $$(".tab");
    const panel = $("#menu-panel");
    const show = (tab) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", tab.id);
      panel.innerHTML = MENU[tab.dataset.cat].map(dishHTML).join("");
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => show(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        show(next);
      });
    });
    show(tabs[0]);
  }

  /* ---------- Шапка и мобильное меню ---------- */
  function initHeader() {
    const header = $(".header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const burger = $(".burger");
    const nav = $(".nav");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      header.classList.add("scrolled");
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- Появление блоков при прокрутке ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Бронь (демо: ничего не отправляется) ---------- */
  function initBooking() {
    const form = $("#booking");
    const msg = $(".form-msg", form);
    const date = $("#b-date", form);
    date.min = new Date().toISOString().slice(0, 10);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = $$("input[required], select[required]", form);
      let firstBad = null;
      fields.forEach((f) => {
        const bad = !f.checkValidity() || f.value.trim() === "";
        f.setAttribute("aria-invalid", String(bad));
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        msg.className = "form-msg err";
        msg.textContent = "Проверьте выделенные поля.";
        firstBad.focus();
        return;
      }
      const name = $("#b-name", form).value.trim();
      const when = new Date(date.value).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
      msg.className = "form-msg ok";
      msg.textContent = `${name}, столик на ${when} в ${$("#b-time", form).value} забронирован. (Демо: заявка никуда не отправлена.)`;
      form.reset();
      fields.forEach((f) => f.removeAttribute("aria-invalid"));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initTabs();
    initReveal();
    initBooking();
    $$(".year").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  });
})();
