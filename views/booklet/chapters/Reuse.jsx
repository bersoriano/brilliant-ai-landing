import { useState } from "react";

export default function Reuse({ t }) {
  const [selected, setSelected] = useState(0);
  const [t1, t2, t3] = [0, 1, 2].map((index) => {
    const on = index === selected;
    return {
      on,
      selected: on,
      pick: () => setSelected(index),
      border: on ? "#0B1520" : "#DCE3E1",
      bg: on ? "#0B1520" : "#FFFFFF",
      color: on ? "#FFFFFF" : "#0B1520",
      num: on ? "#86C5C0" : "#246A65",
    };
  });
  function navigateTabs(event) {
    const next = { ArrowLeft: (selected + 2) % 3, ArrowRight: (selected + 1) % 3, Home: 0, End: 2 }[
      event.key
    ];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus();
  }

  return (
    <section
      className="chapter-body"
      style={{
        flex: "1",
        width: "100%",
        maxWidth: "1280px",
        margin: "0 auto",
        boxSizing: "border-box",
        padding: "72px clamp(20px, 4.5vw, 64px) 80px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
        <h1
          style={{
            margin: "0",
            fontSize: "clamp(40px, 4.4vw, 60px)",
            lineHeight: "1.04",
            letterSpacing: "-0.04em",
            fontWeight: "700",
            textWrap: "balance",
          }}
        >
          {t("Paga una sola vez", "Pay once")}{" "}
          <span style={{ color: "#246A65" }}>
            {t("por la misma función.", "for the same capability.")}
          </span>
        </h1>
        <p
          style={{
            margin: "0",
            maxWidth: "720px",
            fontSize: "19px",
            lineHeight: "1.55",
            color: "#3B4855",
            textWrap: "pretty",
          }}
        >
          {t(
            "En tu ecosistema, el primer paso es aprovechar lo que ya tienes. Revisamos las funciones disponibles antes de recomendar más BB.",
            "We start with what you already have. Before recommending more BBs, we review the capabilities available in your ecosystem.",
          )}
        </p>
      </div>
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          onKeyDown={navigateTabs}
          role={"tablist"}
          aria-label={t("Formas de aprovechar lo que tienes", "Ways to reuse what you have")}
          style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
        >
          <button
            type={"button"}
            role={"tab"}
            tabIndex={t1.selected ? 0 : -1}
            aria-selected={t1.selected}
            onClick={t1.pick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              minHeight: "48px",
              padding: "0 20px",
              border: "1px solid " + t1.border,
              borderRadius: "12px",
              background: t1.bg,
              color: t1.color,
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", fontWeight: "500", color: t1.num }}>
              {"01"}
            </span>
            {t("En una aplicación", "Within one app")}
          </button>
          <button
            type={"button"}
            role={"tab"}
            tabIndex={t2.selected ? 0 : -1}
            aria-selected={t2.selected}
            onClick={t2.pick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              minHeight: "48px",
              padding: "0 20px",
              border: "1px solid " + t2.border,
              borderRadius: "12px",
              background: t2.bg,
              color: t2.color,
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", fontWeight: "500", color: t2.num }}>
              {"02"}
            </span>
            {t("Entre tus aplicaciones", "Across your apps")}
          </button>
          <button
            type={"button"}
            role={"tab"}
            tabIndex={t3.selected ? 0 : -1}
            aria-selected={t3.selected}
            onClick={t3.pick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              minHeight: "48px",
              padding: "0 20px",
              border: "1px solid " + t3.border,
              borderRadius: "12px",
              background: t3.bg,
              color: t3.color,
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", fontWeight: "500", color: t3.num }}>
              {"03"}
            </span>
            {t("Experiencia por sector", "Industry experience")}
          </button>
        </div>
        <div
          role={"tabpanel"}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
            minHeight: "420px",
            padding: "clamp(24px, 3vw, 44px)",
            boxSizing: "border-box",
            border: "1px solid #DCE3E1",
            borderRadius: "24px",
            background: "#FFFFFF",
          }}
        >
          {t1.on && (
            <>
              <div
                className={"fan"}
                style={{
                  flex: "1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "8px 0",
                  borderRadius: "18px",
                  background: "#F7F9F9",
                }}
              >
                <div
                  style={{
                    flex: "0 1 300px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px 24px",
                    borderRadius: "18px",
                    background: "#0B1520",
                    color: "#FFFFFF",
                    boxShadow: "0 20px 40px -24px rgba(11,21,32,0.55)",
                  }}
                >
                  <svg
                    viewBox={"-17 -19 34 38"}
                    width={"38"}
                    height={"43"}
                    aria-hidden={"true"}
                    style={{ display: "block", flex: "none" }}
                  >
                    <polygon
                      points={"-16,-9 0,0 0,18 -16,9"}
                      fill={"#6FB3AD"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                    <polygon
                      points={"16,-9 0,0 0,18 16,9"}
                      fill={"#3F857F"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                    <polygon
                      points={"0,-18 16,-9 0,0 -16,-9"}
                      fill={"#B5E0DB"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "18px", fontWeight: "600" }}>
                      {t("Aplicación de CRM", "CRM app")}
                    </span>
                    <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
                      {"1 BB"}
                    </span>
                  </div>
                </div>
                <div
                  className={"conn"}
                  aria-hidden={"true"}
                  style={{ flex: "0 0 120px", alignSelf: "stretch", position: "relative" }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      width: "60px",
                      top: "calc(50% - 1px)",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "59px",
                      width: "2px",
                      top: "56px",
                      bottom: "56px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      top: "55px",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      top: "calc(50% - 1px)",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      bottom: "55px",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                </div>
                <div
                  style={{
                    flex: "0 1 340px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "24px 0",
                  }}
                >
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"m5 12 5 5 9-10"} />
                    </svg>
                    {t("Directorio de clientes", "Customer directory")}
                  </div>
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"m5 12 5 5 9-10"} />
                    </svg>
                    {t("Proceso de ventas", "Sales pipeline")}
                  </div>
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"m5 12 5 5 9-10"} />
                    </svg>
                    {t("Búsqueda de clientes", "Customer search")}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px 32px",
                  paddingTop: "24px",
                  borderTop: "1px solid #E6ECEA",
                }}
              >
                <p
                  style={{
                    flex: "1 1 420px",
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.55",
                    color: "#3B4855",
                  }}
                >
                  {t(
                    "Un BB contratado puede cubrir varias funciones de una misma aplicación si el alcance y la capacidad lo permiten.",
                    "One subscribed BB can support several features in the same app when scope and capacity allow.",
                  )}
                </p>
                <span
                  className={"mono"}
                  style={{
                    flex: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    background: "#E1F0EE",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#1A4F4B",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2.25"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                  {t("Sin suscripción adicional", "No additional subscription")}
                </span>
              </div>
            </>
          )}
          {t2.on && (
            <>
              <div
                className={"fan"}
                style={{
                  flex: "1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "8px 0",
                  borderRadius: "18px",
                  background: "#F7F9F9",
                }}
              >
                <div
                  style={{
                    flex: "0 1 300px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px 24px",
                    borderRadius: "18px",
                    background: "#0B1520",
                    color: "#FFFFFF",
                    boxShadow: "0 20px 40px -24px rgba(11,21,32,0.55)",
                  }}
                >
                  <svg
                    viewBox={"-17 -19 34 38"}
                    width={"38"}
                    height={"43"}
                    aria-hidden={"true"}
                    style={{ display: "block", flex: "none" }}
                  >
                    <polygon
                      points={"-16,-9 0,0 0,18 -16,9"}
                      fill={"#6FB3AD"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                    <polygon
                      points={"16,-9 0,0 0,18 16,9"}
                      fill={"#3F857F"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                    <polygon
                      points={"0,-18 16,-9 0,0 -16,-9"}
                      fill={"#B5E0DB"}
                      stroke={"#DDF1EE"}
                      strokeWidth={"1"}
                      strokeLinejoin={"round"}
                    />
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "18px", fontWeight: "600" }}>
                      {t("Aplicación de acceso", "Access app")}
                    </span>
                    <span style={{ fontSize: "14px", color: "#A9B6C1" }}>
                      {t("Inicio de sesión y permisos", "Sign-in and permissions")}
                    </span>
                    <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
                      {"1 BB"}
                    </span>
                  </div>
                </div>
                <div
                  className={"conn"}
                  aria-hidden={"true"}
                  style={{ flex: "0 0 120px", alignSelf: "stretch", position: "relative" }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      width: "60px",
                      top: "calc(50% - 1px)",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "59px",
                      width: "2px",
                      top: "56px",
                      bottom: "56px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      top: "55px",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      top: "calc(50% - 1px)",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "60px",
                      right: "4px",
                      bottom: "55px",
                      height: "2px",
                      background: "#8FB8B3",
                    }}
                  />
                </div>
                <div
                  style={{
                    flex: "0 1 340px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "24px 0",
                  }}
                >
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <circle cx={"9"} cy={"8"} r={"3.5"} />
                      <path d={"M2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6"} />
                      <path d={"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c1.9.8 3.2 2.9 3.5 5.7"} />
                    </svg>
                    {t("Aplicación de CRM", "CRM app")}
                  </div>
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"} />
                      <path d={"m4 7.5 8 4.5 8-4.5M12 12v9"} />
                    </svg>
                    {t("Aplicación de inventario", "Inventory app")}
                  </div>
                  <div
                    style={{
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "0 20px",
                      boxSizing: "border-box",
                      border: "1px solid #DCE3E1",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: "600",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"20"}
                      height={"20"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#246A65"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17H3z"} />
                      <path d={"M7 17h1M11 17h1M15 17h1"} />
                    </svg>
                    {t("Aplicación de producción", "Production app")}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px 32px",
                  paddingTop: "24px",
                  borderTop: "1px solid #E6ECEA",
                }}
              >
                <p
                  style={{
                    flex: "1 1 420px",
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.55",
                    color: "#3B4855",
                  }}
                >
                  {t(
                    "Cada aplicación puede usar las funciones que otra le ofrece a través de sus conexiones. Los BB permanecen dentro de la aplicación a la que pertenecen.",
                    "Each app can use capabilities another app shares through its connections. BBs stay with the app they belong to.",
                  )}
                </p>
                <span
                  className={"mono"}
                  style={{
                    flex: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    background: "#E1F0EE",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#1A4F4B",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2.25"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                  {t("Sin duplicar la suscripción", "No duplicate subscription")}
                </span>
              </div>
            </>
          )}
          {t3.on && (
            <>
              <div
                style={{
                  flex: "1",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "28px",
                    borderRadius: "18px",
                    background: "#F7F9F9",
                    border: "1px solid #E6ECEA",
                  }}
                >
                  <span
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      background: "#0B1520",
                      color: "#86C5C0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"24"}
                      height={"24"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"M3 21h18M5 21V10M10 21V10M14 21V10M19 21V10"} />
                      <path d={"M2.5 10 12 4l9.5 6h-19z"} />
                    </svg>
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontSize: "22px",
                      fontWeight: "600",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t("Finanzas", "Finance")}
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                    {t(
                      "Experiencia con sistemas financieros, procesos seguros y operaciones de negocio complejas.",
                      "Experience with financial systems, secure processes, and complex business operations.",
                    )}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "28px",
                    borderRadius: "18px",
                    background: "#F7F9F9",
                    border: "1px solid #E6ECEA",
                  }}
                >
                  <span
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      background: "#0B1520",
                      color: "#86C5C0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"24"}
                      height={"24"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"M20.4 12.6 12 21l-8.4-8.4A5 5 0 0 1 12 6a5 5 0 0 1 8.4 6.6z"} />
                      <path d={"M3.5 12h4l2-3 3 6 2-3h6"} />
                    </svg>
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontSize: "22px",
                      fontWeight: "600",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t("Salud", "Healthcare")}
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                    {t(
                      "Experiencia con información sensible, procesos de atención y herramientas digitales.",
                      "Experience with sensitive information, care workflows, and digital tools.",
                    )}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    padding: "28px",
                    borderRadius: "18px",
                    background: "#F7F9F9",
                    border: "1px solid #E6ECEA",
                  }}
                >
                  <span
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      background: "#0B1520",
                      color: "#86C5C0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"24"}
                      height={"24"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.75"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17H3z"} />
                      <path d={"M7 17h1M11 17h1M15 17h1"} />
                    </svg>
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontSize: "22px",
                      fontWeight: "600",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t("Producción", "Production")}
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                    {t(
                      "Experiencia con procesos operativos, inventarios y sistemas empresariales conectados.",
                      "Experience with production workflows, inventory, and connected business systems.",
                    )}
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px 32px",
                  paddingTop: "24px",
                  borderTop: "1px solid #E6ECEA",
                }}
              >
                <p
                  style={{
                    flex: "1 1 420px",
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.55",
                    color: "#3B4855",
                  }}
                >
                  {t(
                    "Nuestra experiencia con clientes de estos sectores nos ayuda a entender tu negocio y diseñar una solución que responda a tus necesidades.",
                    "Our experience in these sectors helps us understand your business and design a solution that fits.",
                  )}
                </p>
                <span
                  className={"mono"}
                  style={{
                    flex: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    background: "#E1F0EE",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#1A4F4B",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2.25"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                  {t("Experiencia en tu sector", "Experience in your industry")}
                </span>
              </div>
            </>
          )}
        </div>
      </section>
      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
          padding: "24px 28px",
          borderRadius: "18px",
          background: "#0B1520",
          color: "#C9D0D6",
        }}
      >
        <svg
          aria-hidden={"true"}
          width={"22"}
          height={"22"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"#86C5C0"}
          strokeWidth={"1.75"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          style={{ flex: "none", marginTop: "2px" }}
        >
          <path d={"M9 15 15 9"} />
          <path d={"M11 6.5 12.6 5a4 4 0 0 1 5.7 5.7L16.8 12.3"} />
          <path d={"M13 17.5 11.4 19a4 4 0 0 1-5.7-5.7L7.2 11.7"} />
        </svg>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6" }}>
          {t(
            "Dentro de una aplicación, puedes reutilizar las funciones cubiertas sin otra suscripción. Entre tus aplicaciones tampoco se duplica la suscripción. Brilliant aporta experiencia en finanzas, salud y producción.",
            "Covered features can be reused within an app and across your ecosystem under the same subscription. Brilliant brings experience in finance, healthcare, and production.",
          )}
        </p>
      </div>
    </section>
  );
}
