import { useState } from "react";
const tealCube = { top: "#B5E0DB", left: "#6FB3AD", right: "#3F857F", stroke: "#DDF1EE" };
const sandCube = { top: "#F5E3BA", left: "#E2C48A", right: "#B48D45", stroke: "#FBF1DA" };
export default function Growth({ t }) {
  const [selected, setSelected] = useState(1);
  const [s1, s2, s3] = [1, 2, 3].map((index) => ({
    pressed: selected === index,
    pick: () => setSelected(index),
    border: selected === index ? "#246A65" : "#DCE3E1",
    bg: selected === index ? "#F1F8F7" : "#FFFFFF",
    bar: index <= selected ? "#246A65" : "#DCE3E1",
  }));
  const applications = [
    [t("Acceso y permisos", "Access and permissions"), 1, 1, "#2E6F6A"],
    [t("Ventas y CRM", "Sales and CRM"), 2, 1, "#4E9C96"],
    [t("Inventario", "Inventory"), 2, 2, "#86C5C0"],
    [t("Automatización de procesos", "Workflow automation"), 2, 3, "#E2C48A"],
  ];
  const rows = applications
    .filter(([, , firstStage]) => firstStage <= selected)
    .map(([name, blocks, firstStage, swatch]) => {
      const isNew = firstStage > 1 && firstStage === selected;
      const hours = blocks * 40;
      return {
        name,
        swatch,
        hours,
        blocks,
        cubes: Array(blocks).fill(isNew ? sandCube : tealCube),
        meta: blocks + " BB · " + hours + " h",
        metaColor: isNew ? "#E2C48A" : "#A9B6C1",
        border: isNew ? "rgba(226,196,138,.55)" : "#1F2D3B",
      };
    });
  const captions = [
    [
      t("Toda la información de tus clientes en un solo lugar.", "A single view of your customers."),
      t(
        "Tu equipo de ventas puede gestionar los datos de los clientes y darles seguimiento en un mismo lugar, con acceso y permisos centralizados.",
        "Your sales team can manage customer information and follow-ups in one place, with centralized access and permissions.",
      ),
    ],
    [
      t("Ventas e inventario trabajan juntos.", "Sales and inventory work together."),
      t(
        "Consulta las existencias desde ventas. Ambas aplicaciones usan el acceso que ya tienes contratado, sin duplicar la suscripción.",
        "Check stock from sales. Both apps use your existing access capabilities under the same subscription.",
      ),
    ],
    [
      t("Automatiza las tareas repetitivas.", "Automate repetitive work."),
      t(
        "Agrega una aplicación que coordine procesos aprobados, como las alertas de inventario y la gestión de pedidos, con las funciones que ya ofrecen tus aplicaciones.",
        "Add an app to coordinate approved workflows, such as stock alerts and order processing, using capabilities your apps already offer.",
      ),
    ],
  ];
  const blocks = rows.reduce((sum, app) => sum + app.blocks, 0);
  const stage = {
    title: captions[selected - 1][0],
    desc: captions[selected - 1][1],
    apps: rows.length,
    bb: blocks,
    hours: blocks * 40,
    distLabel: t("Horas anuales por aplicación", "Annual hours by app"),
  };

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
          {t("De una necesidad puntual a una", "From one business need to a")}{" "}
          <span style={{ color: "#246A65" }}>{t("operación conectada.", "connected operation.")}</span>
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
            "Imagina una distribuidora en crecimiento que quiere modernizarse sin reemplazar todo al mismo tiempo. Explora cómo podría hacerlo por etapas.",
            "Imagine a growing distributor that wants to modernize without replacing everything at once. Explore how it could expand in stages.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Etapas de crecimiento", "Growth stages")}
        style={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <div
          role={"group"}
          aria-label={t("Elige una etapa", "Choose a stage")}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: "12px",
          }}
        >
          <button
            type={"button"}
            aria-pressed={s1.pressed}
            onClick={s1.pick}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "6px",
              padding: "0 22px 20px",
              boxSizing: "border-box",
              border: "1.5px solid " + s1.border,
              borderRadius: "16px",
              background: s1.bg,
              color: "#0B1520",
              fontFamily: "inherit",
              textAlign: "left",
              cursor: "pointer",
              overflow: "hidden",
            }}
          >
            <span
              aria-hidden={"true"}
              style={{ alignSelf: "stretch", height: "4px", margin: "0 -22px 14px", background: s1.bar }}
            />
            <span
              className={"mono"}
              style={{
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#246A65",
              }}
            >
              {t("Etapa 01", "Stage 01")}
            </span>
            <span style={{ fontSize: "19px", fontWeight: "600", letterSpacing: "-0.01em" }}>
              {t("Organiza tus ventas", "Organize sales")}
            </span>
            <span style={{ fontSize: "14px", color: "#5B6874" }}>
              {t("Ventas y acceso", "Sales and access")}
            </span>
          </button>
          <button
            type={"button"}
            aria-pressed={s2.pressed}
            onClick={s2.pick}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "6px",
              padding: "0 22px 20px",
              boxSizing: "border-box",
              border: "1.5px solid " + s2.border,
              borderRadius: "16px",
              background: s2.bg,
              color: "#0B1520",
              fontFamily: "inherit",
              textAlign: "left",
              cursor: "pointer",
              overflow: "hidden",
            }}
          >
            <span
              aria-hidden={"true"}
              style={{ alignSelf: "stretch", height: "4px", margin: "0 -22px 14px", background: s2.bar }}
            />
            <span
              className={"mono"}
              style={{
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#246A65",
              }}
            >
              {t("Etapa 02", "Stage 02")}
            </span>
            <span style={{ fontSize: "19px", fontWeight: "600", letterSpacing: "-0.01em" }}>
              {t("Conecta la operación", "Connect operations")}
            </span>
            <span style={{ fontSize: "14px", color: "#5B6874" }}>
              {t("Agrega inventario", "Add inventory")}
            </span>
          </button>
          <button
            type={"button"}
            aria-pressed={s3.pressed}
            onClick={s3.pick}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "6px",
              padding: "0 22px 20px",
              boxSizing: "border-box",
              border: "1.5px solid " + s3.border,
              borderRadius: "16px",
              background: s3.bg,
              color: "#0B1520",
              fontFamily: "inherit",
              textAlign: "left",
              cursor: "pointer",
              overflow: "hidden",
            }}
          >
            <span
              aria-hidden={"true"}
              style={{ alignSelf: "stretch", height: "4px", margin: "0 -22px 14px", background: s3.bar }}
            />
            <span
              className={"mono"}
              style={{
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#246A65",
              }}
            >
              {t("Etapa 03", "Stage 03")}
            </span>
            <span style={{ fontSize: "19px", fontWeight: "600", letterSpacing: "-0.01em" }}>
              {t("Agiliza el trabajo", "Streamline work")}
            </span>
            <span style={{ fontSize: "14px", color: "#5B6874" }}>
              {t("Agrega automatización", "Add automation")}
            </span>
          </button>
        </div>
        <div
          aria-live={"polite"}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "32px 48px",
            padding: "clamp(24px, 3vw, 44px)",
            boxSizing: "border-box",
            borderRadius: "24px",
            background: "#0B1520",
            color: "#FFFFFF",
            boxShadow: "0 24px 48px -28px rgba(11,21,32,0.5)",
          }}
        >
          <div
            style={{
              flex: "1 1 380px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <span
              className={"mono"}
              style={{
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#86C5C0",
              }}
            >
              {t("Ecosistema de ejemplo", "Example ecosystem")}
            </span>
            <h2
              style={{
                margin: "0",
                fontSize: "30px",
                lineHeight: "1.18",
                fontWeight: "600",
                letterSpacing: "-0.025em",
                textWrap: "balance",
              }}
            >
              {stage.title}
            </h2>
            <p
              style={{
                margin: "0",
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#C9D0D6",
                textWrap: "pretty",
              }}
            >
              {stage.desc}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "auto",
                paddingTop: "16px",
              }}
            >
              <div
                style={{
                  flex: "1 1 100px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "14px 16px",
                  borderRadius: "14px",
                  background: "#13212F",
                  border: "1px solid #1F2D3B",
                }}
              >
                <span style={{ fontSize: "32px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                  {stage.apps}
                </span>
                <span style={{ fontSize: "14px", color: "#A9B6C1" }}>{t("aplicaciones", "apps")}</span>
              </div>
              <div
                style={{
                  flex: "1 1 100px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "14px 16px",
                  borderRadius: "14px",
                  background: "#13212F",
                  border: "1px solid #1F2D3B",
                }}
              >
                <span style={{ fontSize: "32px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                  {stage.bb}
                </span>
                <span style={{ fontSize: "14px", color: "#A9B6C1" }}>{"BB"}</span>
              </div>
              <div
                style={{
                  flex: "1 1 100px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "14px 16px",
                  borderRadius: "14px",
                  background: "#13212F",
                  border: "1px solid #1F2D3B",
                }}
              >
                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "700",
                    letterSpacing: "-0.03em",
                    color: "#86C5C0",
                  }}
                >
                  {stage.hours} {"h"}
                </span>
                <span style={{ fontSize: "14px", color: "#A9B6C1" }}>
                  {t("horas anuales", "annual hours")}
                </span>
              </div>
            </div>
          </div>
          <div
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", minHeight: "290px" }}>
              {rows.map((r, index) => (
                <div
                  key={r.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    minHeight: "64px",
                    padding: "10px 16px",
                    boxSizing: "border-box",
                    borderRadius: "14px",
                    background: "#13212F",
                    border: "1px solid " + r.border,
                  }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      flex: "none",
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: r.swatch,
                    }}
                  />
                  <span style={{ flex: "1 1 auto", minWidth: "0", fontSize: "16px", fontWeight: "600" }}>
                    {r.name}
                  </span>
                  <span aria-hidden={"true"} style={{ display: "flex", gap: "2px" }}>
                    {r.cubes.map((c, index) => (
                      <svg
                        key={index}
                        viewBox={"-17 -19 34 38"}
                        width={"24"}
                        height={"27"}
                        style={{ display: "block" }}
                      >
                        <polygon
                          points={"-16,-9 0,0 0,18 -16,9"}
                          fill={c.left}
                          stroke={c.stroke}
                          strokeWidth={"1"}
                          strokeLinejoin={"round"}
                        />
                        <polygon
                          points={"16,-9 0,0 0,18 16,9"}
                          fill={c.right}
                          stroke={c.stroke}
                          strokeWidth={"1"}
                          strokeLinejoin={"round"}
                        />
                        <polygon
                          points={"0,-18 16,-9 0,0 -16,-9"}
                          fill={c.top}
                          stroke={c.stroke}
                          strokeWidth={"1"}
                          strokeLinejoin={"round"}
                        />
                      </svg>
                    ))}
                  </span>
                  <span
                    className={"mono"}
                    style={{
                      flex: "none",
                      minWidth: "104px",
                      textAlign: "right",
                      fontSize: "13px",
                      color: r.metaColor,
                    }}
                  >
                    {r.meta}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                role={"img"}
                aria-label={stage.distLabel}
                style={{ display: "flex", gap: "3px", height: "14px" }}
              >
                {rows.map((r, index) => (
                  <span
                    key={r.name}
                    style={{ flex: r.hours + " 1 0", borderRadius: "4px", background: r.swatch }}
                  />
                ))}
              </div>
              <span style={{ fontSize: "14px", color: "#A9B6C1" }}>
                {stage.hours}{" "}
                {t("horas anuales distribuidas entre las aplicaciones", "annual hours across the apps")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "12px 16px",
          padding: "20px 24px",
          borderRadius: "16px",
          background: "#E1F0EE",
          color: "#1A4F4B",
        }}
      >
        <svg
          aria-hidden={"true"}
          width={"22"}
          height={"22"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.75"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          style={{ flex: "none" }}
        >
          <path d={"M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z"} />
          <path d={"m9 12 2 2 4-4"} />
        </svg>
        <p style={{ flex: "1 1 400px", margin: "0", fontSize: "16px", lineHeight: "1.55" }}>
          <b>{t("Conserva lo que ya funciona.", "Keep what already works.")}</b>{" "}
          {t(
            "Las aplicaciones nuevas pueden usar la aplicación de acceso y otras funciones disponibles sin duplicar suscripciones.",
            "New apps can use the access app and other available capabilities without duplicating subscriptions.",
          )}
        </p>
      </div>
    </section>
  );
}
