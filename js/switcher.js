/**
 * Persistent Top Switcher Bar across Templates 1–8, Association Portal & Compliance Pitch
 */
(function () {
  "use strict";

  const fullPath = window.location.pathname;
  const inSub = fullPath.includes("/compliance-portal/");
  const prefix = inSub ? "../" : "";
  const currentFile = fullPath.split("/").pop() || "index.html";

  const TEMPLATES = [
    { id: 1, file: "index.html", altFile: "template-1.html", label: "Template 1", sub: "India.gov.in" },
    { id: 2, file: "template-2.html", label: "Template 2", sub: "UP NIC 3-Col" },
    { id: 3, file: "template-3.html", label: "Template 3", sub: "CDSCO Navy" },
    { id: 4, file: "template-4.html", label: "Template 4", sub: "Citizen Portal" },
    { id: 5, file: "template-5.html", label: "Template 5", sub: "UP Saffron" },
    { id: 6, file: "template-6.html", label: "Template 6", sub: "e-Hospital" },
    { id: 7, file: "template-7.html", label: "Template 7", sub: "NIC Classic" },
    { id: 8, file: "template-8.html", label: "Template 8", sub: "MHA Portal" },
    { id: 9, file: "association.html", label: "Association", sub: "UPRCDA Org" },
    { id: 10, file: "compliance-portal/index.html", subFile: "index.html", label: "अनुपालन सहायता", sub: "Pitch (HI)" }
  ];

  const bar = document.createElement("div");
  bar.className = "tpl-switcher-bar";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "Website Template Switcher");

  const inner = document.createElement("div");
  inner.className = "tpl-switcher-inner";

  let activeTpl = TEMPLATES[0];
  TEMPLATES.forEach((tpl) => {
    const isActive = inSub
      ? tpl.id === 10
      : currentFile === tpl.file || (tpl.altFile && currentFile === tpl.altFile) || (tpl.id === 1 && currentFile === "");
    if (isActive) activeTpl = tpl;
  });

  const title = document.createElement("span");
  title.className = "tpl-switcher-title";
  title.innerHTML = `RC Medicals · <strong>${activeTpl.label}</strong> <small>(${activeTpl.sub})</small>`;
  inner.appendChild(title);

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "tpl-switcher-toggle";
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.setAttribute("aria-controls", "tpl-switcher-menu");
  toggleBtn.innerHTML = `Templates (${TEMPLATES.length}) <span class="tpl-switcher-arrow" aria-hidden="true">▾</span>`;
  inner.appendChild(toggleBtn);

  bar.appendChild(inner);

  const menu = document.createElement("div");
  menu.id = "tpl-switcher-menu";
  menu.className = "tpl-switcher-menu";
  menu.hidden = true;

  const list = document.createElement("div");
  list.className = "tpl-switcher-links";

  TEMPLATES.forEach((tpl) => {
    let href = prefix + tpl.file;
    if (inSub && tpl.id === 10) href = "index.html";

    const isActive = tpl.id === activeTpl.id;

    const a = document.createElement("a");
    a.href = href;
    a.className = "tpl-switcher-btn" + (isActive ? " is-active" : "");
    a.innerHTML = `<strong>${tpl.label}</strong><span>${tpl.sub}</span>`;
    list.appendChild(a);
  });

  menu.appendChild(list);
  bar.appendChild(menu);

  function setMenuOpen(open) {
    menu.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", String(open));
    bar.classList.toggle("is-open", open);
  }

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuOpen(menu.hidden);
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !bar.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  if (document.body.firstChild) {
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    document.body.appendChild(bar);
  }
})();
