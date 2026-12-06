const projectSites = {};

/* 01 · NOMA — медленные путешествия / клуб */
projectSites.noma = {
  name: "Дома",
  mark: "N",
  category: "Путешествия · Клуб",
  theme: "noma",
  type: "marketing",
  headline: "Путешествуй <em>медленнее.</em>",
  description: "Клуб для тех, кто хочет пожить в месте, а не просто проехать через него. Подборка тихих домов, где хочется остаться надолго.",
  cta: "Найти своё место",
  data: {
    places: [
      { name: "Дом в Кальяри, Италия", nights: 7, co2: "12 кг", img: "assets/noma.jpg" },
      { name: "Каменная хата·Карпаты, Украина", nights: 5, co2: "3 кг", img: "assets/kontur.jpg" },
      { name: "Деревянный домик·Хоккайдо, Япония", nights: 10, co2: "8 кг", img: "assets/kanso.jpg" },
    ],
    hosts: [
      { name: "Маэстро Лука", role: "Хозяин дома, бывший пекарь", text: "Я учу гостей делать фокаччи на закваске 48 часов." },
      { name: "Хината Сато", role: "Хранитель сада, Kyoto", text: "Утро начинается с чая и тишины перед остальными." },
    ],
  },
  render() {
    const { places, hosts } = this.data;
    return `
      <section class="project-hero project-hero--noma" id="top">
        <div class="project-hero-copy noma-copy">
          <p class="project-kicker noma-kicker">01 / ДОМА · КЛУБ МЕДЛЕННЫХ ПУТЕШЕСТВИЙ</p>
          <h1>${this.headline}</h1>
          <p class="project-lead noma-lead">${this.description}</p>
          <a class="project-cta noma-cta" href="#map">${this.cta} <span>↓</span></a>
        </div>
          <div class="project-visual-main noma-visual">
          <img src="assets/noma.jpg" alt="Дома: ${this.category}" />
          <figcaption class="project-visual-caption noma-caption">${this.category}</figcaption>
        </div>
      </section>
      <section class="project-section noma-section" id="map">
        <div class="project-section-heading noma-heading">
          <h2>Где можно остановиться</h2>
          <p>Тихие дома без толп туристов. Каждое место выбрано лично.</p>
        </div>
        <div class="noma-map-grid">
          ${places
            .map(
              (p, i) =>
                `<article class="noma-place">
                  <img src="${p.img}" alt="${p.name}" loading="lazy" />
                  <div class="noma-place-copy">
                    <h3>${p.name}</h3>
                    <span class="noma-nights">${p.nights} ночей · примерный углеродный след: <strong>${p.co2}</strong></span>
                    <button class="noma-calc" type="button" data-place="${i}">Рассчитать свой след ↓</button>
                  </div>
                </article>`
            )
            .join("")}
        </div>
        <div class="noma-result" id="noma-result" aria-live="polite"></div>
      </section>
      <section class="project-section noma-section" id="hosts">
        <div class="project-section-heading noma-heading">
          <h2>Местные хозяева</h2>
          <p>Истории людей, которые знают своё место лучше гидов.</p>
        </div>
        <div class="noma-host-grid">
          ${hosts
            .map(
              (h) =>
                `<article class="noma-host">
                  <div class="noma-host-avatar"></div>
                  <div class="noma-host-copy">
                    <h3>${h.name}</h3>
                    <p class="noma-host-role">${h.role}</p>
                    <p class="noma-host-text">${h.text}</p>
                  </div>
                </article>`
            )
            .join("")}
        </div>
      </section>
      <section class="project-section noma-section noma-contact" id="contact">
        <div class="noma-contact-wrap">
          <div>
            <h2>Хотите найти своё место?</h2>
            <p>Напишите, куда тянет — подберем тихий дом и маршрут без спешки.</p>
          </div>
          <a class="project-cta noma-cta noma-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Обсудить поездку <span>↗</span></a>
        </div>
      </section>
    `;
  },
  init() {
    const result = document.getElementById("noma-result");
    document.querySelectorAll(".noma-calc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.place;
        const place = this.data.places[idx];
        const total = (45 * place.nights).toLocaleString();
        result.innerHTML = `
          <p class="noma-result-text">Поездка в <strong>${place.name}</strong> на ${place.nights} ночей ≈ <strong>${total} кг CO₂</strong> в сравнении с обычным туром.</p>
          <p class="noma-result-tip">Совет: поезжай на поезде и оставайся подольше — след сокращается почти в 2 раза.</p>
        `;
        result.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  },
};
/* 02 · FORMA — студия движения / тренировки */
projectSites.forma = {
  name: "Ритм",
  mark: "F",
  category: "Студия движения · Тренировки",
  theme: "forma",
  type: "marketing",
  headline: "Двигайся <em>с намерением.</em>",
  description: "Тренировки, которые подстраиваются под реальную жизнь. Не гонка за результатом, а способ услышать себя.",
  cta: "Записаться на занятие",
  data: {
    practices: ["Силовая · 45 мин · Средний", "Mobility · 30 мин · Лёгкий", "Mindful · 60 мин · Лёгкий"],
    quiz: [["Какой ритм дня?", ["Утро", "Вечер", "Любой момент"]], ["Что важнее?", ["Сила", "Гибкость", "Баланс"]]],
  },
  render() {
    const { practices, quiz } = this.data;
    return `
      <section class="project-hero project-hero--forma" id="top">
        <div class="project-hero-copy forma-copy">
          <p class="project-kicker forma-kicker">02 / РИТМ · СТУДИЯ ДВИЖЕНИЯ</p>
          <h1>${this.headline}</h1>
          <p class="project-lead forma-lead">${this.description}</p>
          <a class="project-cta forma-cta" href="#quiz">Подобрать тренировку <span>↓</span></a>
        </div>
        <div class="project-visual-main forma-visual">
          <img src="assets/forma.jpg" alt="Forma: ${this.category}" />
          <figcaption class="project-visual-caption forma-caption">${this.category}</figcaption>
        </div>
      </section>
      <section class="project-section forma-section" id="practices">
        <div class="project-section-heading forma-heading">
          <h2>Виды практики</h2>
          <p>Небольшие группы, внимательные тренеры.</p>
        </div>
        <div class="forma-practice-grid">
          ${practices.map((p) => {
            const parts = p.split(" · ");
            return `<article class="forma-practice"><h3>${parts[0]}</h3><span class="forma-practice-meta">${parts.slice(1).join(" · ")}</span><div class="forma-intensity"></div></article>`;
          }).join("")}
        </div>
      </section>
      <section class="project-section forma-section" id="quiz">
        <div class="project-section-heading forma-heading">
          <h2>Подбери своего тренера</h2>
          <p>Два вопроса — и мы предложим тренера под твой ритм.</p>
        </div>
        <div class="forma-quiz" id="forma-quiz">
          ${quiz.map((q, i) => `<div class="forma-question" data-step="${i}"><h3>${q[0]}</h3><div class="forma-options">${q[1].map((a) => `<button class="forma-option" type="button" data-step="${i}" data-val="${a}">${a}</button>`).join("")}</div></div>`).join("")}
          <div class="forma-result" id="forma-result" aria-live="polite"></div>
        </div>
      </section>
      <section class="project-section forma-section forma-contact" id="contact">
        <div class="forma-contact-wrap">
          <div>
            <h2>Первое занятие — бесплатно</h2>
            <p>Приходи в удобной одежде.</p>
          </div>
          <a class="project-cta forma-cta forma-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Записаться <span>↗</span></a>
        </div>
      </section>
    `;
  },
  init() {
    const steps = document.querySelectorAll(".forma-question");
    const result = document.getElementById("forma-result");
    let cur = 0;
    const ans = {};
    const show = () => steps.forEach((s, i) => (s.style.display = i === cur ? "block" : "none"));
    show();
    document.querySelectorAll(".forma-option").forEach((b) => {
      b.addEventListener("click", () => {
        ans[b.dataset.step] = b.dataset.val;
        b.parentNode.querySelectorAll(".forma-option").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        if (cur < steps.length - 1) {
          cur++;
          show();
        } else {
          const m = ans["0"] === "Утро" ? "тренер по энергетике" : ans["0"] === "Вечер" ? "тренер по восстановлению" : "универсальный тренер";
          const f = ans["1"] === "Сила" ? "силовой функции" : ans["1"] === "Гибкость" ? "дыхательной практики" : "осознанности";
          result.innerHTML = `<p class="forma-result-text">Ваш match — <strong>${m}</strong> (<strong>${f}</strong>). Запишитесь на первое занятие.</p>`;
          result.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
    document.querySelectorAll(".forma-intensity").forEach((bar) => {
      bar.addEventListener("mouseenter", () => {
        bar.style.width = ["70%", "40%", "90%"][Math.floor(Math.random() * 3)];
      });
      bar.addEventListener("mouseleave", () => (bar.style.width = ""));
    });
  },
};

/* 03 · СРЕДА — городской журнал */
projectSites.sreda = {
  name: "Среда",
  mark: "с",
  category: "Городской журнал",
  theme: "sreda",
  type: "news",
  headline: "Город для жизни, <em>а не наоборот.</em>",
  description: "Истории о людях, местах и переменах, которые делают город ближе.",
  cta: "Читать истории",
  data: {
    zones: [["Заводской район", "Шум станков и разговоры", "#d5a77e"], ["Старый парк", "Пение птиц и шуршание листвы", "#7e9b7d"], ["Книжный двор", "Шелест страниц и шаги по плитке", "#a99ac5"]],
    walks: [["Маршрут на тихий воскресенье", "45 мин", "5 остановок"], ["По neighbourhood-мастерским", "60 мин", "7 остановок"], ["Закаты у воды", "30 мин", "3 остановки"]],
  },
  render() {
    const { zones, walks } = this.data;
    return `
      <section class="project-hero project-hero--sreda" id="top">
        <div class="project-hero-copy sreda-copy"><p class="project-kicker sreda-kicker">03 / СРЕДА · ГОРОДСКОЙ ЖУРНАЛ</p><h1>${this.headline}</h1><p class="project-lead sreda-lead">${this.description}</p><a class="project-cta sreda-cta" href="#zones">Звуковая карта <span>↓</span></a></div>
        <div class="project-visual-main sreda-visual"><img src="assets/sreda.jpg" alt="Среда: ${this.category}" /><figcaption class="project-visual-caption sreda-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section sreda-section" id="zones">
        <div class="project-section-heading sreda-heading"><h2>Звуковая карта города</h2><p>Нажми на район — услышишь его атмосферу.</p></div>
        <div class="sreda-zone-grid">${zones.map((z,i)=>`<article class="sreda-zone" style="--zone-color:${z[2]}"><div class="sreda-zone-dot"></div><div class="sreda-zone-copy"><h3>${z[0]}</h3><span class="sreda-zone-sound">${z[1]}</span></div><button class="sreda-zone-play" type="button" data-sound="${z[1]}">▶</button></article>`).join("")}</div>
        <div class="sreda-player" id="sreda-player"><span class="sreda-player-now"></span></div>
      </section>
      <section class="project-section sreda-section" id="walks">
        <div class="project-section-heading sreda-heading"><h2>Аудиопрогулки</h2><p>Пройди маршрут с историей в ушах.</p></div>
        <div class="sreda-walk-list">${walks.map(w=>`<article class="sreda-walk"><div class="sreda-walk-copy"><h3>${w[0]}</h3><span class="sreda-walk-meta">${w[1]} · ${w[2]}</span></div><button class="sreda-walk-link" type="button" data-walk="${w[0]}">Прослушать ↗</button></article>`).join("")}</div>
      </section>
      <section class="project-section sreda-section sreda-contact" id="contact">
        <div class="sreda-contact-wrap"><div><h2>Расскажи свою историю города</h2><p>Какое место в районе стоит внимания? Опубликуем лучшие заметки.</p></div><a class="project-cta sreda-cta sreda-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Отправить заметку <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    const now = document.querySelector(".sreda-player-now");
    document.querySelectorAll(".sreda-zone-play").forEach((b) => b.addEventListener("click", () => {
      now.textContent = "Сейчас играет: " + b.dataset.sound;
      document.getElementById("sreda-player").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));
    document.querySelectorAll(".sreda-walk-link").forEach((button) => button.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) { now.textContent = "Маршрут: " + button.dataset.walk; return; }
      window.speechSynthesis.cancel();
      const narration = new SpeechSynthesisUtterance(`${button.dataset.walk}. Аудиомаршрут проекта Среда.`);
      narration.lang = "ru-RU";
      window.speechSynthesis.speak(narration);
      now.textContent = "Сейчас звучит: " + button.dataset.walk;
    }));
  },
};

/* 04 · LUNO — приложение для сна */
projectSites.luno = {
  name: "Сон",
  mark: "L",
  category: "Сон · Приложение",
  theme: "luno",
  type: "marketing",
  headline: "Спи глубже. <em>Просыпайся мягче.</em>",
  description: "Маленький вечерний ритуал, который помогает отпустить день и вернуть спокойный сон.",
  cta: "Попробовать Luno",
  data: {
    rituals: ["Звуковые сцены для вечера", "Дыхательный ритуал перед сном", "Утро без спешки — будильник в фазе лёгкого сна"],
    moon: ["Новолуние", "Растущая луна", "Полнолуние", "Убывающая луна"],
  },
  render() {
    return `
      <section class="project-hero project-hero--luno" id="top">
        <div class="project-hero-copy luno-copy"><p class="project-kicker luno-kicker">04 / СОН · ПРИЛОЖЕНИЕ ДЛЯ СНА</p><h1>${this.headline}</h1><p class="project-lead luno-lead">${this.description}</p><a class="project-cta luno-cta" href="#calculator">Калькулятор сна <span>↓</span></a></div>
        <div class="project-visual-main luno-visual"><img src="assets/luno.jpg" alt="Luno: ${this.category}" /><figcaption class="project-visual-caption luno-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section luno-section" id="rituals">
        <div class="project-section-heading luno-heading"><h2>Вечерние ритуалы</h2><p>Без уведомлений и тревожных будильников.</p></div>
        <div class="luno-ritual-grid">${this.data.rituals.map((r) => `<article class="luno-ritual"><h3>${r}</h3></article>`).join("")}</div>
      </section>
      <section class="project-section luno-section" id="calculator">
        <div class="project-section-heading luno-heading"><h2>Калькулятор долга по сну</h2><p>Сколько часов недосыпаешь в неделю?</p></div>
        <div class="luno-calc"><label>Нужно сна <input type="number" id="luno-need" value="8" min="4" max="12" /></label><label>Спишь <input type="number" id="luno-actual" value="6" min="0" max="12" /></label><button class="luno-calc-btn" type="button">Рассчитать</button></div>
        <div class="luno-calc-result" id="luno-calc-result" aria-live="polite"></div>
      </section>
      <section class="project-section luno-section luno-contact" id="contact">
        <div class="luno-contact-wrap"><div><h2>Начни с одной минуты</h2><p>Включи тишину, отложи телефон.</p></div><a class="project-cta luno-cta luno-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Попробовать практику <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    const btn = document.querySelector(".luno-calc-btn");
    const result = document.getElementById("luno-calc-result");
    btn.addEventListener("click", () => {
      const need = +document.getElementById("luno-need").value || 8;
      const actual = +document.getElementById("luno-actual").value || 6;
      const pd = Math.max(0, need - actual);
      const pw = (pd * 7).toFixed(1);
      result.innerHTML = `<p class="luno-result-text">Недосып: <strong>${pd} час(а) в сутки</strong> — <strong>${pw} часов в неделю</strong>. Luno поможет вернуть часть этого времени спокойному сну.</p>`;
      result.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  },
};

/* 05 · KANSO — интернет-магазин предметов для дома */
projectSites.kanso = {
  name: "Лад",
  mark: "K",
  category: "Дом · Предметы",
  theme: "kanso",
  type: "shop",
  headline: "Пространство, где <em>хорошо.</em>",
  description: "Вещи простых форм и честных материалов — для дома, в котором можно выдохнуть.",
  cta: "Выбрать предмет",
  data: {
    products: [["Керамическая ваза", "Ручная работа · песочная глазурь", "Керамическая мастерская", "4 800 сом"], ["Льняной плед", "Мягкий лён · натуральный оттенок", "Льняное производство", "8 900 сом"], ["Настольный светильник", "Дуб · тёплый рассеянный свет", "Столярная мастерская", "12 400 сом"], ["Чаша для дома", "Керамика · малая серия", "Гончарная мастерская", "2 600 сом"], ["Поднос Nami", "Массив ясеня · масло", "Мебельная мастерская", "3 900 сом"], ["Свеча Sumi", "Соевый воск · кедр и чай", "Ароматическая мастерская", "1 700 сом"]],
  },
  render() {
    const p = this.data.products;
    return `
      <section class="project-hero project-hero--kanso" id="top">
        <div class="project-hero-copy kanso-copy"><p class="project-kicker kanso-kicker">05 / ЛАД · ПРЕДМЕТЫ ДЛЯ ДОМА</p><h1>${this.headline}</h1><p class="project-lead kanso-lead">${this.description}</p><a class="project-cta kanso-cta" href="#collection">Коллекция <span>↓</span></a></div>
        <div class="project-visual-main kanso-visual"><img src="assets/kanso.jpg" alt="Лад: ${this.category}" /><figcaption class="project-visual-caption kanso-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section kanso-section" id="collection">
        <div class="project-section-heading kanso-heading"><h2>Выбор редакции</h2><p>Только необходимое: честные материалы и минималистичная упаковка.</p></div>
        <div class="kanso-product-grid">${p.map((x,i)=>`<article class="kanso-product"><div class="kanso-product-visual"></div><div class="kanso-product-copy"><h3>${x[0]}</h3><span class="kanso-product-material">${x[1]}</span><span class="kanso-product-origin">${x[2]}</span><span class="kanso-product-price">${x[3]}</span><button class="kanso-ar" type="button" data-title="${x[0]}" data-price="${x[3]}">Добавить в корзину +</button></div></article>`).join("")}</div>
        <div class="kanso-cart" aria-live="polite"><div><span>КОРЗИНА</span><strong data-kanso-count>0 товаров</strong></div><p data-kanso-items>Корзина пока пуста.</p><a class="project-cta kanso-cta" href="#sales">Перейти к заказу ↗</a></div>
      </section>
      <section class="project-section kanso-section kanso-contact" id="contact">
        <div class="kanso-contact-wrap"><div><h2>Тихий шоппинг</h2><p>Нет распродаж и скидок — только честные цены и вещи на годы.</p></div><a class="project-cta kanso-cta kanso-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Написать нам <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    const basket = [];
    document.querySelectorAll(".kanso-ar").forEach((button) => button.addEventListener("click", () => {
      basket.push(`${button.dataset.title} — ${button.dataset.price}`);
      const remainder = basket.length % 10;
      const suffix = basket.length % 100 >= 11 && basket.length % 100 <= 14 ? "товаров" : remainder === 1 ? "товар" : remainder >= 2 && remainder <= 4 ? "товара" : "товаров";
      document.querySelector("[data-kanso-count]").textContent = `${basket.length} ${suffix}`;
      document.querySelector("[data-kanso-items]").textContent = basket.join(" · ");
      document.querySelector(".legacy-sales-form textarea").value = `Заказ из каталога Лад: ${basket.join(", ")}`;
      button.textContent = "В корзине ✓";
    }));
  },
};

/* 06 · POLLEN — цветочная мастерская */
projectSites.pollen = {
  name: "Цветы",
  mark: "P",
  category: "Цветочная мастерская",
  theme: "pollen",
  type: "shop",
  headline: "Цветы, которые <em>говорят за тебя.</em>",
  description: "Собираем сезонные букеты с характером — для важных слов и обычных хороших дней.",
  cta: "Выбрать букет",
  data: {
    meanings: [["Пион", "Счастье и процветание", "от 2 400 сом"], ["Тюльпан", "Тёплое признание", "от 1 900 сом"], ["Роза", "Нежность и уважение", "от 2 800 сом"], ["Эвкалипт", "Свежесть и спокойствие", "от 1 700 сом"]],
    seasons: ["Весна", "Лето", "Осень", "Зима"],
  },
  render() {
    const { meanings, seasons } = this.data;
    return `
      <section class="project-hero project-hero--pollen" id="top">
        <div class="project-hero-copy pollen-copy"><p class="project-kicker pollen-kicker">06 / ЦВЕТЫ · ЦВЕТОЧНАЯ МАСТЕРСКАЯ</p><h1>${this.headline}</h1><p class="project-lead pollen-lead">${this.description}</p><a class="project-cta pollen-cta" href="#meanings">Язык цветов <span>↓</span></a></div>
        <div class="project-visual-main pollen-visual"><img src="assets/pollen.jpg" alt="Цветы: ${this.category}" /><figcaption class="project-visual-caption pollen-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section pollen-section" id="meanings">
        <div class="project-section-heading pollen-heading"><h2>Что говорят цветы</h2><p>Выбирай букет не по цвету, а по смыслу.</p></div>
        <div class="pollen-meaning-grid">${meanings.map((m) => `<article class="pollen-meaning"><h3>${m[0]}</h3><p>${m[1]}</p><strong>${m[2]}</strong><button class="pollen-select" type="button" data-bouquet="${m[0]}" data-price="${m[2]}">Выбрать букет ↗</button></article>`).join("")}</div>
      </section>
      <section class="project-section pollen-section" id="seasons">
        <div class="project-section-heading pollen-heading"><h2>Сезонный календарь</h2><p>Какие цветы растут сейчас — и какие ждать впереди.</p></div>
        <div class="pollen-season-list">${seasons.map((s) => `<article class="pollen-season"><span class="pollen-season-dot"></span><span class="pollen-season-name">${s}</span></article>`).join("")}</div>
      </section>
      <section class="project-section pollen-section pollen-contact" id="contact">
        <div class="pollen-contact-wrap"><div><h2>Составьте букет с характером</h2><p>Сезонные цветы, собранные вручную, с открыткой и доставкой в день заказа.</p></div><a class="project-cta pollen-cta pollen-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Заказать букет <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    document.querySelectorAll(".pollen-select").forEach((button) => button.addEventListener("click", () => {
      document.querySelector(".legacy-sales-form textarea").value = `Букет ${button.dataset.bouquet} — ${button.dataset.price}`;
      button.textContent = "Выбрано ✓";
      document.querySelector("#sales").scrollIntoView({ behavior: "smooth" });
    }));
  },
};

/* 07 · NORTHSTAR — одежда на каждый день */
projectSites.northstar = {
  name: "Тропа",
  mark: "N°",
  category: "Одежда · На каждый день",
  theme: "northstar",
  type: "shop",
  headline: "Создано для <em>долгого пути.</em>",
  description: "Универсальная одежда из натуральных материалов — для своего маршрута, а не чужих правил.",
  cta: "Смотреть коллекцию",
  data: {
    products: [["Куртка North", "Органический хлопок · графит", "18 900 сом"], ["Футболка Base", "Плотный хлопок · молочный", "4 200 сом"], ["Рубашка Route", "Лён · свободный крой", "8 700 сом"], ["Сумка Field", "Переработанный нейлон", "6 500 сом"], ["Шапка Meridian", "Шерсть мериноса · хвоя", "3 800 сом"], ["Брюки Longway", "Хлопок · прямой крой", "9 900 сом"]],
    care: ["Стирай при 30° — так ткань дольше держит форму", "Суши расправленным, не вешай на верёвку мокрым", "Убирай на вешалку — меньше заломов, дольше срок службы"],
  },
  render() {
    const { products, care } = this.data;
    return `
      <section class="project-hero project-hero--northstar" id="top">
        <div class="project-hero-copy northstar-copy"><p class="project-kicker northstar-kicker">07 / ТРОПА · ОДЕЖДА НА КАЖДЫЙ ДЕНЬ</p><h1>${this.headline}</h1><p class="project-lead northstar-lead">${this.description}</p><a class="project-cta northstar-cta" href="#collection">Коллекция <span>↓</span></a></div>
        <div class="project-visual-main northstar-visual"><img src="assets/northstar.jpg" alt="Тропа: ${this.category}" /><figcaption class="project-visual-caption northstar-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section northstar-section" id="collection">
        <div class="project-section-heading northstar-heading"><h2>Выбор редакции</h2><p>Меньше вещей, больше смысла. Коллекции, которые живут годами.</p></div>
        <div class="northstar-product-grid">${products.map((x,i)=>`<article class="northstar-product"><div class="northstar-product-visual"></div><div class="northstar-product-copy"><h3>${x[0]}</h3><span class="northstar-product-material">${x[1]}</span><span class="northstar-product-price">${x[2]}</span><label class="northstar-size-label">Размер<select data-size-for="${x[0]}">${i === 4 ? `<option selected>Универсальный</option>` : `<option>XS</option><option>S</option><option selected>M</option><option>L</option><option>XL</option>`}</select></label><button class="northstar-add" type="button" data-title="${x[0]}" data-price="${x[2]}">Добавить в корзину ↗</button><button class="northstar-care" type="button" data-tip="${care[i%care.length]}">Инструкция по уходу</button></div></article>`).join("")}</div>
      </section>
      <section class="project-section northstar-section" id="repair">
        <div class="project-section-heading northstar-heading"><h2>Ремонт вместо замены</h2><p>Принеси любимую вещь — починим, чтобы она служила ещё годы.</p></div>
        <div class="northstar-repair"><p>Услуга ремонта доступна в студии. Оставь заявку — и мы свяжемся.</p></div>
      </section>
      <section class="project-section northstar-section northstar-contact" id="contact">
        <div class="northstar-contact-wrap"><div><h2>Подбери свой маршрут</h2><p>Напиши, что ищешь — подберем вещи под твой стиль.</p></div><a class="project-cta northstar-cta northstar-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Связаться <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    document.querySelectorAll(".northstar-care").forEach((b) => b.addEventListener("click", () => {
      b.textContent = b.dataset.tip;
      b.classList.add("is-open");
    }));
    document.querySelectorAll(".northstar-add").forEach((button) => button.addEventListener("click", () => {
      const size = document.querySelector(`[data-size-for="${button.dataset.title}"]`).value;
      const form = document.querySelector(".legacy-sales-form textarea");
      form.value = `${form.value ? `${form.value}\n` : "Заказ из каталога Тропа:\n"}${button.dataset.title} · размер ${size} · ${button.dataset.price}`;
      button.textContent = `В корзине · ${size} ✓`;
      document.querySelector("#sales").scrollIntoView({ behavior: "smooth" });
    }));
  },
};

/* 08 · AURO — кофейня и завтраки */
projectSites.auro = {
  name: "Утро",
  mark: "A",
  category: "Кофейня · Завтраки",
  theme: "auro",
  type: "menu",
  headline: "Хороший день <em>начинается здесь.</em>",
  description: "Кофе, завтраки и немного времени для себя. Заходи по дороге или оставайся подольше.",
  cta: "Открыть меню",
  data: {
    beans: [["Эфиопия Иргачеф", "Цитрусовые · ягоды", "Ферма Worka"], ["Колумбия Уила", "Шоколад · орехи", "Ферма La Esperanza"], ["Кения АА", "Ягоды · вино", "Ферма Muranga"]],
    menu: [["Фильтр дня", "Яркий сезонный лот, 250 мл", "240 сом"], ["Капучино", "Двойной эспрессо и молоко", "290 сом"], ["Матча-тоник", "Матча, тоник и апельсин", "360 сом"], ["Тост с авокадо", "Заквасочный хлеб, авокадо, яйцо", "520 сом"], ["Гранола", "Йогурт, ягоды, домашняя гранола", "440 сом"], ["Большой завтрак", "Яйца, овощи, хлеб и сыр", "690 сом"], ["Круассан", "Слоёный, из собственной печи", "210 сом"], ["Булочка с корицей", "Тёплая, с глазурью из сливочного сыра", "260 сом"]],
  },
  render() {
    const { beans, menu } = this.data;
    return `
      <section class="project-hero project-hero--auro" id="top">
        <div class="project-hero-copy auro-copy"><p class="project-kicker auro-kicker">08 / УТРО · КОФЕЙНЯ И ЗАВТРАКИ</p><h1>${this.headline}</h1><p class="project-lead auro-lead">${this.description}</p><a class="project-cta auro-cta" href="#menu">Меню <span>↓</span></a></div>
        <div class="project-visual-main auro-visual"><img src="assets/auro.jpg" alt="Утро: ${this.category}" /><figcaption class="project-visual-caption auro-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section auro-section" id="beans">
        <div class="project-section-heading auro-heading"><h2>Зёрна от обжарщиков</h2><p>Небольшие партии, честная обжарка, история каждого сорта.</p></div>
        <div class="auro-bean-grid">${beans.map((b) => `<article class="auro-bean"><h3>${b[0]}</h3><span class="auro-bean-notes">${b[1]}</span><span class="auro-bean-farm">${b[2]}</span></article>`).join("")}</div>
      </section>
      <section class="project-section auro-section" id="menu">
        <div class="project-section-heading auro-heading"><h2>Меню дня</h2><p>Кофе и завтраки подаются весь день.</p></div>
        <div class="menu-tools"><div class="menu-filters">${["Всё", "Кофе", "Завтраки", "Выпечка"].map((c, i) => `<button class="filter-chip${i === 0 ? " is-active" : ""}" type="button" data-menu-filter="${c}">${c}</button>`).join("")}</div><button class="basket-button" type="button" aria-live="polite">Заказ: <span id="basket-count">0</span> · <span data-basket-total>0 сом</span></button></div>
        <div class="menu-grid">${menu.map((x, i) => `<article class="menu-item" data-category="${i < 3 ? "Кофе" : i < 6 ? "Завтраки" : "Выпечка"}"><img class="menu-item-image" src="assets/${["food-dessert", "food-brunch", "food-dessert", "food-pancake", "food-salad", "food-brunch", "food-pastry", "food-pastry"][i]}.jpg" alt="${x[1]}" loading="lazy" /><div class="menu-item-copy"><span class="item-category">${i < 3 ? "Кофе" : i < 6 ? "Завтрак" : "Выпечка"}</span><div class="menu-item-top"><h3>${x[0]}</h3><span class="item-price">${x[2]}</span></div><p>${x[1]}</p><button class="item-add" type="button" data-add="${x[0]}" data-price="${x[2]}">Добавить в заказ +</button></div></article>`).join("")}</div>
      </section>
      <section class="project-section auro-section auro-contact" id="contact">
        <div class="auro-contact-wrap"><div><h2>Заходи на кофе</h2><p>Зёрна от небольших обжарщиков, завтраки весь день.</p></div><a class="project-cta auro-cta auro-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Написать нам <span>↗</span></a></div>
      </section>
    `;
  },
  init() {
    let count = 0;
    const items = [];
    const btn = document.querySelector(".basket-button");
    const el = document.getElementById("basket-count");
    document.querySelectorAll(".item-add").forEach((b) => b.addEventListener("click", () => {
      count++;
      items.push(`${b.dataset.add} — ${b.dataset.price}`);
      el.textContent = count;
      const total = items.reduce((sum, item) => sum + Number(item.match(/[0-9 ]+(?= сом$)/)?.[0].replace(/\s/g, "") || 0), 0);
      document.querySelector("[data-basket-total]").textContent = `${total.toLocaleString("ru-RU")} сом`;
      const n = document.createElement("div");
      n.className = "menu-notice is-visible";
      n.textContent = `${b.dataset.add} добавлено · всего: ${count}`;
      document.body.append(n);
      setTimeout(() => n.remove(), 2000);
    }));
    btn.addEventListener("click", () => {
      document.querySelector(".legacy-sales-form textarea").value = count ? `Заказ из меню: ${items.join(", ")}` : "Пока ничего не добавлено — помогите выбрать.";
      document.querySelector("#sales").scrollIntoView({ behavior: "smooth" });
    });
    document.querySelectorAll(".filter-chip").forEach((f) => f.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((x) => x.classList.remove("is-active"));
      f.classList.add("is-active");
      const cat = f.dataset.menuFilter;
      document.querySelectorAll(".menu-item").forEach((m) => (m.hidden = cat !== "Всё" && m.dataset.category !== cat));
    }));
  },
};

/* 09 · KONTUR — архитектурное бюро */
projectSites.kontur = {
  name: "Пространство",
  mark: "K",
  category: "Архитектурное бюро",
  theme: "kontur",
  type: "marketing",
  headline: "Форма следует <em>за жизнью.</em>",
  description: "Проектируем пространства, в которых архитектура не спорит с привычками, а помогает им раскрыться.",
  cta: "Обсудить пространство",
  data: {
    objects: [["Дом у воды", "Кирпич · стекло · дерево", "2024"], ["Квартира в центре", "Бетон · сталь · лиственница", "2023"], ["Дача в лесу", "Сосна · камень · стекло", "2022"]],
    process: [["Исследуем место", "Свет, ландшафт, люди"], ["Находим форму", "Ясная архитектурная идея"], ["Доводим до дома", "Сопровождение реализации"]],
  },
  render() {
    const { objects, process: proc } = this.data;
    return `
      <section class="project-hero project-hero--kontur" id="top">
        <div class="project-hero-copy kontur-copy"><p class="project-kicker kontur-kicker">09 / ПРОСТРАНСТВО · АРХИТЕКТУРНОЕ БЮРО</p><h1>${this.headline}</h1><p class="project-lead kontur-lead">${this.description}</p><a class="project-cta kontur-cta" href="#process">Процесс <span>↓</span></a></div>
        <div class="project-visual-main kontur-visual"><img src="assets/kontur.jpg" alt="Пространство: ${this.category}" /><figcaption class="project-visual-caption kontur-caption">${this.category}</figcaption></div>
      </section>
      <section class="project-section kontur-section" id="objects">
        <div class="project-section-heading kontur-heading"><h2>Реализованные объекты</h2><p>Архитектура, которая служит жизни.</p></div>
        <div class="kontur-object-grid">${objects.map((o) => `<article class="kontur-object"><div class="kontur-object-visual"></div><div class="kontur-object-copy"><h3>${o[0]}</h3><span class="kontur-object-material">${o[1]}</span><span class="kontur-object-year">${o[2]}</span></div></article>`).join("")}</div>
      </section>
      <section class="project-section kontur-section" id="process">
        <div class="project-section-heading kontur-heading"><h2>Как мы работаем</h2><p>От первого эскиза до последнего выключателя.</p></div>
        <div class="kontur-process-list">${proc.map((p, i) => `<article class="kontur-process-step"><span class="kontur-process-num">0${i + 1}</span><div class="kontur-process-copy"><h3>${p[0]}</h3><p>${p[1]}</p></div></article>`).join("")}</div>
      </section>
      <section class="project-section kontur-section kontur-contact" id="contact">
        <div class="kontur-contact-wrap"><div><h2>Обсуди своё пространство</h2><p>Напиши о проекте — подберем решение под контекст места.</p></div><a class="project-cta kontur-cta kontur-cta--light" href="mailto:hello@example.com?subject=${encodeURIComponent(`Проект ${this.name}`)}">Написать нам <span>↗</span></a></div>
      </section>
    `;
  },
  init() {},
};

// The remaining concepts use the same editorial framework, with their own
// voice, content, imagery, palette and interaction instead of empty links.
const extendedProjects = {
  moya: { name: "Рядом", mark: "р", category: "Сервис заботы о близких", theme: "moya", type: "marketing", headline: "Забота — это быть <em>рядом.</em>", description: "Спокойный сервис для семейных дел: важные напоминания, общий список забот и короткая связь без лишнего шума.", image: "moya", cta: "Подключить семейный круг", section: "Забота в одном месте", intro: "Понятные инструменты помогают договориться и разделить повседневные дела.", items: [["Общие планы", "Семейный календарь с мягкими напоминаниями.", "Бесплатно"], ["Список дел", "Поручения можно распределить между близкими.", "Бесплатно"], ["Семейный круг", "Общие списки и календарь для всей семьи.", "290 сом / месяц"]], end: "Меньше тревоги в чате — больше времени друг для друга." },
  takt: { name: "Игрушки", mark: "и", category: "Маркетплейс игрушек", theme: "takt", type: "shop", headline: "Играть — значит <em>открывать мир.</em>", description: "Подборка игрушек, которые помогают придумывать истории, собирать, мастерить и исследовать — с понятным возрастом и материалами.", image: "park-detail", cta: "Найти свою игру", section: "Игры для больших открытий", intro: "Выбирай по возрасту и интересам — карточки сразу покажут, для кого создана игрушка.", items: [["Деревянный конструктор", "Набор деталей для первых архитектурных идей.", "1 890 сом", "3–5 лет"], ["Набор юного исследователя", "Лупа, блокнот и карточки наблюдений.", "1 250 сом", "6–8 лет"], ["Большой набор магнитов", "Цветные детали для объёмных конструкций.", "2 750 сом", "6–8 лет"], ["Театр теней", "Фигурки и декорации для собственных сказок.", "1 600 сом", "3–5 лет"], ["Лаборатория опытов", "Безопасные опыты с водой, светом и цветом.", "2 300 сом", "9–12 лет"], ["Пазл «Город»", "Иллюстрированная карта с деталями и загадками.", "980 сом", "6–8 лет"]], end: "Подари не очередную вещь, а повод придумать что-то своё." },
  terra: { name: "Корень", mark: "к", category: "Уход на растительной основе", theme: "terra", type: "shop", headline: "Уход начинается с <em>простого.</em>", description: "Понятная косметика с коротким составом, честными объяснениями и ритуалами, которые легко встроить в день.", image: "terra", cta: "Подобрать уход", section: "Три шага без перегруза", intro: "Каждое средство решает конкретную задачу и сочетается с остальными.", items: [["Мягкое очищение", "Гель с овсом для ежедневного умывания.", "850 сом"], ["Увлажнение", "Лёгкий крем с растительными маслами.", "1 250 сом"], ["Защита", "Бальзам для рук и сухих участков кожи.", "650 сом"]], end: "Сначала разберись в потребностях кожи, потом добавляй средства." },
  aster: { name: "Арена", mark: "а", category: "Компьютерный клуб · бронирование", theme: "aster", type: "marketing", headline: "Твоя игра. Твой <em>ряд.</em>", description: "Выбирай мощное место, удобное время и компанию. Конфигурации компьютеров, свободные слоты и стоимость — сразу на одной странице.", image: "music-detail", cta: "Забронировать место", section: "Выбери формат игры", intro: "От короткой катки после учёбы до ночного турнира с командой.", items: [["Solo", "Одно игровое место · RTX 4070 · 240 Гц.", "200 сом / час"], ["Duo", "Два места рядом · общий экран статистики.", "380 сом / час"], ["Squad", "Пять мест командой · отдельная зона.", "850 сом / час"]], end: "Выбери место, проверь время и приходи играть." },
  smena: { name: "Мастерская", mark: "м", category: "Платформа практического обучения", theme: "smena", type: "news", headline: "Учись делать <em>своими руками.</em>", description: "Короткие практические курсы от людей, которые умеют своё дело: от первого эскиза до готового результата.", image: "smena", cta: "Выбрать мастер-класс", section: "Знание через практику", intro: "Каждый курс заканчивается вещью, навыком или проектом, который можно показать.", items: [["Керамика с нуля", "Слепи чашку и разберись с основными формами.", "1 800 сом · 2 занятия"], ["Основы фотографии", "Научись замечать свет и собери серию кадров.", "2 400 сом · 3 занятия"], ["Первые строчки", "Освой швейную машину и сшей простую сумку.", "1 200 сом · 2 занятия"]], end: "Выбери навык, который давно хотелось попробовать." },
  vetra: { name: "Берег", mark: "б", category: "Небольшой дом для отдыха", theme: "vetra", type: "marketing", headline: "Место, где можно <em>выдохнуть.</em>", description: "Небольшой дом у воды для неспешных выходных: минимум расписания, максимум воздуха, прогулок и простых радостей.", image: "vetra", cta: "Выбрать даты", section: "Выходные в своём темпе", intro: "Дом продуман для тихого отдыха в любой сезон.", items: [["Утро у воды", "Кофе на террасе и длинный светлый завтрак.", "от 4 500 сом / ночь"], ["Маршрут рядом", "Тропа начинается у дома и ведёт вдоль берега.", "от 4 500 сом / ночь"], ["Вечер без планов", "Книги, настольные игры и мягкий свет.", "Завтрак включён"]], end: "Иногда лучший план — оставить день свободным." },
  oko: { name: "Оптика", mark: "о", category: "Оптика и подбор очков", theme: "oko", type: "shop", headline: "Смотри на мир <em>по-своему.</em>", description: "Оптика с внимательным подбором оправ: удобная форма, точные параметры и стиль, который остаётся твоим.", image: "oko", cta: "Найти свою оправу", section: "Оправы на каждый день", intro: "Форма, посадка и материал — всё можно сравнить без спешки.", items: [["Тонкий металл", "Лёгкая оправа с мягкой геометрией.", "от 3 200 сом"], ["Прозрачный ацетат", "Нейтральный цвет и выразительный контур.", "от 4 500 сом"], ["Классическая форма", "Универсальный силуэт для повседневных образов.", "от 3 900 сом"]], end: "Хорошая оправа не отвлекает от того, что важно." },
  brisa: { name: "Атмосфера", mark: "а", category: "Ароматы для дома", theme: "brisa", type: "shop", headline: "Память начинается с <em>аромата.</em>", description: "Коллекция домашних ароматов, вдохновлённых местами и короткими моментами, к которым хочется возвращаться.", image: "brisa", cta: "Выбрать аромат", section: "Ароматы как места", intro: "У каждой композиции есть образ, ноты и история создания.", items: [["После дождя", "Зелёные листья, влажный камень и воздух.", "1 100 сом"], ["Солнечная комната", "Цедра цитруса, тёплое дерево и чай.", "1 500 сом"], ["Сад в сумерках", "Травы, цветы и лёгкая дымная нота.", "1 800 сом"]], end: "Начни с того места, где тебе хорошо." },
  punkt: { name: "Обед", mark: "о!", category: "Городская еда с доставкой", theme: "punkt", type: "menu", headline: "Вкусный обед — <em>дело хорошее.</em>", description: "Небольшая городская кухня готовит сытные блюда из сезонных продуктов и привозит их без сложного выбора.", image: "punkt", cta: "Собрать обед", section: "Меню на сегодня", intro: "Выбери основное блюдо и добавь что-нибудь к нему.", items: [["Тёплая тарелка", "Запечённые овощи, крупа и соус дня.", "350 сом"], ["Суп недели", "Густой сезонный суп с домашним хлебом.", "290 сом"], ["Обеденный набор", "Основное блюдо, салат и напиток.", "690 сом"]], end: "Нажми на блюдо, чтобы собрать свой заказ." },
  runa: { name: "Книжная полка", mark: "к", category: "Независимое издательство", theme: "runa", type: "news", headline: "Истории, которые <em>остаются.</em>", description: "Небольшое издательство выпускает книги о людях, местах и идеях — с вниманием к тексту, бумаге и деталям.", image: "runa", cta: "Открыть каталог", section: "Новые издания", intro: "Каждая книга — отдельный разговор, который хочется продолжить.", items: [["Городские заметки", "Эссе о привычных улицах и людях вокруг.", "800 сом"], ["Сад в окне", "Небольшие истории о внимании к природе.", "950 сом"], ["Письма себе", "Личные тексты о взрослении и переменах.", "700 сом"]], end: "Найди книгу, которую захочется оставить рядом." },
  vdokh: { name: "Пауза", mark: "п", category: "Практики спокойного дня", theme: "vdokh", type: "marketing", headline: "Остановись. Почувствуй <em>момент.</em>", description: "Короткие дыхательные и внимательные практики, которые помогают сделать паузу посреди обычного дня.", image: "vdokh", cta: "Выбрать практику", section: "Паузы под разное настроение", intro: "Выбери длительность и начни с простого упражнения.", items: [["Перезагрузка", "Одна минута, чтобы переключить внимание.", "Бесплатно"], ["Перед сном", "Мягкая практика завершения дня.", "Бесплатно"], ["Библиотека", "Все практики и напоминания в приложении.", "190 сом / месяц"]], end: "Достаточно нескольких спокойных минут." },
};

for (const [slug, project] of Object.entries(extendedProjects)) {
  project.theme = slug;
  projectSites[slug] = {
    ...project,
    render() {
      const cards = this.items.map(([title, body, price, meta], i) => `<article class="concept-card${slug === "takt" ? " toy-product" : ""}"${slug === "takt" ? ` data-market-card data-age="${meta}"` : ""}><span>${slug === "takt" ? meta : `0${i + 1} / ${this.category}`}</span><h3>${title}</h3><p>${body}</p>${price ? `<div class="concept-product-bottom"><strong>${price}</strong><button class="concept-action" type="button" data-buy="${title}" data-price="${price}">В корзину +</button></div>` : ""}</article>`).join("");
      const experiences = {
        moya: `<div class="concept-tool"><h3>Семейный список на сегодня</h3><label><input type="checkbox"> Купить продукты</label><label><input type="checkbox"> Позвонить бабушке</label><label><input type="checkbox"> Забрать посылку</label><p class="concept-feedback" aria-live="polite">Отметь готовое — список обновится.</p></div>`,
        takt: `<div class="concept-tool toy-filters"><h3>Подобрать по возрасту</h3><label class="toy-search-label">Поиск<input type="search" data-toy-search placeholder="Например, конструктор" /></label><div class="concept-controls"><button type="button" data-toy-filter="Все" aria-pressed="true">Все</button><button type="button" data-toy-filter="3–5 лет">3–5 лет</button><button type="button" data-toy-filter="6–8 лет">6–8 лет</button><button type="button" data-toy-filter="9–12 лет">9–12 лет</button></div><p class="concept-feedback" aria-live="polite">6 находок · доставка по городу.</p></div>`,
        terra: `<div class="concept-tool"><h3>Режим ухода</h3><div class="concept-controls"><button type="button" data-routine="Утро">Утро</button><button type="button" data-routine="Вечер">Вечер</button></div><p class="concept-feedback" aria-live="polite">Выбери время — покажем простой порядок шагов.</p></div>`,
        aster: `<div class="concept-tool pc-booking"><div class="booking-heading"><div><span>ВЫБЕРИ СВОЙ РЯД</span><h3>Бронь за минуту</h3></div><span class="booking-live">Предварительная бронь</span></div><div class="booking-fields"><label>Дата игры<input type="date" data-book-date /></label><label>Начало<select data-book-time><option>16:00</option><option>17:00</option><option>18:00</option><option>19:00</option><option>20:00</option><option>21:00</option><option>22:00</option><option>23:00</option></select></label><label>Длительность<select data-book-hours><option value="1">1 час</option><option value="2">2 часа</option><option value="3">3 часа</option><option value="5">5 часов</option></select></label></div><div class="booking-seats"><button type="button" class="is-selected" data-seat="Solo" data-rate="200"><strong>01</strong><span>SOLO</span><small>RTX 4070 · 240 Гц</small></button><button type="button" data-seat="Duo" data-rate="380"><strong>02</strong><span>DUO</span><small>Два места рядом</small></button><button type="button" data-seat="Squad" data-rate="850"><strong>05</strong><span>SQUAD</span><small>Отдельная команда</small></button></div><div class="booking-total"><span data-book-summary>Solo · 1 час · 200 сом</span><strong data-book-price>200 сом</strong></div><button class="booking-submit" type="button" data-book-pc>Добавить запрос на бронь ↗</button><p class="concept-feedback" aria-live="polite">Выбери место и время — покажем стоимость.</p></div>`,
        smena: `<div class="concept-tool class-booking"><h3>Расписание ближайших занятий</h3><div class="class-slots"><label>Мастер-класс<select data-class-choice><option value="Керамика с нуля|1800">Керамика с нуля · сб, 12:00</option><option value="Основы фотографии|2400">Основы фотографии · вс, 15:00</option><option value="Первые строчки|1200">Первые строчки · ср, 18:30</option></select></label><label>Количество мест<select data-class-seats><option value="1">1 место</option><option value="2">2 места</option></select></label></div><button type="button" data-book-class>Забронировать место ↗</button><p class="concept-feedback" aria-live="polite">Места подтвердятся после связи с мастерской.</p></div>`,
        vetra: `<div class="concept-tool stay-booking"><h3>Проверить стоимость поездки</h3><div class="booking-fields"><label>Заезд<input type="date" data-stay-from /></label><label>Выезд<input type="date" data-stay-to /></label><label>Гости<select data-stay-guests><option value="1">1 гость</option><option value="2" selected>2 гостя</option><option value="3">3 гостя</option><option value="4">4 гостя</option></select></label></div><div class="booking-total"><span data-stay-summary>2 гостя · 1 ночь</span><strong data-stay-price>4 500 сом</strong></div><button type="button" data-book-stay>Добавить запрос ↗</button><p class="concept-feedback" aria-live="polite">Стоимость указана за ночь; наличие подтвердит хозяин.</p></div>`,
        oko: `<div class="concept-tool"><h3>Какой силуэт ближе?</h3><div class="concept-controls"><button type="button" data-frame="Тонкая оправа">Тонкая оправа</button><button type="button" data-frame="Мягкая форма">Мягкая форма</button><button type="button" data-frame="Выразительный контур">Выразительный контур</button></div><p class="concept-feedback" aria-live="polite">Выбор поможет сузить каталог.</p></div>`,
        brisa: `<div class="concept-tool"><h3>Выбери атмосферу</h3><div class="concept-controls"><button type="button" data-scent="После дождя">После дождя</button><button type="button" data-scent="Солнечная комната">Солнечная комната</button><button type="button" data-scent="Сад в сумерках">Сад в сумерках</button></div><p class="concept-feedback" aria-live="polite">У каждого аромата своя история.</p></div>`,
        punkt: `<div class="concept-tool"><h3>Твой заказ</h3><p class="concept-feedback" aria-live="polite">Пока ничего не добавлено.</p><button type="button" data-clear-order>Очистить</button></div>`,
        runa: `<div class="concept-tool"><h3>Несколько страниц перед покупкой</h3><details><summary>Открыть заметку из «Городских заметок»</summary><p>Утром улица принадлежит тем, кто открывает ставни, поливает растения и первым ставит чайник. Город начинается с этих маленьких повторений.</p></details></div>`,
        vdokh: `<div class="concept-tool concept-breath"><h3>Короткая дыхательная пауза</h3><div class="breath-orb" aria-hidden="true"></div><p class="concept-feedback" aria-live="polite">Готов к одной спокойной минуте?</p><button type="button" data-breathe>Начать упражнение</button></div>`,
      }[slug];
      const heroOverlay = slug === "aster" ? `<div class="pc-room-scene" aria-hidden="true"><div class="pc-rig pc-rig--one"><i></i><b></b></div><div class="pc-rig pc-rig--two"><i></i><b></b></div><div class="pc-rig pc-rig--three"><i></i><b></b></div><span class="pc-room-glow"></span></div><div class="pc-cover-ui"><span>ИГРОВОЕ ПРОСТРАНСТВО</span><strong>ARENA</strong><div class="pc-cover-stats"><b>240<small>ГЦ</small></b><b>RTX<small>READY</small></b><b>04<small>РЯД</small></b></div><i>ВЫБЕРИ СВОЙ РЯД ↓</i></div>` : slug === "takt" ? `<div class="toy-cover-stack"><b>ИГРА<br/>НАЧИНАЕТСЯ<br/><em>ЗДЕСЬ</em></b><span>6 находок для маленьких исследователей</span><div><i>🧩</i><i>🧱</i><i>🔎</i></div></div>` : "";
      const checkoutExtras = slug === "takt" || slug === "kanso" || slug === "northstar" ? `<label>Доставка<select name="delivery"><option>Курьер по городу</option><option>Самовывоз</option></select></label><label>Адрес доставки<input name="address" autocomplete="street-address" placeholder="Улица, дом, квартира" /></label>` : slug === "pollen" ? `<label>Доставка<select name="delivery"><option>Сегодня, по городу</option><option>Самовывоз из мастерской</option></select></label><label>Куда доставить?<input name="address" autocomplete="street-address" placeholder="Адрес и удобное время" /></label><label>Текст открытки<input name="card" placeholder="Пожелание для открытки" /></label>` : slug === "auro" ? `<label>Получение заказа<select name="delivery"><option>Самовывоз из кафе</option><option>Доставка по городу</option></select></label><label>Пожелание кухне<input name="note" placeholder="Аллергии или комментарий к заказу" /></label>` : slug === "aster" ? `<label>Ник в игре<input name="player" placeholder="Никнейм (по желанию)" /></label>` : "";
      return `<section class="concept-hero concept-hero--${slug}" id="top"><div class="concept-hero-copy"><p class="project-kicker">${this.category} · КОНЦЕПТ ${String(Object.keys(projectSites).indexOf(slug) + 1).padStart(2, "0")}</p><h1>${this.headline}</h1><p>${this.description}</p><a class="project-cta" href="#experience">${this.cta} <span>↓</span></a></div><div class="concept-cover"><img src="assets/${this.image}.jpg" alt="Визуальный образ проекта «${this.name}»"/>${heroOverlay}<span>${this.name} / ${this.category}</span></div><div class="concept-index">ИДЕЯ — ФОРМА — ОПЫТ</div></section><section class="project-section" id="experience"><div class="project-section-heading"><h2>${this.section}</h2><p>${this.intro}</p></div><div class="concept-grid">${cards}</div>${experiences}</section><section class="concept-checkout project-section" id="checkout"><div><p class="project-kicker">${this.name.toUpperCase()} · ЗАКАЗ</p><h2>Продолжим с твоим выбором?</h2><p class="checkout-intro">Добавь позицию и оставь контакты — соберём текст заявки для отправки. Ассортимент и цены здесь можно заменить на реальные.</p><div class="checkout-selection" aria-live="polite">Пока ничего не выбрано.</div></div><form class="checkout-form"><label>Как к тебе обращаться<input name="name" autocomplete="name" required placeholder="Имя" /></label><label>Телефон или почта<input name="contact" required placeholder="Контакт для ответа" /></label>${checkoutExtras}<button class="project-cta" type="submit">Подготовить заявку <span>↗</span></button><p class="checkout-result" aria-live="polite"></p><button class="checkout-copy" type="button" hidden>Скопировать текст заявки</button></form></section><section class="concept-note"><span>ИДЕЯ ПРОЕКТА</span><p>${this.end}</p><a class="project-cta" href="#checkout">${this.cta} ↗</a></section><section class="project-section concept-bottom" id="contact"><p class="project-kicker">${this.name.toUpperCase()} · ${this.category.toUpperCase()}</p><h2>${this.description}</h2><a href="projects.html">Вернуться ко всем проектам <span>↗</span></a></section>`;
    },
    init() {
      const feedback = document.querySelector(".concept-feedback");
      const cart = [];
      const selection = document.querySelector(".checkout-selection");
      const checkoutResult = document.querySelector(".checkout-result");
      const copyButton = document.querySelector(".checkout-copy");
      let orderText = "";
      const updateCart = () => {
        selection.innerHTML = cart.length ? cart.map((item) => `<div><span>${item.title}</span><strong>${item.price}</strong></div>`).join("") : "Пока ничего не выбрано.";
      };
      document.querySelectorAll("[data-buy]").forEach((button) => button.addEventListener("click", () => {
        cart.push({ title: button.dataset.buy, price: button.dataset.price });
        button.textContent = "Добавлено ✓";
        updateCart();
      }));
      if (slug === "takt") {
        const cards = [...document.querySelectorAll("[data-market-card]")];
        const search = document.querySelector("[data-toy-search]");
        let age = "Все";
        const filterMarket = () => {
          const query = search.value.trim().toLocaleLowerCase("ru");
          let shown = 0;
          cards.forEach((card) => {
            const visible = (age === "Все" || card.dataset.age === age) && card.textContent.toLocaleLowerCase("ru").includes(query);
            card.hidden = !visible;
            if (visible) shown++;
          });
          feedback.textContent = `${shown} ${shown === 1 ? "игрушка" : "игрушек"} в каталоге · доставка по городу.`;
        };
        search.addEventListener("input", filterMarket);
        document.querySelectorAll("[data-toy-filter]").forEach((button) => button.addEventListener("click", () => {
          age = button.dataset.toyFilter;
          document.querySelectorAll("[data-toy-filter]").forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
          filterMarket();
        }));
      }
      if (slug === "aster") {
        const date = document.querySelector("[data-book-date]");
        const localNow = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
        date.min = localNow.toISOString().slice(0, 10);
        date.value = date.min;
        const time = document.querySelector("[data-book-time]");
        const hours = document.querySelector("[data-book-hours]");
        const total = document.querySelector("[data-book-price]");
        const summary = document.querySelector("[data-book-summary]");
        let seat = document.querySelector("[data-seat].is-selected");
        const refreshBooking = () => {
          const amount = Number(seat.dataset.rate) * Number(hours.value);
          total.textContent = `${amount.toLocaleString("ru-RU")} сом`;
          summary.textContent = `${seat.dataset.seat} · ${date.value} · ${time.value} · ${hours.value} ч.`;
        };
        document.querySelectorAll("[data-seat]").forEach((button) => button.addEventListener("click", () => {
          document.querySelectorAll("[data-seat]").forEach((item) => item.classList.remove("is-selected"));
          button.classList.add("is-selected");
          seat = button;
          refreshBooking();
        }));
        [date, time, hours].forEach((field) => field.addEventListener("change", refreshBooking));
        refreshBooking();
        document.querySelector("[data-book-pc]").addEventListener("click", () => {
          if (!date.value) { feedback.textContent = "Выбери дату, чтобы продолжить."; date.focus(); return; }
          cart.push({ title: `${seat.dataset.seat} · ${date.value} · ${time.value} · ${hours.value} ч.`, price: total.textContent });
          updateCart();
          document.querySelector("#checkout").scrollIntoView({ behavior: "smooth" });
        });
      }
      if (slug === "smena") {
        document.querySelector("[data-book-class]").addEventListener("click", () => {
          const [course, price] = document.querySelector("[data-class-choice]").value.split("|");
          const seats = Number(document.querySelector("[data-class-seats]").value);
          cart.push({ title: `${course} · ${seats} ${seats === 1 ? "место" : "места"}`, price: `${(Number(price) * seats).toLocaleString("ru-RU")} сом` });
          updateCart();
          feedback.textContent = "Запрос добавлен. Оставь контакты — мастерская подтвердит место.";
        });
      }
      if (slug === "vetra") {
        const from = document.querySelector("[data-stay-from]");
        const to = document.querySelector("[data-stay-to]");
        const guests = document.querySelector("[data-stay-guests]");
        const localNow = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
        from.min = localNow.toISOString().slice(0, 10);
        from.value = from.min;
        const nextDay = new Date(localNow);
        nextDay.setDate(nextDay.getDate() + 1);
        to.min = nextDay.toISOString().slice(0, 10);
        to.value = to.min;
        const refreshStay = () => {
          const minimumCheckout = new Date(`${from.value}T12:00:00`);
          minimumCheckout.setDate(minimumCheckout.getDate() + 1);
          to.min = minimumCheckout.toISOString().slice(0, 10);
          if (!to.value || to.value < to.min) to.value = to.min;
          const nights = Math.max(0, Math.ceil((new Date(`${to.value}T12:00:00`) - new Date(`${from.value}T12:00:00`)) / 86400000));
          const amount = nights * (4500 + Math.max(0, Number(guests.value) - 2) * 600);
          document.querySelector("[data-stay-summary]").textContent = `${guests.value} ${guests.value === "1" ? "гость" : "гостя"} · ${nights} ${nights === 1 ? "ночь" : "ночей"}`;
          document.querySelector("[data-stay-price]").textContent = `${amount.toLocaleString("ru-RU")} сом`;
          document.querySelector("[data-book-stay]").disabled = nights < 1;
        };
        [from, to, guests].forEach((field) => field.addEventListener("change", refreshStay));
        refreshStay();
        document.querySelector("[data-book-stay]").addEventListener("click", () => {
          const nights = Math.max(1, Math.ceil((new Date(`${to.value}T12:00:00`) - new Date(`${from.value}T12:00:00`)) / 86400000));
          cart.push({ title: `Дом у воды · ${from.value} — ${to.value} · ${guests.value} гостя`, price: document.querySelector("[data-stay-price]").textContent });
          updateCart();
          feedback.textContent = `${nights} ночи добавлено в запрос. Оставь контакты, чтобы уточнить свободные даты.`;
          document.querySelector("#checkout").scrollIntoView({ behavior: "smooth" });
        });
      }
      const select = (attribute, message) => document.querySelectorAll(`[data-${attribute}]`).forEach((button) => button.addEventListener("click", () => {
        document.querySelectorAll(`[data-${attribute}]`).forEach((choice) => choice.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        feedback.textContent = message(button);
      }));
      select("mood", (button) => `Подборка «${button.dataset.mood}» готова к прослушиванию.`);
      select("routine", (button) => button.dataset.routine === "Утро" ? "Утро: очищение, увлажнение, защита." : "Вечер: очищение и мягкое увлажнение.");
      select("course", (button) => `Отличный выбор: курс «${button.dataset.course}» добавлен в список интересов.`);
      select("plan", (button) => `Маршрут «${button.dataset.plan}»: прогулка, свободное время и возвращение без спешки.`);
      select("frame", (button) => `В каталоге отмечен вариант: ${button.dataset.frame.toLowerCase()}.`);
      select("scent", (button) => `Тебе подходит настроение «${button.dataset.scent}».`);
      document.querySelectorAll(".concept-tool input[type=checkbox]").forEach((input) => input.addEventListener("change", () => {
        const done = document.querySelectorAll(".concept-tool input[type=checkbox]:checked").length;
        feedback.textContent = `${done} из 3 дел отмечено.`;
      }));
      const calculate = document.querySelector("[data-calculate-goal]");
      if (calculate) calculate.addEventListener("click", () => {
        const goal = Math.max(0, +document.querySelector("#goal-amount").value || 0);
        const weekly = Math.max(1, +document.querySelector("#weekly-amount").value || 1);
        feedback.textContent = `При таком темпе цель займёт около ${Math.ceil(goal / weekly)} недель.`;
      });
      document.querySelector("[data-clear-order]")?.addEventListener("click", () => { cart.length = 0; updateCart(); document.querySelectorAll("[data-buy]").forEach((button) => button.textContent = "Выбрать ↗"); });
      document.querySelector(".checkout-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const items = cart.length ? cart.map((item) => `${item.title} — ${item.price}`).join("\n") : "Пока без выбранных позиций";
        const extraDetails = [...form.entries()].filter(([key]) => !["name", "contact"].includes(key)).map(([key, value]) => `${key}: ${value}`).join("\n");
        orderText = `Заявка: ${this.name}\nИмя: ${form.get("name")}\nКонтакт: ${form.get("contact")}\n${extraDetails ? `${extraDetails}\n` : ""}Выбор:\n${items}`;
        checkoutResult.textContent = "Текст заявки готов. Скопируй его и отправь владельцу сайта.";
        copyButton.hidden = false;
      });
      copyButton.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(orderText); checkoutResult.textContent = "Заявка скопирована."; }
        catch { checkoutResult.textContent = orderText; }
      });
      document.querySelector("[data-breathe]")?.addEventListener("click", (event) => {
        const button = event.currentTarget;
        button.disabled = true;
        const phases = ["Вдохни спокойно", "Выдыхай мягко"];
        let step = 0;
        const tick = () => {
          feedback.textContent = phases[step % phases.length];
          step++;
          if (step < 8) window.setTimeout(tick, 4000);
          else { feedback.textContent = "Пауза завершена. Возвращайся в удобном темпе."; button.disabled = false; }
        };
        tick();
      });
    },
  };
}

const activeSlug = new URLSearchParams(window.location.search).get("site");
const activeProject = projectSites[activeSlug];
if (activeProject) {
  document.body.dataset.projectSite = activeSlug;
  document.body.dataset.projectTheme = activeProject.theme;
  document.title = `${activeProject.name} — ${activeProject.category} · Бегматов Руслан`;
  document.querySelector("#site-mark").textContent = activeProject.mark;
  document.querySelector("#site-name").innerHTML = `${activeProject.name}<br /><span class="brand-role">${activeProject.category}</span>`;
  const middleLink = document.querySelector("#site-nav-middle");
  const sectionLinks = { noma: ["Карта мест", "#map"], forma: ["Подбор занятия", "#quiz"], sreda: ["Прогулки", "#walks"], luno: ["Ритуалы", "#rituals"], kanso: ["Коллекция", "#collection"], pollen: ["Значение цветов", "#meanings"], northstar: ["Коллекция", "#collection"], auro: ["Меню", "#menu"], kontur: ["Процесс", "#process"] };
  const [sectionLabel, sectionTarget] = sectionLinks[activeSlug] || [activeProject.type === "news" ? "Истории" : activeProject.type === "shop" ? "Каталог" : "Возможности", "#experience"];
  middleLink.textContent = sectionLabel;
  middleLink.href = sectionTarget;
  document.querySelector("#project-root").dataset.kind = activeProject.type;
  document.querySelector("#project-root").innerHTML = activeProject.render();
  if (!extendedProjects[activeSlug]) {
    document.querySelector("#project-root").insertAdjacentHTML("beforeend", `<section class="project-section" id="sales"><div class="legacy-sales"><div><p class="project-kicker">${activeProject.category.toUpperCase()} · СВЯЗЬ</p><h2>Обсудим заказ?</h2><p>Оставь контакты и напиши, что тебе нужно. Страница подготовит текст обращения, который можно отправить владельцу сайта.</p><a class="project-cta" href="#sales">Оставить заявку ↓</a></div><form class="legacy-sales-form"><label>Имя<input name="name" autocomplete="name" required placeholder="Как к тебе обращаться" /></label><label>Телефон или почта<input name="contact" required placeholder="Контакт для ответа" /></label><label>Что обсудим?<textarea name="details" placeholder="Услуга, товар или дата"></textarea></label><button class="project-cta" type="submit">Подготовить обращение ↗</button><p class="legacy-sales-result" aria-live="polite"></p><button class="checkout-copy" type="button" hidden>Скопировать текст</button></form></div></section>`);
    const legacyForm = document.querySelector(".legacy-sales-form");
    const result = document.querySelector(".legacy-sales-result");
    const copy = document.querySelector(".legacy-sales-form .checkout-copy");
    let message = "";
    document.querySelectorAll('#project-root a[href^="mailto:"]').forEach((link) => {
      link.href = "#sales";
      link.addEventListener("click", () => { document.querySelector(".legacy-sales-form textarea").value = link.textContent.trim(); });
    });
    legacyForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = new FormData(legacyForm);
      message = `Обращение: ${activeProject.name}\nИмя: ${fields.get("name")}\nКонтакт: ${fields.get("contact")}\nЗапрос: ${fields.get("details") || "Нужна консультация"}`;
      result.textContent = "Текст обращения готов. Скопируй его и отправь владельцу сайта.";
      copy.hidden = false;
    });
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(message); result.textContent = "Текст обращения скопирован."; }
      catch { result.textContent = message; }
    });
  }
  activeProject.init();
} else {
  document.querySelector("#project-root").innerHTML = `<section class="project-missing"><p class="project-kicker">ПОРТФОЛИО · 20 КОНЦЕПТОВ</p><h1>Такого проекта <em>нет.</em></h1><p>Вернись в каталог и выбери один из двадцати проектов.</p><a class="project-cta" href="projects.html">Ко всем проектам ↗</a></section>`;
}

