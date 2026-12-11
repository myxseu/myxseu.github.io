/* 页面渲染脚本：内容都在 data.js，这里一般不用改。 */
{
  const S = window.SITE;
  const UI = {
    en: { about: "About", news: "News", pubs: "Publications", edu: "Education", honors: "Honors",
      all: "All", accepted: "Accepted", review: "Under review",
      legend: "* Equal contribution. My name is in bold. Shaded entries are papers where I am (co-)first author. Click a first page to open the full PDF in your browser.",
      top: "↑ Top", hiddenNote: "Title, authors and first page are withheld during double-blind review.",
      email: "Email", scholar: "Google Scholar", github: "GitHub", updated: "Last updated",
      firstPage: "First page of the paper", openPdf: "Open the PDF", photo: "Photo", },
    zh: { about: "关于我", news: "新闻", pubs: "论文", edu: "教育经历", honors: "荣誉",
      all: "全部", accepted: "已录用", review: "在投",
      legend: "* 表示共同第一作者，加粗为本人；带底色的是我为（共同）第一作者的论文。点击论文首页，可在浏览器里打开完整 PDF。",
      top: "回到顶部 ↑", hiddenNote: "双盲审稿期间，暂不公开标题、作者和论文首页。",
      email: "邮箱", scholar: "谷歌学术", github: "GitHub", updated: "最近更新",
      firstPage: "论文首页", openPdf: "打开 PDF", photo: "照片", }
  };
  const ICON = {
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9l10-5 10 5-10 5z" stroke-linejoin="round"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    medal: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="15" r="5"/><path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8"/></svg>'
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  let lang = "en", filter = "all";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "").startsWith("zh") ? "zh" : "en"); } catch (e) {}
  const T = v => (v && typeof v === "object") ? (v[lang] ?? v.en) : (v ?? "");

  const authors = a => esc(a).replace(new RegExp(S.me.replace(/\./g, "\\.") + "(\\*?)"), "<strong>" + esc(S.me) + "$1</strong>");

  function pubHTML(p, u) {
    const statusPill = p.status === "accepted"
      ? `<span class="pill ok">${u.accepted}</span>` : `<span class="pill wait">${u.review}</span>`;
    const tier = typeof p.tier === "string" ? `<span class="pill">${esc(p.tier)}</span>` : "";
    const badge = `<span class="vbadge">${esc(p.venue)}</span>`;

    if (p.hidden) {
      const head = lang === "zh" ? `「${esc(p.venue)} 在投」` : `${esc(p.venue)} · ${u.review}`;
      return `<article class="pub${p.highlight ? " hl" : ""}">
        <div class="thumb ph" aria-hidden="true">${ICON.lock}<span>${u.review}</span>${badge}</div>
        <div class="pbody"><h3>${head}</h3>
          <p class="meta-line">${statusPill}<span class="pill">${esc(T(p.role))}</span></p>
          <p class="note">${u.hiddenNote}</p></div></article>`;
    }
    const thumb = p.thumb && p.pdf
      ? `<a class="thumb" href="${esc(p.pdf)}" target="_blank" rel="noopener" title="${esc(u.openPdf)}" aria-label="${esc(u.openPdf)}: ${esc(p.title)}">
           <img src="${esc(p.thumb)}" alt="${esc(u.firstPage)}" loading="lazy" width="800" height="1036"></a>`
      : `<div class="thumb ph" aria-hidden="true">${badge}</div>`;
    const links = (p.pdf ? [{ label: "PDF", url: p.pdf }] : []).concat(p.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('<span class="sep">/</span>');
    return `<article class="pub${p.highlight ? " hl" : ""}"${p.id ? ` id="pub-${esc(p.id)}"` : ""}>${thumb}
      <div class="pbody">
        <h3>${esc(p.title)}</h3>
        <p class="authors">${authors(p.authors)}</p>
        <p class="meta-line"><em>${esc(p.venue)}</em>${tier}${statusPill}<span class="topic">${esc(T(p.topic))}</span></p>
        ${p.desc ? `<p class="desc">${esc(T(p.desc))}</p>` : ""}
        ${links ? `<p class="plinks">${links}</p>` : ""}
      </div></article>`;
  }

  function render() {
    const u = UI[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "马钰翔 | 个人主页" : "Yuxiang Ma";
    document.querySelectorAll("[data-i]").forEach(el => el.textContent = u[el.dataset.i]);
    document.querySelectorAll("[data-k]").forEach(el => el.textContent = T(S[el.dataset.k]));
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    document.querySelectorAll("[data-f]").forEach(b => { b.textContent = u[b.dataset.f]; b.classList.toggle("on", b.dataset.f === filter); });

    $("photo").src = S.photo;
    $("role").innerHTML = `${esc(T(S.role))}<span class="dot">·</span><a href="${esc(S.schoolUrl)}">${esc(T(S.school))}</a><span class="dot">·</span>${esc(T(S.location))}`;
    const contacts = [];
    if (S.email) contacts.push(`<a href="mailto:${esc(S.email)}">${ICON.mail}${u.email}</a>`);
    if (S.links.scholar) contacts.push(`<a href="${esc(S.links.scholar)}">${ICON.scholar}${u.scholar}</a>`);
    if (S.links.github) contacts.push(`<a href="${esc(S.links.github)}">${ICON.github}${u.github}</a>`);
    $("contact").innerHTML = contacts.join('<span class="sep">/</span>');

    const adv = S.advisorUrl ? `<a href="${esc(S.advisorUrl)}">${esc(T(S.advisor))}</a>` : `<strong>${esc(T(S.advisor))}</strong>`;
    $("bio").innerHTML = esc(T(S.bio)).replace("{advisor}", adv);
    $("interests").innerHTML = S.interests.map(i => `<li>${esc(T(i))}</li>`).join("");

    $("newsList").innerHTML = S.news.map(n => {
      const p = n.pub && S.pubs.find(x => x.id === n.pub);
      let txt = esc(T(n));
      if (p) txt = txt.replace("{title}", `<a class="ntitle" href="#pub-${esc(p.id)}" data-pub="${esc(p.id)}"><em>${esc(p.title)}</em></a>`);
      const links = (n.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('<span class="sep">/</span>');
      return `<li><time>${esc(n.date)}</time><span>${txt}${links ? ` <span class="nlinks">[${links}]</span>` : ""}</span></li>`;
    }).join("");

    $("legend").textContent = u.legend;
    const list = S.pubs.map((p, i) => ({ p, i }))
      .filter(({ p }) => filter === "all" || p.status === filter)
      .sort((a, b) => (b.p.year - a.p.year) || ((b.p.highlight ? 1 : 0) - (a.p.highlight ? 1 : 0))
        || ((a.p.status === "accepted" ? 0 : 1) - (b.p.status === "accepted" ? 0 : 1)) || (a.i - b.i));
    const years = [...new Set(list.map(x => x.p.year))];
    $("pubList").innerHTML = years.map(y => `<div class="ygroup"><div class="year" aria-hidden="true">${y}</div>
      <div class="yitems"><h3 class="sr">${y}</h3>${list.filter(x => x.p.year === y).map(x => pubHTML(x.p, u)).join("")}</div></div>`).join("");

    $("eduList").innerHTML = S.education.map(e => `<li><span class="when">${esc(T(e.time))}</span>
      <strong>${esc(T(e.school))}</strong><span class="deg">${esc(T(e.degree))}</span><span class="sub">${esc(T(e.note))}</span></li>`).join("");

    $("honorList").innerHTML = S.honors.map(h => `<li>${ICON.medal}<div><strong>${esc(T(h.title))}</strong>
      <span class="sub">${esc(T(h.org))}${h.when ? " · " + esc(h.when) : ""}</span></div></li>`).join("");

    $("copy").textContent = `© ${new Date().getFullYear()} ${T(S.name)} · ${u.updated} ${S.updated}`;
  }

  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} render();
  }));
  document.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { filter = b.dataset.f; render(); }));

  document.querySelectorAll(".theme-btn").forEach(btn => btn.addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  }));

  const box = $("lightbox"), big = $("bigImg");
  const open = (src, alt, wide) => { big.src = src; big.alt = alt; box.classList.toggle("wide", !!wide); box.hidden = false; };
  $("photoBtn").addEventListener("click", () => open(S.photo, UI[lang].photo, false));
  $("pubList").addEventListener("click", e => {
    const t = e.target.closest("[data-big]");
    if (t) open(t.dataset.big, UI[lang].firstPage, true);
  });
  $("newsList").addEventListener("click", e => {
    const a = e.target.closest("[data-pub]");
    if (!a) return;
    e.preventDefault();
    let el = $("pub-" + a.dataset.pub);
    if (!el) { filter = "all"; render(); el = $("pub-" + a.dataset.pub); }
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    try { history.replaceState(null, "", "#pub-" + a.dataset.pub); } catch (err) {}
  });
  box.addEventListener("click", () => { box.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });

  const navLinks = [...document.querySelectorAll(".nav a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  render();
}
