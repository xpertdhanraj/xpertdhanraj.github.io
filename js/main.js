/* Renders the portfolio from js/data.js and adds the interactive features. */
(() => {
  const { profile, skills, projects, journey } = PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const repoUrl = (id) => `${profile.github}/${id}`;
  const CATEGORY = { fullstack: "Full Stack", ml: "Machine Learning", ds: "Data Science" };
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) document.documentElement.classList.add("motion-ready");
  // colour names in data.js → space accent colours
  const pad2 = (n) => String(n).padStart(2, "0");

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5c-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.9 18L.2 24l6.2-1.6A11.8 11.8 0 1 0 12 .2Z"/></svg>',
  };

  /* ---------- Hero ---------- */
  $("#profile-photo").src = profile.photo;
  const [first, ...rest] = profile.name.split(" ");
  let letterIndex = 0;
  const nameLine = (text, className = "") => `<span class="name-line ${className}" aria-hidden="true">${Array.from(text).map((letter) => `<span class="name-letter" style="--letter-delay:${letterIndex++ * 55}ms">${esc(letter)}</span>`).join("")}</span>`;
  $("#hero-name").innerHTML = `${nameLine(first)}${rest.length ? nameLine(rest.join(" "), "name-last") : ""}`;
  $("#hero-intro").textContent = profile.intro;
  const waNumber = profile.phoneRaw.replace(/\D/g, "");
  $("#hero-socials").innerHTML = [
    [profile.github, "GitHub", ICONS.github],
    [profile.linkedin, "LinkedIn", ICONS.linkedin],
    [`mailto:${profile.email}`, "Email", ICONS.email],
    [`https://wa.me/${waNumber}`, "WhatsApp", ICONS.whatsapp],
  ].map(([href, label, icon]) => `<a href="${href}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${icon}</a>`).join("");

  (function typewriter() {
    const el = $("#typed");
    if (reducedMotion) { el.textContent = profile.roles[0]; return; }
    let role = 0, i = 0, deleting = false;
    const tick = () => {
      const word = profile.roles[role];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 80;
      if (!deleting && i === word.length) { deleting = true; delay = 1700; }
      else if (deleting && i === 0) { deleting = false; role = (role + 1) % profile.roles.length; delay = 300; }
      setTimeout(tick, delay);
    };
    tick();
  })();

  /* ---------- About ---------- */
  $("#about-text").innerHTML = profile.about.map((p) => `<p>${p}</p>`).join("");
  $("#facts").innerHTML = profile.facts.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("");

  /* ---------- Skills ---------- */
  $("#skills-grid").innerHTML = skills.map((s, i) => `
    <div class="skill-card reveal" style="--reveal-delay:${i * 80}ms">
      <span class="num">${pad2(i + 1)}</span>
      <h3>${esc(s.title)}</h3>
      <div class="tags">${s.items.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    </div>`).join("");

  /* ---------- Projects ---------- */
  $("#projects-grid").innerHTML = projects.map((p, i) => `
    <article class="panel project reveal" style="--reveal-delay:${i * 80}ms" data-category="${p.category}" data-id="${p.id}" tabindex="0" aria-label="${esc(p.title)} details">
      <div class="shot"><span class="badge">${CATEGORY[p.category]}</span><img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy" /></div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <div class="subtitle">${esc(p.subtitle)}</div>
        <p class="summary">${esc(p.summary)}</p>
        <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="links">
          <button type="button">Read more</button>
          <a href="${repoUrl(p.id)}" target="_blank" rel="noopener">Code on GitHub ↗</a>
        </div>
      </div>
    </article>`).join("");

  document.querySelectorAll("#filters .chip").forEach((chip) => {
    const f = chip.dataset.filter;
    const n = f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
    chip.insertAdjacentHTML("beforeend", `<span class="count">${n}</span>`);
    chip.addEventListener("click", () => {
      document.querySelectorAll("#filters .chip").forEach((c) => c.classList.toggle("active", c === chip));
      let k = 0;
      document.querySelectorAll(".project").forEach((card) => {
        const show = f === "all" || card.dataset.category === f;
        card.classList.toggle("hide", !show);
        if (show) { card.style.setProperty("--reveal-delay", `${k++ * 80}ms`); card.classList.add("in"); }
      });
    });
  });

  const modal = $("#modal");
  function openModal(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    $("#modal-body").innerHTML = `
      <span class="badge">${CATEGORY[p.category]}</span>
      <h3 id="modal-title">${esc(p.title)}</h3>
      <div style="font-family:var(--mono);font-size:.8rem;color:var(--muted);margin-top:4px">${esc(p.subtitle)}</div>
      <img src="${p.image}" alt="${esc(p.title)} screenshot" />
      <p class="muted">${esc(p.summary)}</p>
      <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="tags" style="margin-bottom:22px">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <a class="btn primary" href="${repoUrl(p.id)}" target="_blank" rel="noopener">See the code on GitHub ↗</a>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
  $("#projects-grid").addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".project");
    if (card) openModal(card.dataset.id);
  });
  $("#projects-grid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("project")) openModal(e.target.dataset.id);
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- Journey ---------- */
  $("#timeline").innerHTML = journey.map((j, i) => `
    <div class="tl-item reveal" style="--reveal-delay:${i * 100}ms">
      <span class="when">${esc(j.when)}</span>
      <div class="tl-body">
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.text)}</p>
      </div>
    </div>`).join("");

  /* ---------- Contact ---------- */
  const contacts = [
    { icon: ICONS.email, text: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
    { icon: ICONS.phone, text: profile.phone, href: `tel:${profile.phoneRaw}`, copy: profile.phone },
    { icon: ICONS.whatsapp, text: "Chat on WhatsApp", href: `https://wa.me/${waNumber}` },
    { icon: ICONS.github, text: "github.com/" + profile.githubUser, href: profile.github },
    { icon: ICONS.linkedin, text: "linkedin.com/in/dhanraj-kumar", href: profile.linkedin },
  ];
  $("#contact-list").innerHTML = contacts.map((c) => `
    <a class="contact-item" href="${c.href}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
      ${c.icon}<span>${esc(c.text)}</span>${c.copy ? `<button class="copy" type="button" data-copy="${esc(c.copy)}">copy</button>` : ""}
    </a>`).join("");
  $("#contact-list").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    e.preventDefault();
    try { await navigator.clipboard.writeText(btn.dataset.copy); toast("Copied to clipboard ✓"); }
    catch { toast(btn.dataset.copy); }
  });
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    toast("Opening your email app…");
    e.target.reset();
  });

  /* ---------- Live GitHub data ---------- */
  (async function loadGitHub() {
    $("#gh-link").href = profile.github;
    const fallback = () => {
      $("#gh-bio").textContent = "Explore my repositories and contributions on GitHub.";
      $("#gh-repos").innerHTML = projects.map((p) => `
        <a class="gh-repo" href="${repoUrl(p.id)}" target="_blank" rel="noopener"><b>${esc(p.id)}</b><small>${esc(p.subtitle)}</small></a>`).join("");
    };
    try {
      const [userRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${profile.githubUser}`),
        fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`),
      ]);
      if (!userRes.ok || !repoRes.ok) throw new Error("GitHub API unavailable");
      const user = await userRes.json();
      const repos = (await repoRes.json()).filter((r) => !r.fork);
      const avatar = $("#gh-avatar");
      avatar.src = user.avatar_url; avatar.hidden = false;
      $("#gh-name").textContent = `@${user.login}`;
      $("#gh-bio").textContent = user.bio || `${user.public_repos} public repositories and counting.`;
      $("#gh-stats").innerHTML = [["Repositories", user.public_repos], ["Followers", user.followers], ["Following", user.following]]
        .map(([k, v]) => `<div class="gh-stat"><b>${v}</b>${k}</div>`).join("");
      if (!repos.length) return fallback();
      $("#gh-repos").innerHTML = repos.map((r) => `
        <a class="gh-repo" href="${r.html_url}" target="_blank" rel="noopener">
          <b>${esc(r.name)}</b>
          <small>${esc(r.description || "No description yet")}</small><br/>
          <small>${r.language ? "● " + esc(r.language) + " · " : ""}★ ${r.stargazers_count} · updated ${new Date(r.updated_at).toLocaleDateString()}</small>
        </a>`).join("");
    } catch {
      fallback();
    }
  })();

  /* ---------- UI behaviour ---------- */
  $("#menu-toggle").addEventListener("click", () => $("#nav-links").classList.toggle("open"));
  $("#nav-links").addEventListener("click", (e) => { if (e.target.tagName === "A") $("#nav-links").classList.remove("open"); });

  // Scroll progress, active navigation, and the hide-on-scroll header.
  const links = [...document.querySelectorAll("#nav-links a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const rocket = $("#rocket"), path = rocket.parentElement, nav = $(".nav-wrap"), navBar = $(".nav");
  let previousScroll = window.scrollY;
  function moveNavIndicator(link) {
    if (!link || innerWidth <= 860) {
      navBar.style.setProperty("--nav-indicator", "translateX(0) scaleX(0)");
      return;
    }
    const navRect = navBar.getBoundingClientRect(), linkRect = link.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    const scale = linkRect.width / navRect.width;
    navBar.style.setProperty("--nav-indicator", `translateX(${x}px) scaleX(${scale})`);
  }
  const onScroll = () => {
    const h = document.documentElement;
    const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    rocket.style.top = k * (path.clientHeight - 22) + "px";
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
    moveNavIndicator(links[current]);
    const scrollTop = h.scrollTop;
    if (Math.abs(scrollTop - previousScroll) > 5 && !$("#nav-links").classList.contains("open")) {
      nav.classList.toggle("nav-hidden", scrollTop > previousScroll && scrollTop > 120);
    }
    previousScroll = scrollTop;

    const timeline = $("#timeline");
    const timelineRect = timeline.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight * 0.65 - timelineRect.top) / Math.max(1, timelineRect.height)));
    timeline.style.setProperty("--timeline-progress", progress);
    timeline.querySelectorAll(".tl-item").forEach((item) => {
      if (item.getBoundingClientRect().top < innerHeight * 0.65) item.classList.add("reached");
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => moveNavIndicator(document.querySelector("#nav-links a.active")));
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Start the statistics only when their row enters the viewport.
  const stats = $("#stats");
  const statsObserver = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count, suffix = el.dataset.suffix || "";
      if (reducedMotion) { el.textContent = target + suffix; return; }
      const start = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - start) / 1400);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + (k === 1 ? suffix : "");
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    observer.unobserve(stats);
  }, { threshold: 0.35 });
  statsObserver.observe(stats);

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  $("#year").textContent = new Date().getFullYear();
})();
