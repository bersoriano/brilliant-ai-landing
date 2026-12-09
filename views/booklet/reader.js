export function initializeBooklet(root, locale, initialChapter = 0) {
  const t = (english, spanish) => (locale === "es" ? spanish : english);

  const paths = {
    finance:
      '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 16v-4m5 4V7m5 9v-7"/>',
    health:
      '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1zM3 12h5l2-3 3 6 2-3h6"/>',
    support:
      '<path d="M3 13v-2a9 9 0 0 1 18 0v2M3 12h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2zM17 19c0 2-2 3-5 3"/>',
    target:
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    repeat:
      '<path d="M4 8a8 8 0 0 1 14-3l2 3M20 3v5h-5M20 16a8 8 0 0 1-14 3l-2-3M4 21v-5h5"/>',
    link: '<path d="M9 15l6-6M8 17l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 7l1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(1 1) scale(.92)"/>',
    shield: '<path d="M12 2l8 3v7c0 4-4 8-8 10-4-2-8-6-8-10V5zM8 12l3 3 5-6"/>',
    people:
      '<circle cx="9" cy="8" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 5a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-4-6"/>',
    factory: '<path d="M3 22V10l7 4V9l7 4V3h4v19zM7 18h2m4 0h2m4 0h2"/>',
    screen:
      '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
    code: '<path d="M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',
    box: '<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    cloud: '<path d="M6 19a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8z"/>',
  };
  root
    .querySelectorAll("[data-icon]")
    .forEach(
      (el) =>
        (el.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true">' +
          paths[el.dataset.icon] +
          "</svg>"),
    );
  const pages = [...root.querySelectorAll(".page")],
    nav = root.querySelector(".nav");
  let current = 0;
  nav.replaceChildren();
  pages.forEach((p, i) => {
    let b = document.createElement("button");
    b.innerHTML =
      "<span>" + String(i + 1).padStart(2, "0") + "</span>" + p.dataset.title;
    b.addEventListener("click", () => go(i));
    nav.append(b);
  });
  const navs = [...nav.children];
  function go(i) {
    current = Math.max(0, Math.min(pages.length - 1, i));
    pages.forEach((p, j) => {
      p.classList.toggle("active", j === current);
      p.setAttribute("aria-hidden", j !== current);
    });
    navs.forEach((b, j) => {
      if (j === current) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    root.querySelector("#pagecount").textContent =
      String(current + 1).padStart(2, "0") +
      " / " +
      String(pages.length).padStart(2, "0");
    root.querySelector("#progress").style.width =
      ((current + 1) / pages.length) * 100 + "%";
    root.querySelector("#prev").disabled = current === 0;
    root.querySelector("#next").disabled = current === pages.length - 1;
    root.dataset.chapter = String(current);
    root.querySelectorAll("[hreflang]").forEach((link) => {
      link.hash = current ? "chapter-" + (current + 1) : "";
    });
    navs[current].scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  root.querySelector("#prev").onclick = () => go(current - 1);
  root.querySelector("#next").onclick = () => go(current + 1);
  root
    .querySelectorAll("[data-go]")
    .forEach((b) => (b.onclick = () => go(+b.dataset.go)));
  const onKeyDown = (e) => {
    if (e.target instanceof Element && e.target.closest("input,button,a,select,textarea")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(current + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(current - 1);
    }
  };
  document.addEventListener("keydown", onKeyDown);
  root.querySelector("#print").onclick = () => window.print();
  go(initialChapter);
  const rs = [...root.querySelectorAll(".resource")];
  rs.forEach(
    (b) =>
      (b.onclick = () => {
        b.setAttribute(
          "aria-pressed",
          b.getAttribute("aria-pressed") !== "true",
        );
        let sel = rs
          .filter((x) => x.getAttribute("aria-pressed") === "true")
          .map((x) => x.dataset.resource);
        root.querySelector("#resTitle").textContent = sel.length
          ? sel.join(" + ")
          : t("Select at least one resource", "Selecciona al menos un recurso");
        root.querySelector("#resDesc").textContent = sel.length
          ? t(
              "A possible resource combination. Existing subscribed capacity is evaluated before adding a BB.",
              "Esta es una combinación posible. Antes de agregar un BB, revisamos la capacidad que ya contrataste.",
            )
          : t(
              "A need for at least one resource may justify a BB; no resource is selected in this illustration.",
              "Necesitar al menos un recurso puede justificar un BB. Selecciona uno para explorar el ejemplo.",
            );
      }),
  );
  let n = 3;
  const hours = root.querySelector("#hours");
  const $ = (id) => root.querySelector("#" + id);
  function calc() {
    const u = +hours.value,
      a = n * 40,
      l = Math.max(0, a - u),
      x = Math.max(0, u - a);
    $("bbcount").textContent = n;
    $("total").textContent = a + t("h", " h");
    $("usedLabel").textContent = u + t("h", " h");
    $("usedNum").textContent = u;
    $("leftNum").textContent = l;
    $("excessNum").textContent = x;
    $("usedLegend").textContent = u + t("h used", " h utilizadas");
    $("leftLegend").textContent = x
      ? x + t("h extra needed", " h adicionales necesarias")
      : l + t("h remaining", " h disponibles");
    $("usedbar").style.width = Math.min(100, (u / a) * 100) + "%";
    $("calcblocks").innerHTML = Array.from(
      { length: n },
      () => '<span class="block">BB</span>',
    ).join("");
    $("calcMsg").textContent = x
      ? t(
          x +
            " additional hours needed. We can assess extra hours or lasting scope expansion.",
          "Horas adicionales necesarias: " +
            x +
            ". Podemos evaluar si conviene comprar horas o ampliar el alcance de forma permanente.",
        )
      : t(
          l + " hours remain for other approved improvements in this app.",
          "Saldo para otras mejoras aprobadas en esta aplicación: " + l + " h.",
        );
    $("minus").disabled = n <= 1;
    $("plus").disabled = n >= 8;
  }
  $("minus").onclick = () => {
    n--;
    calc();
  };
  $("plus").onclick = () => {
    n++;
    hours.max = Math.max(200, n * 40 + 80);
    calc();
  };
  hours.oninput = calc;
  calc();
  const tabs = [...root.querySelectorAll("[data-tab]")];
  function tab(i) {
    tabs.forEach((b, j) => {
      b.setAttribute("aria-selected", i === j);
      b.tabIndex = i === j ? 0 : -1;
      $("reuse" + j).classList.toggle("active", i === j);
    });
  }
  tabs.forEach((b, i) => {
    b.onclick = () => tab(i);
    b.onkeydown = (e) => {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const k =
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? 2
              : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
        tab(k);
        tabs[k].focus();
      }
    };
  });
  tab(0);
  const cases = [
    {
      title: t(
        "A single view of customers.",
        "Toda la información de tus clientes en un solo lugar.",
      ),
      text: t(
        "Give your sales team a consistent place to manage customer information and follow-ups, with centralized access and permissions.",
        "Tu equipo de ventas puede gestionar los datos de los clientes y darles seguimiento en un mismo lugar, con acceso y permisos centralizados.",
      ),
      apps: [
        [t("Access & permissions", "Acceso y permisos"), 1],
        [t("Sales & CRM", "Ventas y CRM"), 2],
      ],
    },
    {
      title: t(
        "Sales and stock work together.",
        "Ventas e inventario trabajan juntos.",
      ),
      text: t(
        "Add inventory visibility and connect it with sales. Both apps use the existing access capabilities; no duplicate access subscription.",
        "Consulta las existencias desde ventas. Ambas aplicaciones usan el acceso que ya tienes contratado, sin duplicar la suscripción.",
      ),
      apps: [
        [t("Access & permissions", "Acceso y permisos"), 1],
        [t("Sales & CRM", "Ventas y CRM"), 2],
        [t("Inventory", "Inventario"), 2],
      ],
    },
    {
      title: t(
        "Automate repetitive work.",
        "Automatiza las tareas repetitivas.",
      ),
      text: t(
        "Add an automation app to coordinate approved workflows, such as stock alerts and order processing, using capabilities exposed by existing apps.",
        "Agrega una aplicación que coordine procesos aprobados, como las alertas de inventario y la gestión de pedidos, con las funciones que ya ofrecen tus aplicaciones.",
      ),
      apps: [
        [t("Access & permissions", "Acceso y permisos"), 1],
        [t("Sales & CRM", "Ventas y CRM"), 2],
        [t("Inventory", "Inventario"), 2],
        [t("Workflow automation", "Automatización de procesos"), 2],
      ],
    },
  ];
  const stages = [...root.querySelectorAll("[data-case]")];
  function showCase(i) {
    let c = cases[i],
      sum = c.apps.reduce((a, b) => a + b[1], 0);
    stages.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    $("caseTitle").textContent = c.title;
    $("caseText").textContent = c.text;
    $("caseStats").textContent =
      c.apps.length +
      t(" apps · ", " aplicaciones · ") +
      sum +
      t(" BBs · ", " BB · ") +
      sum * 40 +
      t(
        " annual hours across app pools",
        " horas anuales distribuidas entre las aplicaciones",
      );
    $("caseApps").innerHTML = c.apps
      .map(
        (a) =>
          '<div class="caseapp">' +
          a[0] +
          "<span>" +
          a[1] +
          " BB" +
          (a[1] === 1 ? "" : t("s", "")) +
          " · " +
          a[1] * 40 +
          t("h", " h") +
          "</span></div>",
      )
      .join("");
  }
  stages.forEach((b, i) => (b.onclick = () => showCase(i)));
  showCase(0);

  return () => document.removeEventListener("keydown", onKeyDown);
}
