// ---------- screens ----------
function viewToday() {
  const tp = state.settings.postsTarget;
  const tr = state.settings.repliesTarget;
  const mp = publishedToday();
  const mr = repliedToday();
  const queue = state.posts.filter((p) => p.status !== "published").slice(0, 3);
  const doneMap = state.replies[today()] || {};
  const accs = state.accounts.filter((a) => !doneMap[a.id]).slice(0, 3);
  const cl = state.checklist;
  const clDone = cl.filter((c) => c.done).length;
  const next = cl.find((c) => !c.done);

  return `
    <div class="tiles">
      <div class="tile ${mp >= tp ? "ok" : ""}">
        <div class="label">Посты</div>
        <div class="value">${mp}/${tp}</div>
        <div class="sub">сегодня</div>
      </div>
      <div class="tile violet ${mr >= tr ? "ok" : ""}">
        <div class="label">Ответы</div>
        <div class="value">${mr}/${tr}</div>
        <div class="sub">сегодня</div>
      </div>
      <div class="tile warn">
        <div class="label">Стрик</div>
        <div class="value">${streak()}</div>
        <div class="sub">дней подряд</div>
      </div>
      <div class="tile ok">
        <div class="label">Оплачено</div>
        <div class="value">$${money("USD").toFixed(0)}</div>
        <div class="sub">за месяц</div>
      </div>
    </div>

    <div class="card accent">
      <h2>Очередь постов <small>${state.posts.filter((p) => p.status !== "published").length} осталось</small></h2>
      ${queue.length ? queue.map(postCard).join("") : '<div class="empty">Очередь пуста — добавь посты в разделе «Посты».</div>'}
    </div>

    <div class="card violet">
      <h2>Ответить сегодня <small>${mr}/${tr}</small></h2>
      <div class="bar violet"><i style="width:${Math.min(100, (mr / tr) * 100)}%"></i></div>
      ${accs.length ? accs.map((a) => accRow(a, false)).join("") : '<div class="empty">На сегодня всё отмечено.</div>'}
    </div>

    <div class="card">
      <h2>Чек-лист <small>${clDone}/${cl.length}</small></h2>
      <div class="bar"><i style="width:${(clDone / cl.length) * 100}%"></i></div>
      ${next ? `<div class="hint">следующий шаг: ${esc(next.text)}</div>
        <button class="accent block" style="margin-top:10px" data-go="more">Открыть чек-лист</button>`
      : '<div class="hint ok-text">всё закрыто — дальше только контент</div>'}
    </div>`;
}

function postCard(p) {
  const kind = p.kind === "thread" ? "тред" : p.kind === "pinned" ? "закреп" : "пост";
  const isPub = p.status === "published";
  return `<div class="post">
    <div class="text">${esc(p.text.length > 320 ? p.text.slice(0, 320) + "…" : p.text)}</div>
    <div class="meta">
      <span class="tag">${kind}</span>
      ${isPub ? '<span class="tag done">опубликован</span>' : ""}
      <span class="grow"></span>
      <button class="small" data-act="copy" data-id="${p.id}">Копировать</button>
      ${isPub ? "" : `<button class="small accent" data-act="publish" data-id="${p.id}">Опубликовано</button>`}
    </div>
  </div>`;
}

function accRow(a, checked) {
  const on = checked ? "on" : "";
  const cls = checked ? "acc done" : "acc";
  return `<div class="${cls}" data-act="reply" data-id="${a.id}">
    <div class="check ${on}"></div>
    <div class="grow">
      <div class="who">@${esc(a.handle)}</div>
      <div class="note">${esc(a.cat)}${a.note ? " · " + esc(a.note) : ""}</div>
    </div>
    <button class="small" data-act="open" data-handle="${esc(a.handle)}">X</button>
  </div>`;
}

function viewPosts() {
  const items = state.posts.slice();
  return `
    <div class="card">
      <h2>Посты <small>${items.length}</small></h2>
      <button class="block accent" data-act="import-open">Импорт пачкой</button>
      <div id="importBox" style="display:none;margin-top:10px">
        <div class="hint">Пустая строка разделяет посты.</div>
        <textarea id="importText" rows="7" style="margin-top:8px"></textarea>
        <button class="primary block" style="margin-top:8px" data-act="import-do">Добавить</button>
      </div>
    </div>
    ${items.map((p) => `<div class="post">
      <div class="text">${esc(p.text)}</div>
      <div class="meta">
        <span class="tag">${p.kind === "thread" ? "тред" : p.kind === "pinned" ? "закреп" : "пост"}</span>
        <span class="tag ${p.status === "published" ? "done" : "queued"}">${p.status === "published" ? "опубликован" : "черновик"}</span>
        <span class="grow"></span>
        <button class="small" data-act="copy" data-id="${p.id}">Копировать</button>
        ${p.status === "published" ? "" : `<button class="small accent" data-act="publish" data-id="${p.id}">Готово</button>`}
        <button class="small danger" data-act="del-post" data-id="${p.id}">×</button>
      </div>
    </div>`).join("")}`;
}

function viewReplies() {
  const map = state.replies[today()] || {};
  const done = Object.values(map).filter(Boolean).length;
  const target = state.settings.repliesTarget;
  let out = `<div class="card violet">
    <h2>Цели на сегодня <small>${done} / ${target}</small></h2>
    <div class="bar violet"><i style="width:${Math.min(100, (done / target) * 100)}%"></i></div>
    <div class="hint">Тап по строке отмечает ответ. Ответы — 80% роста.</div>
  </div>`;

  let cur = "";
  state.accounts.forEach((a) => {
    if (a.cat !== cur) {
      cur = a.cat;
      out += `<div class="card"><h2>${esc(cur)}</h2>`;
      state.accounts.filter((x) => x.cat === cur).forEach((x) => {
        out += accRow(x, !!map[x.id]);
      });
      out += "</div>";
    }
  });

  out += `<div class="card"><h2>Заготовки ответов</h2>`;
  state.templates.forEach((t) => {
    out += `<div class="post">
      <div class="note" style="color:var(--accent);font-weight:700;font-size:12px">${esc(t.title)}</div>
      <div class="text" style="font-size:13px;margin-top:6px">${esc(t.body)}</div>
      <div class="meta"><span class="grow"></span>
        <button class="small" data-act="copy-text" data-text="${esc(t.body)}">Копировать</button>
      </div>
    </div>`;
  });
  out += "</div>";
  return out;
}

function viewStats() {
  const key = today();
  const m = state.metrics[key] || {};
  const days = Object.keys(state.metrics).sort().slice(-14);
  return `
    <div class="card accent">
      <h2>Цифры за сегодня</h2>
      <div class="grid2">
        <div><label class="f">Показы</label><input id="m-imp" type="number" inputmode="numeric" value="${m.imp || 0}"></div>
        <div><label class="f">Визиты</label><input id="m-vis" type="number" inputmode="numeric" value="${m.vis || 0}"></div>
        <div><label class="f">Подписки</label><input id="m-fol" type="number" inputmode="numeric" value="${m.fol || 0}"></div>
        <div><label class="f">Ответы</label><input id="m-rep" type="number" inputmode="numeric" value="${m.rep || 0}"></div>
      </div>
      <button class="primary block" style="margin-top:12px" data-act="save-metrics">Сохранить</button>
    </div>
    <div class="card">
      <h2>Показы <small>14 дней</small></h2>
      <canvas class="spark" id="spark"></canvas>
    </div>
    <div class="card">
      <h2>Последние дни</h2>
      ${days.length ? days.slice().reverse().map((d) => {
        const v = state.metrics[d];
        return `<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--border)">
          <span class="hint">${d.slice(8, 10)}.${d.slice(5, 7)}</span>
          <span class="hint">${v.imp}</span>
          <span class="ok-text" style="font-weight:700">+${v.fol}</span>
        </div>`;
      }).join("") : '<div class="empty">пока пусто</div>'}
    </div>`;
}

function viewMore() {
  const cl = state.checklist;
  const done = cl.filter((c) => c.done).length;
  const groups = [];
  cl.forEach((c) => {
    if (!groups.length || groups[groups.length - 1].name !== c.grp) groups.push({ name: c.grp, items: [] });
    groups[groups.length - 1].items.push(c);
  });

  let out = `<div class="card accent">
    <h2>Чек-лист <small>${done}/${cl.length}</small></h2>
    <div class="bar"><i style="width:${(done / cl.length) * 100}%"></i></div>
  </div>`;

  groups.forEach((g) => {
    const gd = g.items.filter((i) => i.done).length;
    out += `<div class="card"><h2>${esc(g.name)} <small>${gd}/${g.items.length}</small></h2>`;
    g.items.forEach((i) => {
      out += `<div class="${i.done ? "acc done" : "acc"}" data-act="check" data-id="${i.id}">
        <div class="check ${i.done ? "on" : ""}"></div>
        <div class="grow"><div class="who">${esc(i.text)}</div>
        ${i.hint ? `<div class="note">${esc(i.hint)}</div>` : ""}</div>
      </div>`;
    });
    out += "</div>";
  });

  out += `<div class="card">
    <h2>Деньги</h2>
    <div class="row between" style="margin-bottom:8px">
      <span class="hint">USD</span><span class="money ok-text">$${money("USD").toFixed(0)}</span>
    </div>
    <div class="row between" style="margin-bottom:8px">
      <span class="hint">RUB</span><span class="money">${money("RUB").toFixed(0)} ₽</span>
    </div>
    <div class="row between" style="margin-bottom:10px">
      <span class="hint">USDT</span><span class="money">${money("USDT").toFixed(0)}</span>
    </div>
    <div class="grid2">
      <div><label class="f">Сумма</label><input id="p-amount" type="number" inputmode="decimal" placeholder="149"></div>
      <div><label class="f">Валюта</label>
        <select id="p-cur"><option>USD</option><option>USDT</option><option>RUB</option></select>
      </div>
    </div>
    <label class="f">Клиент</label><input id="p-client" placeholder="@handle">
    <label class="f">Услуга</label>
    <select id="p-service"><option>Шаблоны $39</option><option>Setup $149</option><option>Система $490</option><option>Другое</option></select>
    <button class="primary block" style="margin-top:12px" data-act="add-payment">Добавить оплату</button>
    ${state.payments.slice().reverse().slice(0, 8).map((p) => `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--border)">
      <span class="hint">${esc(p.client || "—")} · ${esc(p.service)}</span>
      <span class="${p.status === "paid" ? "ok-text" : "warn-text"}" style="font-weight:700">${p.amount} ${p.currency}</span>
    </div>`).join("")}
  </div>`;

  out += `<div class="card">
    <h2>Настройки</h2>
    <label class="f">Handle</label>
    <input id="s-handle" value="${esc(state.settings.handle)}">
    <div class="grid2">
      <div><label class="f">Постов в день</label><input id="s-pt" type="number" value="${state.settings.postsTarget}"></div>
      <div><label class="f">Ответов в день</label><input id="s-rt" type="number" value="${state.settings.repliesTarget}"></div>
    </div>
    <button class="primary block" style="margin-top:12px" data-act="save-settings">Сохранить</button>

    <div style="border-top:1px solid var(--border);margin:16px 0 0;padding-top:12px">
      <div class="hint" style="color:var(--text);font-weight:700;font-size:12px;margin-bottom:6px">Синхронизация с компьютером</div>
      <label class="f">Supabase URL</label>
      <input id="sy-url" placeholder="https://xxxx.supabase.co" value="${esc(state.sync.url || "")}">
      <label class="f">Anon / publishable key</label>
      <input id="sy-key" placeholder="sb_publishable_..." value="${esc(state.sync.key || "")}">
      <div class="row" style="margin-top:10px">
        <button class="primary grow" data-act="save-sync">Включить</button>
        <button class="grow" data-act="sync-push">Отправить</button>
        <button class="grow" data-act="sync-pull">Скачать</button>
      </div>
      <div class="hint" style="margin-top:8px">
        ${state.sync.on
          ? (state.sync.state === "ok"
            ? "включена · последняя отправка " + (state.sync.at || "").slice(11, 16)
            : state.sync.state === "off" ? "включена" : esc(state.sync.state))
          : "выключена — данные только на этом устройстве"}
      </div>
    </div>

    <button class="block" style="margin-top:14px" data-act="export">Экспорт JSON</button>
    <button class="block" style="margin-top:8px" data-act="import">Импорт JSON</button>
    <input type="file" id="fileIn" accept="application/json" style="display:none">
    <div class="hint" style="margin-top:10px">
      Данные лежат в памяти браузера на этом телефоне. Экспорт — чтобы перенести
      на компьютер или не потерять при чистке Safari.
    </div>
  </div>`;

  return out;
}

// ---------- render ----------
function render() {
  const tab = state.settings.tab || "today";
  const views = { today: viewToday, posts: viewPosts, replies: viewReplies, stats: viewStats, more: viewMore };
  document.getElementById("view").innerHTML = views[tab]();
  document.getElementById("handle").textContent = "@" + state.settings.handle;
  document.querySelectorAll("nav.tabs button").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  if (tab === "stats") drawSpark();
}

function drawSpark() {
  const cv = document.getElementById("spark");
  if (!cv) return;
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth;
  const h = cv.clientHeight;
  cv.width = w * dpr;
  cv.height = h * dpr;
  const ctx = cv.getContext("2d");
  ctx.scale(dpr, dpr);
  const days = Object.keys(state.metrics).sort().slice(-14);
  const vals = days.map((d) => state.metrics[d].imp || 0);
  if (vals.length < 2) {
    ctx.fillStyle = "#8b97a8";
    ctx.font = "12px -apple-system, sans-serif";
    ctx.fillText("мало данных — введи 2+ дня", 10, h / 2);
    return;
  }
  const max = Math.max(...vals) || 1;
  const min = Math.min(...vals);
  const px = (i) => 8 + ((w - 16) * i) / (vals.length - 1);
  const py = (v) => 8 + (h - 16) * (1 - (v - min) / (max - min || 1));

  ctx.strokeStyle = "#1d2532";
  for (let i = 0; i < 4; i++) {
    const y = 8 + ((h - 16) * i) / 3;
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(w - 8, y);
    ctx.stroke();
  }

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "rgba(94,234,212,0.28)");
  grad.addColorStop(1, "rgba(94,234,212,0.02)");
  ctx.beginPath();
  vals.forEach((v, i) => (i ? ctx.lineTo(px(i), py(v)) : ctx.moveTo(px(i), py(v))));
  ctx.lineTo(px(vals.length - 1), h - 8);
  ctx.lineTo(px(0), h - 8);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  vals.forEach((v, i) => (i ? ctx.lineTo(px(i), py(v)) : ctx.moveTo(px(i), py(v))));
  ctx.strokeStyle = "#5eead4";
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.stroke();
}
