const KEY = "xstudio_v1";

const SEED_POSTS = [
  "Most creators don't have a content problem. They have a publishing problem. One idea, 30 formats, same day.",
  "I stopped editing videos one by one. Now I write one script and the pipeline ships 30 cuts. Editing became reviewing.",
  "The bottleneck in AI video isn't the model. It's the prompt that describes the shot, not the vibe.",
  "Everyone asks \"which AI video tool\". Wrong question. The tool changes monthly. The pipeline doesn't.",
  "A 60-second video is 30 vertical clips if you structure the script right. Almost nobody structures the script right.",
  "Hot take: 90% of AI content fails because people generate visuals first and story last. Reverse it.",
  "I keep one doc per project: hook bank, 20 b-roll prompts, 5 CTA variants. Production drops from days to hours.",
  "Your best performing clip isn't the best clip. It's the one where the first 1.2 seconds made a promise.",
  "Making 1 great video takes 4 hours. Making 30 decent ones takes 4 hours too — if the system exists.",
  "The pipeline: idea → script → shot list → 30 renders → pick 12 → captions. Most people skip steps 2 and 3 and complain about quality.",
  "AI didn't kill editors. It killed the excuse that editing is too expensive to test 20 hooks.",
  "Stop asking AI to \"make a viral video\". Ask it for 10 hooks and pick one. The picking is the skill.",
  "Consistency isn't posting daily. It's posting the same kind of thing daily so the algorithm knows who to show it to.",
  "If your video needs the caption to make sense, the video is broken.",
  "Same script, three different first frames. The difference in retention was bigger than anything I did in post.",
  "Most faceless channels die around video 40. Not because of the algorithm — because the creator got bored of their own format.",
  "The one number I check weekly: how many clips from one idea got past 3 seconds of watch time. Everything else is vanity.",
  "You don't need 30 videos. You need one video that works, then 30 variations of its hook.",
  "Prompt tip that changed my output: describe camera, light and motion. Not \"cinematic\". \"Cinematic\" is a mood, and models can't render moods.",
  "Nobody buys \"AI video\". They buy \"30 posts a month without hiring an editor\".",
  "Your competitors aren't other creators. They're the silence on your feed.",
  "Cheapest content strategy that exists: one recording, 12 cuts, four weeks of posts.",
  "Stop optimizing the model. Optimize the brief. A good brief makes a mediocre model look expensive.",
  "Watch time is decided before the render. In the script. Nothing in post fixes a boring premise.",
  "I've made the same mistake a hundred times: making the visuals before knowing the point of the video.",
  "Real talk: three posts a day isn't a content strategy, it's a distribution strategy. The strategy is the one idea you repeat 30 ways.",
  "Faceless channels work when the format is repeatable. If you can't describe your format in one sentence, you don't have one.",
  "My least popular posts taught me more than the hits. Hits confirm. Flops reveal who is actually watching.",
  "A creator with 5k followers and no product doesn't have a business yet. They have an audience. That's step one.",
  "The best content system is boring: same brief, same structure, different idea. Excitement is what kills consistency."
];

const PINNED = "Most creators don't have a content problem.\nThey have a publishing problem.\n\nOne idea deserves 30 vertical videos, not one.\n\nI build AI pipelines that do exactly that.\nFollow along — I'll show the whole system.";

const THREAD = "I make 30 vertical videos from one idea.\nHere's the exact 6-step pipeline.\n\n1/6 Start with the idea in one sentence. If it doesn't fit, it's a topic, not an idea.\n\n2/6 Write the script for reading, not watching. 8 short paragraphs, each survives as a standalone clip.\n\n3/6 Turn each paragraph into a shot list: camera, light, motion, subject. This is 80% of quality.\n\n4/6 Generate more than you need. 30 renders, keep 12.\n\n5/6 Review in one pass, not twenty. Kill anything you wouldn't stop scrolling for.\n\n6/6 Caption last, hooks first. Write 10 hooks, pick the specific one. Ship.\n\nThe system is boring on purpose — boring is what survives week 12.";

const SEED_ACCOUNTS = [
  ["nickfloats", "AI-видео", "Nick St. Pierre — AI-визуал, высокая вовлечённость"],
  ["javilopen", "AI-видео", "Javi Lopez — AI image/video эксперименты"],
  ["CharaspowerAI", "AI-видео", "Pierrick Chevallier — AI-видео в продакшене"],
  ["minchoi", "AI-видео", "Min Choi — демо и что реально работает"],
  ["heyBarsee", "AI-видео", "Barsee — ежедневные AI-находки"],
  ["rowancheung", "AI-новости", "The Rundown — ежедневные новости"],
  ["mattshumer_", "AI-новости", "практические тесты моделей"],
  ["kimmonismus", "AI-новости", "быстрые обзоры релизов"],
  ["LinusEkenstam", "AI-новости", "разборы и хот-тейки"],
  ["Scobleizer", "AI-новости", "поток новостей, много комментариев"],
  ["levelsio", "Билдеры", "инди-фаундер, публикует цифры"],
  ["gregisenberg", "Билдеры", "идеи стартапов, аудитория «хочу запустить»"],
  ["mreflow", "Билдеры", "AI-инструменты, практическая аудитория"],
  ["mckaywrigley", "Билдеры", "сборка AI-приложений"],
  ["DataChaz", "Билдеры", "автоматизация и агенты"],
  ["svpino", "Билдеры", "инженерные разборы"],
  ["alliekmiller", "Бизнес", "AI для бизнеса, платёжеспособная аудитория"],
  ["emollick", "Бизнес", "как AI меняет работу"],
  ["simonw", "Бизнес", "аккуратные тесты инструментов"],
  ["swyx", "Бизнес", "AI-инженерия, агенты"]
];

const SEED_TEMPLATES = [
  ["Новая модель видео", "The model is the easy part. What kills output is the shot list — camera, light, motion. Same model, better brief, 3x the usable clips."],
  ["AI заменит монтажёров", "It replaced the excuse, not the job. Testing 20 hooks used to cost a week. Now it costs an afternoon. The skill moved to picking."],
  ["Красивое демо", "Beautiful frame. Question I always ask: does it survive being clip 7 of 30? Single clips are demos, batches are products."],
  ["Про рост аккаунта", "Volume without structure just fills the feed. One idea, 30 cuts beats 30 different ideas — the algorithm learns who to show it to."],
  ["Про инструменты", "Half these tools solve generation. Almost none solve the brief. That's where the hours actually go."],
  ["Про фейслес-каналы", "They die around video 40. Not the algorithm — the creator got bored of their own format. Repeatable beats creative."],
  ["Про промпты", "Add motion language: dolly in, handheld, static wide. \"Cinematic\" is a mood, and models can't render a mood."],
  ["Про вирусность", "The first 1.2 seconds make a promise. Everything after that is just keeping it. Most clips fail before the render."],
  ["Про продукт", "The bottleneck for most creators isn't the product, it's publishing 30 assets around it. One idea, thirty formats, one afternoon."],
  ["Несогласие", "I'd argue the opposite, and here's the test: take one script, render it with two different briefs. If the output differs more than your editing does, the tool was never the variable."]
];

const SEED_CHECKLIST = [
  ["Аккаунт — день 1", "Отдельная Gmail под проект", "не та, где десять других аккаунтов"],
  ["Аккаунт — день 1", "Привязать телефон", "без него не разблокируешь"],
  ["Аккаунт — день 1", "Загрузить аватар", "лицо 60% кадра, однотонный фон"],
  ["Аккаунт — день 1", "Загрузить баннер 1500×500", "banner.png из папки проекта"],
  ["Аккаунт — день 1", "Заполнить био", "вариант A из x-launch-kit"],
  ["Аккаунт — день 1", "Локация: Remote", "нейтрально, не сужает аудиторию"],
  ["Аккаунт — день 1", "Включить 2FA", "две минуты, спасает аккаунт"],
  ["Аккаунт — день 1", "Ник финальный", "@SameFramer"],
  ["Прогрев — дни 1–3", "Подписаться на 60–100", "список в «Ответы»"],
  ["Прогрев — дни 1–3", "Ни одной ссылки", "первая неделя — ноль ссылок"],
  ["Прогрев — дни 1–3", "Ни одного DM первым", "первые 3 дня только чтение"],
  ["Прогрев — дни 1–3", "3–5 ответов со 2-го дня", "коротких, по делу"],
  ["Прогрев — дни 1–3", "Не менять VPN-страну", "прыжки = красный флаг"],
  ["Старт — дни 3–7", "Опубликовать закреп", "текст в x-launch-kit"],
  ["Старт — дни 3–7", "1 пост с 3-го дня", "2 с пятого, 3 со второй недели"],
  ["Старт — дни 3–7", "Разложить 30 постов", "«Посты» → в календарь"],
  ["Старт — дни 3–7", "Тред на 5-й день", "«6 шагов пайплайна»"],
  ["Старт — дни 3–7", "25 ответов с 6-го дня", "это 80% роста"],
  ["Деньги — от 500", "Оффер в био", "«30 vertical videos from one idea»"],
  ["Деньги — от 500", "DM-скрипт под рукой", "раздел 10 в x-launch-kit"],
  ["Деньги — от 500", "1 продающий пост в неделю", "не чаще"],
  ["Деньги — от 500", "Проверить USDT → P2P", "до первой сделки"]
];

// ---------- state ----------
let state = load();

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function today() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function seed() {
  return {
    posts: [
      ...SEED_POSTS.map((t) => ({ id: uid(), text: t, kind: "post", status: "draft", publishedAt: null })),
      { id: uid(), text: PINNED, kind: "pinned", status: "draft", publishedAt: null },
      { id: uid(), text: THREAD, kind: "thread", status: "draft", publishedAt: null }
    ],
    accounts: SEED_ACCOUNTS.map(([h, c, n]) => ({ id: uid(), handle: h, cat: c, note: n })),
    templates: SEED_TEMPLATES.map(([t, b]) => ({ id: uid(), title: t, body: b })),
    checklist: SEED_CHECKLIST.map(([g, t, h], i) => ({ id: uid(), grp: g, text: t, hint: h, done: false, sort: i })),
    metrics: {},
    payments: [],
    replies: {},
    sync: { url: "", key: "", on: false, at: "", state: "off" },
    settings: { handle: "SameFramer", postsTarget: 3, repliesTarget: 25, tab: "today" }
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const d = JSON.parse(raw);
    if (!d.posts || !d.settings) return seed();
    d.metrics = d.metrics || {};
    d.payments = d.payments || [];
    d.replies = d.replies || {};
    d.sync = d.sync || { url: "", key: "", on: false, at: "", state: "off" };
    return d;
  } catch (e) {
    return seed();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    schedulePush();
  } catch (e) {
    toast("Память переполнена");
  }
}

// ---------- helpers ----------
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 1600);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Скопировано");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Скопировано"); } catch (err) { toast("Не вышло"); }
    ta.remove();
  }
}

function publishedToday() {
  const d = today();
  return state.posts.filter((p) => p.publishedAt === d).length;
}

function repliedToday() {
  return Object.values(state.replies[today()] || {}).filter(Boolean).length;
}

function streak() {
  let n = 0;
  let d = new Date();
  for (let i = 0; i < 400; i++) {
    const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const pub = state.posts.filter((p) => p.publishedAt === key).length;
    const rep = (state.metrics[key] && state.metrics[key].rep) || 0;
    const ok = pub >= 1 && rep >= 5;
    if (!ok) {
      if (i === 0) { d.setDate(d.getDate() - 1); continue; }
      break;
    }
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function money(currency) {
  const m = today().slice(0, 7);
  return state.payments
    .filter((p) => p.status === "paid" && p.currency === currency && p.day.startsWith(m))
    .reduce((s, p) => s + Number(p.amount || 0), 0);
}

// ---------- sync ----------
const SYNC_ROW = "xstudio";
let pushTimer = null;
let syncing = false;

function syncReady() {
  const s = state.sync || {};
  return !!(s.on && s.url && s.key);
}

function baseUrl() {
  return (state.sync.url || "").trim().replace(/\/+$/, "");
}

function syncHeaders() {
  const key = (state.sync.key || "").trim();
  const h = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) h.Authorization = "Bearer " + key;
  return h;
}

function payloadOf() {
  const copy = JSON.parse(JSON.stringify(state));
  delete copy.sync;
  return copy;
}

async function pushNow(silent) {
  if (!syncReady() || syncing) return;
  syncing = true;
  try {
    const res = await fetch(baseUrl() + "/rest/v1/xstate?on_conflict=id", {
      method: "POST",
      headers: Object.assign(syncHeaders(), { Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify([{ id: SYNC_ROW, payload: payloadOf(), updated_at: new Date().toISOString() }])
    });
    if (!res.ok) throw new Error(res.status + " " + (await res.text()).slice(0, 120));
    state.sync.at = new Date().toISOString();
    state.sync.state = "ok";
    localStorage.setItem(KEY, JSON.stringify(state));
    if (!silent) toast("Отправлено на сервер");
  } catch (e) {
    state.sync.state = "err: " + String(e.message || e).slice(0, 60);
    if (!silent) toast("Ошибка синхронизации");
  }
  syncing = false;
  if (!silent) render();
}

async function pullNow(silent) {
  if (!syncReady()) return;
  try {
    const res = await fetch(
      baseUrl() + "/rest/v1/xstate?id=eq." + SYNC_ROW + "&select=payload,updated_at",
      { headers: syncHeaders() }
    );
    if (!res.ok) throw new Error(res.status + " " + (await res.text()).slice(0, 120));
    const rows = await res.json();
    if (!rows.length) {
      if (!silent) toast("На сервере пока пусто");
      return;
    }
    const row = rows[0];
    const serverAt = row.updated_at || "";
    if (state.sync.at && serverAt && serverAt <= state.sync.at && silent) return;

    const keepSync = state.sync;
    const keepTab = state.settings.tab;
    state = row.payload;
    state.sync = Object.assign({}, keepSync, { at: serverAt, state: "ok" });
    state.settings = state.settings || {};
    state.settings.tab = keepTab;
    localStorage.setItem(KEY, JSON.stringify(state));
    render();
    if (!silent) toast("Загружено с сервера");
  } catch (e) {
    state.sync.state = "err: " + String(e.message || e).slice(0, 60);
    if (!silent) toast("Ошибка загрузки");
  }
}

function schedulePush() {
  if (!syncReady()) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushNow(true), 2500);
}

function initSync() {
  if (!syncReady()) return;
  pullNow(true);
  setInterval(() => {
    if (document.visibilityState === "visible") pullNow(true);
  }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") pullNow(true);
  });
}
