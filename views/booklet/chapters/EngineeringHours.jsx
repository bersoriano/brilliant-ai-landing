import { useState } from "react";

export default function EngineeringHours({ t }) {
  const [bb, setBlocks] = useState(3);
  const [hours, setHours] = useState(95);
  const capacity = bb * 40;
  const used = Math.min(hours, capacity);
  const avail = capacity - used;
  const missing = hours - used;
  const cubes = Array.from({ length: bb }, (_, index) => index);
  const segs = cubes.map((index) => ({
    label: "BB " + (index + 1),
    pct: Math.max(0, Math.min(100, (hours - index * 40) * 2.5)),
    grow: 40,
  }));
  const showMissing = missing > 0;
  const noMissing = !showMissing;
  const rightLabel = showMissing
    ? missing + t(" h adicionales necesarias", " extra hours needed")
    : avail + t(" h disponibles", " h available");
  const rightColor = showMissing ? "#E2C48A" : "#86C5C0";
  const missBg = showMissing ? "rgba(226,196,138,.14)" : "#13212F";
  const missBorder = showMissing ? "rgba(226,196,138,.4)" : "#1F2D3B";
  const missColor = showMissing ? "#E2C48A" : "#FFFFFF";
  const minDisabled = bb <= 1;
  const maxDisabled = bb >= 8;
  const dec = () => setBlocks((n) => Math.max(1, n - 1));
  const inc = () => setBlocks((n) => Math.min(8, n + 1));
  const onHours = (event) => setHours(Number(event.target.value));
  const maxHours = Math.max(200, capacity + 80, hours);

  const [tick1, tick2, tick3] = [1, 2, 3].map((i) => (maxHours * i) / 4);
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
        gap: "48px",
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
          {t("Mejora lo que tienes", "Improve what you have")}{" "}
          <span style={{ color: "#246A65" }}>{t("sin empezar de cero.", "without starting over.")}</span>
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
            "Cada BB aporta 40 horas anuales de ingeniería a su aplicación. Explora cómo se usan esas horas en una aplicación de ejemplo.",
            "Each BB contributes 40 annual engineering hours to its app. Explore how those hours work in a sample app.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Calculadora de horas", "Engineering hours calculator")}
        style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "stretch" }}
      >
        <div
          style={{
            flex: "1 1 440px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            padding: "32px",
            boxSizing: "border-box",
            border: "1px solid #DCE3E1",
            borderRadius: "24px",
            background: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              <span
                className={"mono"}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#0B1520",
                  color: "#86C5C0",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                {"1"}
              </span>
              {t("Elige cuántos BB contratas", "Choose how many BBs to subscribe to")}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "4px",
                  border: "1px solid #DCE3E1",
                  borderRadius: "14px",
                  background: "#F7F9F9",
                }}
              >
                <button
                  type={"button"}
                  aria-label={t("Quitar un BB", "Remove one BB")}
                  onClick={dec}
                  disabled={minDisabled}
                  style={{
                    width: "44px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    borderRadius: "10px",
                    background: "#FFFFFF",
                    color: "#0B1520",
                    boxShadow: "0 1px 2px rgba(11,21,32,0.12)",
                    cursor: "pointer",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"18"}
                    height={"18"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2.25"}
                    strokeLinecap={"round"}
                  >
                    <path d={"M5 12h14"} />
                  </svg>
                </button>
                <output
                  aria-live={"polite"}
                  style={{
                    minWidth: "56px",
                    textAlign: "center",
                    fontSize: "28px",
                    fontWeight: "700",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {bb}
                </output>
                <button
                  type={"button"}
                  aria-label={t("Agregar un BB", "Add one BB")}
                  onClick={inc}
                  disabled={maxDisabled}
                  style={{
                    width: "44px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    borderRadius: "10px",
                    background: "#0B1520",
                    color: "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"18"}
                    height={"18"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2.25"}
                    strokeLinecap={"round"}
                  >
                    <path d={"M12 5v14M5 12h14"} />
                  </svg>
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "#3B4855" }}>
                  {"Brilliant Blocks"}
                </span>
                <div
                  aria-hidden={"true"}
                  style={{ display: "flex", gap: "6px", minHeight: "38px", alignItems: "center" }}
                >
                  {cubes.map((c, index) => (
                    <svg
                      key={index}
                      viewBox={"-17 -19 34 38"}
                      width={"32"}
                      height={"36"}
                      style={{ display: "block" }}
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
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ height: "1px", background: "#E6ECEA" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h2
              style={{
                margin: "0",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              <span
                className={"mono"}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#0B1520",
                  color: "#86C5C0",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                {"2"}
              </span>
              {t("Estima las horas de trabajo aprobado", "Estimate hours for approved work")}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <label
                htmlFor={"horas-usadas"}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "12px",
                  fontSize: "15px",
                  color: "#3B4855",
                }}
              >
                {t("Horas de ingeniería utilizadas:", "Engineering hours used:")}
                <span
                  className={"mono"}
                  style={{ fontSize: "18px", fontWeight: "600", color: "#0B1520" }}
                >
                  {hours} {"h"}
                </span>
              </label>
              <input
                id={"horas-usadas"}
                type={"range"}
                min={"0"}
                max={maxHours}
                step={"5"}
                value={hours}
                onChange={onHours}
                style={{
                  width: "100%",
                  height: "44px",
                  margin: "0",
                  accentColor: "#246A65",
                  cursor: "pointer",
                }}
              />
              <div
                className={"mono"}
                aria-hidden={"true"}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "12px",
                  color: "#5B6874",
                }}
              >
                <span>{"0 h"}</span>
                <span>{tick1}</span>
                <span>{tick2}</span>
                <span>{tick3}</span>
                <span>
                  {maxHours} {"h"}
                </span>
              </div>
            </div>
            <p
              style={{
                margin: "0",
                fontSize: "15px",
                lineHeight: "1.55",
                color: "#5B6874",
                textWrap: "pretty",
              }}
            >
              {t(
                "Prueba cuántas horas dedicarías al mantenimiento de rutina, una función nueva, un proceso o una integración. Todas se toman del saldo de esa aplicación.",
                "Try allocating hours to routine maintenance, a new feature, a workflow, or an integration. Each draws from this app’s balance.",
              )}
            </p>
          </div>
        </div>
        <div
          aria-live={"polite"}
          style={{
            flex: "1 1 520px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            padding: "32px",
            boxSizing: "border-box",
            borderRadius: "24px",
            background: "#0B1520",
            color: "#FFFFFF",
            boxShadow: "0 24px 48px -28px rgba(11,21,32,0.5)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "12px 24px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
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
                {t("Horas anuales de la aplicación", "Annual hours for this app")}
              </span>
              <span
                style={{
                  fontSize: "64px",
                  lineHeight: "1",
                  fontWeight: "700",
                  letterSpacing: "-0.045em",
                }}
              >
                {capacity} {"h"}
              </span>
            </div>
            <span style={{ fontSize: "15px", color: "#A9B6C1", paddingBottom: "6px" }}>
              {t("Horas de ingeniería sénior", "Senior engineering hours")}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", gap: "6px", alignItems: "flex-start" }}>
              {segs.map((s, index) => (
                <div
                  key={index}
                  style={{
                    flex: s.grow + " 1 0",
                    minWidth: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      height: "44px",
                      borderRadius: "10px",
                      background: "#1C2D3D",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ width: s.pct + "%", height: "100%", background: "#86C5C0" }} />
                  </div>
                  <span className={"mono"} style={{ fontSize: "12px", color: "#A9B6C1" }}>
                    {s.label}
                  </span>
                </div>
              ))}
              {showMissing && (
                <>
                  <div
                    style={{
                      flex: missing + " 1 0",
                      minWidth: "0",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        height: "44px",
                        borderRadius: "10px",
                        background: "repeating-linear-gradient(135deg, #E2C48A 0 6px, #C9A665 6px 12px)",
                      }}
                    />
                    <span className={"mono"} style={{ fontSize: "12px", color: "#E2C48A" }}>
                      {"+"}
                      {missing} {"h"}
                    </span>
                  </div>
                </>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "8px",
                fontSize: "14px",
                color: "#C9D0D6",
              }}
            >
              <span>
                {used} {t("h utilizadas", "h used")}
              </span>
              <span style={{ color: rightColor }}>{rightLabel}</span>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(130px, 100%), 1fr))",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                padding: "16px 18px",
                borderRadius: "14px",
                background: "#13212F",
                border: "1px solid #1F2D3B",
              }}
            >
              <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                {used}
              </span>
              <span style={{ fontSize: "14px", color: "#A9B6C1" }}>
                {t("Horas utilizadas", "Hours used")}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                padding: "16px 18px",
                borderRadius: "14px",
                background: "#13212F",
                border: "1px solid #1F2D3B",
              }}
            >
              <span
                style={{
                  fontSize: "30px",
                  fontWeight: "700",
                  letterSpacing: "-0.03em",
                  color: "#86C5C0",
                }}
              >
                {avail}
              </span>
              <span style={{ fontSize: "14px", color: "#A9B6C1" }}>{t("Disponibles", "Available")}</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                padding: "16px 18px",
                borderRadius: "14px",
                background: missBg,
                border: "1px solid " + missBorder,
              }}
            >
              <span
                style={{
                  fontSize: "30px",
                  fontWeight: "700",
                  letterSpacing: "-0.03em",
                  color: missColor,
                }}
              >
                {missing}
              </span>
              <span style={{ fontSize: "14px", color: "#A9B6C1" }}>
                {t("Horas faltantes", "Extra hours needed")}
              </span>
            </div>
          </div>
          {noMissing && (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 18px",
                  borderRadius: "12px",
                  background: "rgba(134,197,192,0.12)",
                  color: "#CFEAE7",
                  fontSize: "15px",
                  lineHeight: "1.5",
                }}
              >
                <svg
                  aria-hidden={"true"}
                  width={"20"}
                  height={"20"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#86C5C0"}
                  strokeWidth={"2"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ flex: "none" }}
                >
                  <path d={"m5 12 5 5 9-10"} />
                </svg>
                <span>
                  {t(
                    "Saldo para otras mejoras aprobadas en esta aplicación:",
                    "Hours remaining for other approved improvements in this app:",
                  )}{" "}
                  <b style={{ color: "#FFFFFF" }}>
                    {avail} {"h"}
                  </b>
                  {"."}
                </span>
              </div>
            </>
          )}
          {showMissing && (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 18px",
                  borderRadius: "12px",
                  background: "rgba(226,196,138,0.14)",
                  color: "#F3E3C2",
                  fontSize: "15px",
                  lineHeight: "1.5",
                }}
              >
                <svg
                  aria-hidden={"true"}
                  width={"20"}
                  height={"20"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#E2C48A"}
                  strokeWidth={"2"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ flex: "none" }}
                >
                  <circle cx={"12"} cy={"12"} r={"9"} />
                  <path d={"M12 7.5v5.5M12 16.5h.01"} />
                </svg>
                <span>
                  {t("Horas adicionales necesarias:", "Extra hours needed:")}{" "}
                  <b style={{ color: "#FFFFFF" }}>{missing}</b>
                  {t(
                    ". Podemos evaluar si conviene comprar horas o ampliar el alcance de forma permanente.",
                    ". We can discuss buying extra hours or expanding the scope permanently.",
                  )}
                </span>
              </div>
            </>
          )}
        </div>
      </section>
      <section
        aria-label={t("Cómo funcionan las horas", "How engineering hours work")}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#E1F0EE",
              color: "#246A65",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} />
              <path d={"M3 10h18M8 3v4M16 3v4"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
              {t("Se renuevan cada año", "Hours renew annually")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Las horas sin usar vencen al cierre del periodo anual y no se acumulan para el siguiente.",
                "Unused hours expire at the end of the annual term.",
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#E1F0EE",
              color: "#246A65",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            >
              <path d={"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"} />
              <path d={"m4 7.5 8 4.5 8-4.5M12 12v9"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
              {t("Un saldo por aplicación", "One balance per app")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Las horas se usan en la aplicación que las generó. No se transfieren entre aplicaciones ni clientes. Puedes comprar horas adicionales cuando las necesites.",
                "Hours stay with the app that earned them. You can purchase additional hours when needed.",
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#E1F0EE",
              color: "#246A65",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            >
              <path d={"M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z"} />
              <path d={"m9 12 2 2 4-4"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
              {t("Qué cubre el mantenimiento", "What maintenance covers")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "El mantenimiento de rutina consume horas de ingeniería de tu aplicación. Las actualizaciones de seguridad y las correcciones de fallas atribuibles a Brilliant no consumen esas horas.",
                "Routine maintenance uses your app’s engineering hours. Security updates and fixes for defects attributable to Brilliant are covered separately.",
              )}
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
