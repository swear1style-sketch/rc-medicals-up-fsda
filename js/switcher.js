/**
 * Persistent Top Switcher Bar across all 8 Government-Style Templates
 */
(function () {
  "use strict";

  const TEMPLATES = [
    { id: 1, file: "index.html", altFile: "template-1.html", label: "Template 1", sub: "India.gov.in" },
    { id: 2, file: "template-2.html", label: "Template 2", sub: "UP NIC 3-Col" },
    { id: 3, file: "template-3.html", label: "Template 3", sub: "CDSCO Navy" },
    { id: 4, file: "template-4.html", label: "Template 4", sub: "Citizen Portal" },
    { id: 5, file: "template-5.html", label: "Template 5", sub: "UP Saffron" },
    { id: 6, file: "template-6.html", label: "Template 6", sub: "e-Hospital" },
    { id: 7, file: "template-7.html", label: "Template 7", sub: "NIC Classic" },
    { id: 8, file: "template-8.html", label: "Template 8", sub: "MHA Portal" },
    { id: 9, file: "association.html", label: "Association", sub: "UPRCDA Org" }
  ];

  const path = window.location.pathname.split("/").pop() || "index.html";

  const bar = document.createElement("div");
  bar.className = "tpl-switcher-bar";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "Website Template Switcher");

  const inner = document.createElement("div");
  inner.className = "tpl-switcher-inner";

  const title = document.createElement("span");
  title.className = "tpl-switcher-title";
  title.textContent = "RC Medicals · Gov Templates:";
  inner.appendChild(title);

  const list = document.createElement("div");
  list.className = "tpl-switcher-links";

  TEMPLATES.forEach((tpl) => {
    const isActive = path === tpl.file || (tpl.altFile && path === tpl.altFile) || (tpl.id === 1 && path === "");
    const a = document.createElement("a");
    a.href = tpl.file;
    a.className = "tpl-switcher-btn" + (isActive ? " is-active" : "");
    a.innerHTML = `<strong>${tpl.label}</strong><span>${tpl.sub}</span>`;
    list.appendChild(a);
  });

  inner.appendChild(list);
  bar.appendChild(inner);

  if (document.body.firstChild) {
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    document.body.appendChild(bar);
  }
})();
