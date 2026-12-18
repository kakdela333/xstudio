// Counter mode for the phone: no author list, just tap +1 per reply sent.
(function () {
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function repCount() {
    var m = state.metrics[dayKey()];
    return m && m.rep ? Number(m.rep) : 0;
  }

  window.viewReplies = function () {
    var target = Number(state.settings.repliesTarget || 25);
    var done = repCount();
    var pct = Math.min(100, (done / target) * 100);

    var out = "" +
      '<div class="card violet">' +
      "  <h2>Ответы сегодня <small>" + done + " / " + target + "</small></h2>" +
      '  <div style="font-size:44px;font-weight:800;line-height:1;color:var(--cyan);margin:4px 0 10px;text-shadow:0 0 24px rgba(255,255,255,.45)">' + done + "</div>" +
      '  <div class="bar violet"><i style="width:' + pct + '%"></i></div>' +
      '  <div class="row" style="margin-top:12px">' +
      '    <button class="primary grow" data-act="rep-plus">+1 ответ</button>' +
      '    <button data-act="rep-minus">\u22121</button>' +
      "  </div>" +
      '  <div class="hint" style="margin-top:10px">Каждый отправленный ответ — один тап. Под одним автором можно ответить трижды — считай три.</div>' +
      "</div>" +
      '<div class="card"><h2>Заготовки ответов</h2>';

    state.templates.forEach(function (t, i) {
      out += '<div class="post">' +
        '<div class="note" style="color:var(--cyan);font-weight:800;font-size:12px">' +
        String(i + 1).padStart(2, "0") + " \u00b7 " + esc(t.title) + "</div>" +
        '<div class="text" style="font-size:13px;margin-top:6px">' + esc(t.body) + "</div>" +
        '<div class="meta"><span class="grow"></span>' +
        '<button class="small" data-act="copy-text" data-text="' + esc(t.body) + '">\u041a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c</button>' +
        "</div></div>";
    });

    out += "</div>";
    return out;
  };

  document.addEventListener("click", function (e) {
    var btn = e.target.closest('[data-act="rep-plus"], [data-act="rep-minus"]');
    if (!btn) return;
    e.stopPropagation();
    var key = dayKey();
    var m = state.metrics[key] || { imp: 0, vis: 0, fol: 0, rep: 0 };
    var delta = btn.dataset.act === "rep-plus" ? 1 : -1;
    m.rep = Math.max(0, Number(m.rep || 0) + delta);
    state.metrics[key] = m;
    save();
    render();
    toast(delta > 0 ? "\u041e\u0442\u043c\u0435\u0447\u0435\u043d\u043e" : "\u0423\u0431\u0440\u0430\u043d\u043e");
  }, true);

  if (typeof window.render === "function") window.render();
})();
