(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const rangeById = Object.fromEntries(S.ranges.map(r => [r.id, r]));
  const page = document.body.dataset.page;

  function placeholder(hue) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},55%,32%)"/><stop offset="1" stop-color="hsl(${(hue + 40) % 360},60%,14%)"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="260" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#fff" opacity=".6">Ajoutez votre photo</text></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  function pic(src, hue, alt) {
    const i = new Image();
    i.alt = alt || ""; i.loading = "lazy"; i.className = "ph";
    i.onerror = () => { i.onerror = null; i.src = placeholder(hue); };
    i.src = src;
    return i;
  }

  // Menu et pied de page communs à toutes les pages
  const links = [["index.html", "Accueil", "home"], ["produits.html", "Produits", "produits"], ["atelier.html", "Atelier", "atelier"], ["contact.html", "Contact", "contact"]];
  $("#site-nav").outerHTML = `<header class="nav"><div class="wrap">
    <a class="logo" href="index.html"><span data-brand></span><b>.</b></a>
    <ul>${links.map(l => `<li><a href="${l[0]}" ${l[2] === page ? 'aria-current="page"' : ""}>${l[1]}</a></li>`).join("")}</ul>
    <a class="btn btn-wa" data-wa target="_blank" rel="noopener">WhatsApp</a></div>
    <div class="wrap" style="padding:0 0 .7rem"><nav class="mobnav" style="display:none">${links.map(l => `<a href="${l[0]}" ${l[2] === page ? 'aria-current="page"' : ""}>${l[1]}</a>`).join("")}</nav></div></header>`;
  $("#site-foot").outerHTML = `<footer><div class="wrap"><span>© <span data-brand></span> · <span data-address></span></span><span>WhatsApp : <span data-phone></span></span></div></footer>
    <a class="fab" data-wa target="_blank" rel="noopener" aria-label="Écrire sur WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.1 12C2.1 6.5 6.5 2.1 12 2.1c2.6 0 5.1 1 7 2.9a9.8 9.8 0 0 1 2.9 7c0 5.4-4.4 9.8-9.9 9.8zm5.4-7.3c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-1 1.2c-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.100-.2-.3 0-.5.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.500 1.100 2.900 1.200 3.100c.1.2 2.100 3.200 5.100 4.500.7.3 1.300.5 1.700.6.7.2 1.400.2 1.900.1.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg></a>`;

  document.title = `${document.title === S.brand || document.title === "Lumi Hair" ? S.brand : document.title + " · " + S.brand}`;
  document.querySelectorAll("[data-brand]").forEach(e => e.textContent = S.brand);
  document.querySelectorAll("[data-phone]").forEach(e => e.textContent = S.whatsappDisplay);
  document.querySelectorAll("[data-address]").forEach(e => e.textContent = S.address);
  document.querySelectorAll("[data-wa]").forEach(a => a.href = wa(`Bonjour ${S.brand}, je voudrais des informations sur vos produits.`));
  if ($("#tagline")) $("#tagline").textContent = S.tagline;
  if ($("#count-products")) { $("#count-products").textContent = S.products.length; $("#count-ranges").textContent = S.ranges.length; }

  // ACCUEIL
  if ($("#hero-art")) $("#hero-art").append(pic("images/cheveux-volume.jpg", 270, "Cheveux naturels"));
  if ($("#track")) {
    const words = S.ranges.map(r => r.name).concat(["Préparé à la main", "À base de plantes", "Commande WhatsApp"]);
    $("#track").innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join("");
  }
  if ($("#teasers")) S.ranges.forEach(r => {
    const p = S.products.find(x => x.range === r.id);
    const a = document.createElement("a"); a.className = "teaser"; a.href = `produits.html#${r.id}`;
    a.append(pic(p.image, r.hue, r.name));
    a.insertAdjacentHTML("beforeend", `<span>${r.name}<small>Voir la gamme →</small></span>`);
    $("#teasers").append(a);
  });

  // PRODUITS
  if ($("#grid")) {
    const tabs = $("#tabs"), grid = $("#grid"), rdesc = $("#range-desc"), modal = $("#modal");
    const fromHash = location.hash.slice(1);
    let current = rangeById[fromHash] ? fromHash : "all";
    function renderTabs() {
      const all = [{ id: "all", name: "Tout voir", desc: "Toutes nos gammes en un coup d'œil." }, ...S.ranges];
      tabs.innerHTML = "";
      all.forEach(r => {
        const b = document.createElement("button");
        b.className = "tab"; b.role = "tab"; b.textContent = r.name;
        b.setAttribute("aria-selected", r.id === current);
        b.onclick = () => { current = r.id; renderTabs(); renderGrid(); };
        tabs.append(b);
      });
      rdesc.textContent = all.find(r => r.id === current).desc;
    }
    function renderGrid() {
      grid.innerHTML = "";
      S.products.filter(p => current === "all" || p.range === current).forEach((p, i) => {
        const r = rangeById[p.range];
        const c = document.createElement("button");
        c.className = "card"; c.style.animationDelay = i * 60 + "ms";
        const pc = document.createElement("div"); pc.className = "pic";
        pc.append(pic(p.image, r.hue, p.name));
        pc.insertAdjacentHTML("beforeend", `<span class="tag">${r.name}</span>`);
        c.append(pc);
        c.insertAdjacentHTML("beforeend", `<div class="info"><h3>${p.name}</h3><span class="more">Voir et commander →</span></div>`);
        c.onclick = () => openModal(p);
        grid.append(c);
      });
    }
    function openModal(p) {
      const r = rangeById[p.range];
      $("#m-pic").innerHTML = ""; $("#m-pic").append(pic(p.image, r.hue, p.name));
      $("#m-body").innerHTML = `<span class="eyebrow">${r.name}</span><h3>${p.name}</h3><p style="color:var(--muted)">${p.note}</p>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Bonjour ${S.brand}, je souhaite commander : ${p.name} (${r.name}). Quel est le prix et la disponibilité ?`)}">Demander le prix sur WhatsApp</a>`;
      modal.classList.add("open"); modal.querySelector(".close").focus();
    }
    const closeModal = () => modal.classList.remove("open");
    modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".close")) closeModal(); });
    addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    renderTabs(); renderGrid();
  }

  // ATELIER
  if ($("#vids")) S.videos.forEach(v => {
    const d = document.createElement("div"); d.className = "vid";
    const poster = pic(v.poster, 270, v.title);
    d.append(poster);
    d.insertAdjacentHTML("beforeend", `<button class="play" aria-label="Lire : ${v.title}">▶</button><div class="cap">${v.title}</div>`);
    d.querySelector(".play").onclick = () => {
      const el = document.createElement("video");
      el.controls = true; el.autoplay = true; el.playsInline = true; el.src = v.src;
      d.classList.add("playing"); poster.replaceWith(el);
    };
    $("#vids").append(d);
  });
  if ($("#atelier")) S.atelier.forEach(g => {
    const f = document.createElement("figure"); f.append(pic(g.image, 270, g.title));
    f.insertAdjacentHTML("beforeend", `<figcaption>${g.title}</figcaption>`); $("#atelier").append(f);
  });

  // CONTACT
  if ($("#form")) {
    $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapsQuery);
    $("#mapframe").src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapsQuery) + "&output=embed";
    $("#form").addEventListener("submit", e => {
      e.preventDefault();
      const n = $("#f-name").value.trim(), m = $("#f-msg").value.trim();
      const url = wa(`Bonjour ${S.brand}, c'est ${n || "un client"}. ${m}`);
      $("#f-send").href = url; window.open(url, "_blank");
    });
  }
})();
