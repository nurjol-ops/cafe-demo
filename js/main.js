// Меню: чтобы поменять цену или позицию, правьте только этот список
const MENU = [
  { title: "Кофе", items: [
    { name: "Эспрессо", price: 700, photo: "espresso" },
    { name: "Капучино", note: "250 мл", price: 1200, photo: "kapuchino" },
    { name: "Флэт уайт", note: "двойной эспрессо, 180 мл", price: 1300, photo: "kapuchino" },
    { name: "Латте", note: "300 мл", price: 1300, photo: "kapuchino" },
    { name: "Фильтр", note: "зерно спросите у бариста", price: 1000, photo: "filtr" },
  ] },
  { title: "Со льдом", items: [
    { name: "Айс латте", price: 1400, photo: "ice" },
    { name: "Колд брю", note: "настаивается ночь", price: 1300, photo: "ice" },
  ] },
  { title: "К кофе", items: [
    { name: "Круассан", price: 900, photo: "kruassan" },
    { name: "Круассан с ветчиной и сыром", note: "греем", price: 1600, photo: "kruassan" },
    { name: "Морковный торт", note: "с грецким орехом", price: 1700, photo: "morkov" },
  ] },
];

const DRINKS = [
  { upTo: 15, name: "Эспрессо", text: "Молока нет. Маленький и крепкий." },
  { upTo: 75, name: "Кортадо", text: "Кофе и молоко примерно поровну." },
  { upTo: 145, name: "Флэт уайт", text: "Молоко мягкое, кофе хорошо слышно." },
  { upTo: 200, name: "Капучино", text: "Молока больше, сверху плотная пенка." },
  { upTo: Infinity, name: "Латте", text: "Самый молочный. Кофе еле-еле." },
];

const COFFEE_ML = 40;
const GLASS_ML = 340;
const COFFEE_RGB = [44, 25, 16];
const MILK_RGB = [221, 178, 134];
const GLASS_BOTTOM = 258;
const GLASS_HEIGHT = 240;
const CITY_TIMEZONE = "Asia/Almaty";
const CLOSE_HOUR = 22;

const byId = (id) => document.getElementById(id);
const tenge = (n) => `${n.toLocaleString("ru-RU")} ₸`;

function renderMenu() {
  byId("menu-list").innerHTML = MENU.map((group) => `
    <div class="menu-group"><h2>${group.title}</h2><ul>${group.items.map((item) => `
      <li><button type="button" class="item" data-photo="${item.photo}" data-name="${item.name}">
        <span>${item.name}${item.note ? `<small>${item.note}</small>` : ""}</span><b>${tenge(item.price)}</b>
      </button></li>`).join("")}</ul></div>`).join("");

  const buttons = [...document.querySelectorAll(".item")];
  const show = (button) => {
    buttons.forEach((b) => b.classList.toggle("on", b === button));
    byId("menu-img").src = `img/${button.dataset.photo}.jpg`;
    byId("menu-img").alt = button.dataset.name;
    byId("menu-cap").textContent = button.dataset.name;
  };
  buttons.forEach((button) => {
    ["mouseenter", "focus", "click"].forEach((type) => button.addEventListener(type, () => show(button)));
  });
  show(buttons[1]);
}

function renderMilk() {
  const milk = Number(byId("milk").value);
  const drink = DRINKS.find((d) => milk <= d.upTo);
  const share = Math.min(1, (milk / (milk + COFFEE_ML)) * 1.08);
  const color = COFFEE_RGB.map((c, i) => Math.round(c + (MILK_RGB[i] - c) * share ** 1.4));
  const liquid = ((milk + COFFEE_ML) / GLASS_ML) * GLASS_HEIGHT;
  const foam = milk < 20 ? 3 : 6 + milk / 16;
  byId("liquid").setAttribute("y", GLASS_BOTTOM - liquid);
  byId("liquid").setAttribute("height", liquid);
  byId("liquid").setAttribute("fill", `rgb(${color})`);
  byId("foam").setAttribute("y", GLASS_BOTTOM - liquid - foam);
  byId("foam").setAttribute("height", foam);
  byId("milk-out").innerHTML = `<strong>${drink.name}</strong>${drink.text}`;
}

function renderStatus() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: CITY_TIMEZONE, weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const opensAt = ["Sat", "Sun"].includes(get("weekday")) ? 9 : 8;
  const hour = Number(get("hour"));
  const isOpen = hour >= opensAt && hour < CLOSE_HOUR;
  byId("status").textContent = isOpen ? `Сейчас открыто, до ${CLOSE_HOUR}:00` : "Сейчас закрыто";
}

function initForm() {
  const form = byId("form");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: CITY_TIMEZONE }).format(new Date());
  form.date.min = today;
  form.date.value = today;
  const isWeekend = () => [0, 6].includes(new Date(`${form.date.value}T12:00`).getDay());
  const syncOpening = () => { form.time.min = isWeekend() ? "09:00" : "08:00"; };
  form.date.addEventListener("change", syncOpening);
  syncOpening();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll("input")];
    const isBad = (field) => !field.checkValidity() || !field.value.trim();
    fields.forEach((field) => field.setAttribute("aria-invalid", String(isBad(field))));
    const firstBad = fields.find(isBad);
    if (firstBad) {
      byId("msg").textContent = firstBad.name === "time" && firstBad.value ? `Столик можно взять с ${form.time.min} до 21:00, время с шагом 15 минут.` : "Проверьте поле с красной рамкой.";
      firstBad.focus();
      return;
    }
    const day = form.date.value.split("-").reverse().slice(0, 2).join(".");
    byId("msg").textContent = `${form.name.value.trim()}, стол на ${form.guests.value}, ${day} в ${form.time.value}. Это демо, заявка не отправлена.`;
  });
}

renderMenu();
renderMilk();
renderStatus();
initForm();
byId("milk").addEventListener("input", renderMilk);
