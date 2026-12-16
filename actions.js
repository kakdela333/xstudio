// ---------- actions ----------
function cleanUrl(u) {
  return String(u || "")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/, "")
    .replace(/\/rest$/, "");
}

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("nav.tabs button");
  if (tabBtn) {
    state.settings.tab = tabBtn.dataset.tab;
    save();
    render();
    window.scrollTo({ top: 0 });
    return;
  }

  const go = e.target.closest("[data-go]");
  if (go) {
    state.settings.tab = go.dataset.go;
    save();
    render();
    return;
  }

  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id;

  if (act === "copy") {
    const p = state.posts.find((x) => x.id === id);
    if (p) copy(p.text);
    return;
  }

  if (act === "copy-text") {
    copy(el.dataset.text || "");
    return;
  }

  if (act === "publish") {
    const p = state.posts.find((x) => x.id === id);
    if (p) {
      p.status = "published";
      p.publishedAt = today();
      save();
      render();
      toast("Отмечено");
    }
    return;
  }

  if (act === "del-post") {
    state.posts = state.posts.filter((x) => x.id !== id);
    save();
    render();
    return;
  }

  if (act === "open") {
    window.open("https://x.com/" + el.dataset.handle, "_blank");
    return;
  }

  if (act === "reply") {
    const day = today();
    state.replies[day] = state.replies[day] || {};
    state.replies[day][id] = !state.replies[day][id];
    save();
    render();
    return;
  }

  if (act === "check") {
    const c = state.checklist.find((x) => x.id === id);
    if (c) {
      c.done = !c.done;
      save();
      render();
    }
    return;
  }

  if (act === "save-metrics") {
    const v = (sel) => Math.max(0, parseInt(document.getElementById(sel).value || "0", 10) || 0);
    state.metrics[today()] = { imp: v("m-imp"), vis: v("m-vis"), fol: v("m-fol"), rep: v("m-rep") };
    save();
    render();
    toast("Сохранено");
    return;
  }

  if (act === "add-payment") {
    const amount = parseFloat(document.getElementById("p-amount").value || "0");
    if (!amount) { toast("Введи сумму"); return; }
    state.payments.push({
      id: uid(), day: today(),
      client: document.getElementById("p-client").value.trim(),
      service: document.getElementById("p-service").value,
      amount, currency: document.getElementById("p-cur").value, status: "paid"
    });
    save();
    render();
    toast("Добавлено");
    return;
  }

  if (act === "save-settings") {
    state.settings.handle = document.getElementById("s-handle").value.trim().replace("@", "") || "SameFramer";
    state.settings.postsTarget = parseInt(document.getElementById("s-pt").value || "3", 10) || 3;
    state.settings.repliesTarget = parseInt(document.getElementById("s-rt").value || "25", 10) || 25;
    save();
    render();
    toast("Сохранено");
    return;
  }

  if (act === "import-open") {
    const box = document.getElementById("importBox");
    box.style.display = box.style.display === "none" ? "block" : "none";
    return;
  }

  if (act === "import-do") {
    const raw = document.getElementById("importText").value.trim();
    if (!raw) return;
    const chunks = raw.includes("\n\n") ? raw.split("\n\n") : raw.split("\n");
    let n = 0;
    chunks.map((c) => c.trim()).filter(Boolean).forEach((t) => {
      state.posts.unshift({ id: uid(), text: t, kind: "post", status: "draft", publishedAt: null });
      n++;
    });
    save();
    render();
    toast("Добавлено: " + n);
    return;
  }

  if (act === "save-sync") {
    const url = cleanUrl(document.getElementById("sy-url").value);
    const key = document.getElementById("sy-key").value.trim();
    if (!url || !key) { toast("Нужны URL и ключ"); return; }
    state.sync = { url, key, on: true, at: "", state: "off" };
    save();
    render();
    pushNow(false);
    return;
  }

  if (act === "sync-push") {
    if (!syncReady()) { toast("Сначала включи синхронизацию"); return; }
    state.sync.url = cleanUrl(state.sync.url);
    pushNow(false);
    return;
  }

  if (act === "sync-pull") {
    if (!syncReady()) { toast("Сначала включи синхронизацию"); return; }
    state.sync.url = cleanUrl(state.sync.url);
    pullNow(false);
    return;
  }

  if (act === "export") {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "xstudio-" + today() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return;
  }

  if (act === "import") {
    document.getElementById("fileIn").click();
    return;
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id !== "fileIn") return;
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const d = JSON.parse(reader.result);
      if (!d.posts) throw new Error("bad file");
      state = d;
      save();
      render();
      toast("Импортировано");
    } catch (err) {
      toast("Файл не подошёл");
    }
  };
  reader.readAsText(file);
});

// ---------- boot ----------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (!standalone && /iPhone|iPad/.test(navigator.userAgent)) {
  document.getElementById("installHint").style.display = "block";
}

render();
initSync();
