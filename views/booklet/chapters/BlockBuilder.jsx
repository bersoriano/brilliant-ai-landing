import { useState } from "react";
const selectedResource = {
  top: "#B5E0DB",
  left: "#6FB3AD",
  right: "#3F857F",
  stroke: "#DDF1EE",
  dash: "0",
  lead: "#246A65",
  text: "#0B1520",
  weight: "600",
  cardBorder: "#246A65",
  cardBg: "#F1F8F7",
  iconBg: "#246A65",
  iconColor: "#FFFFFF",
  checkBorder: "#246A65",
  checkBg: "#246A65",
  checkOpacity: "1",
};
const availableResource = {
  top: "#FFFFFF",
  left: "#EEF3F2",
  right: "#DDE6E4",
  stroke: "#AFC0BD",
  dash: "5 4",
  lead: "#AFC0BD",
  text: "#5B6874",
  weight: "400",
  cardBorder: "#DCE3E1",
  cardBg: "#FFFFFF",
  iconBg: "#EDF1F0",
  iconColor: "#3B4855",
  checkBorder: "#C3D0CD",
  checkBg: "#FFFFFF",
  checkOpacity: "0",
};
export default function BlockBuilder({ t }) {
  const [selected, setSelected] = useState(["ui", "api"]);
  const names = {
    ui: t("Interfaz de usuario", "User interface"),
    api: "API",
    data: t("Datos", "Data"),
    eng: t("Ingeniería", "Engineering"),
  };
  function resource(key) {
    const pressed = selected.includes(key);
    function toggle() {
      setSelected((previous) => {
        if (!previous.includes(key)) return [...previous, key];
        return previous.length === 1 ? previous : previous.filter((item) => item !== key);
      });
    }
    return { ...(pressed ? selectedResource : availableResource), pressed, toggle };
  }
  const [ui, api, data, eng] = Object.keys(names).map(resource);
  const combo = Object.keys(names)
    .filter((key) => selected.includes(key))
    .map((key) => names[key])
    .join(" + ");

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
          {t("¿Qué es un", "What is a")} <span style={{ color: "#246A65" }}>{"Brilliant Block?"}</span>
        </h1>
        <p
          style={{
            margin: "0",
            maxWidth: "740px",
            fontSize: "19px",
            lineHeight: "1.55",
            color: "#3B4855",
            textWrap: "pretty",
          }}
        >
          {t(
            "Un Brilliant Block (BB) combina recursos de software administrado y horas de ingeniería para el uso continuo de una aplicación. Selecciona los recursos que podría necesitar una función de ejemplo.",
            "A Brilliant Block (BB) combines managed software resources and engineering hours to keep an app running. Select the resources a sample feature might need.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Arma un Brilliant Block", "Build a Brilliant Block")}
        style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "stretch" }}
      >
        <div
          style={{
            flex: "1 1 440px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            padding: "32px",
            boxSizing: "border-box",
            border: "1px solid #DCE3E1",
            borderRadius: "24px",
            background: "#FFFFFF",
          }}
        >
          <span
            className={"mono"}
            style={{
              alignSelf: "flex-start",
              padding: "6px 12px",
              borderRadius: "999px",
              background: "#0B1520",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.08em",
              color: "#86C5C0",
            }}
          >
            {"1 BB"}
          </span>
          <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div className="booklet-illustration" style={{ width: "100%", maxWidth: "460px" }}>
              <svg
                viewBox={"-122 -260.6 476 422.6"}
                role={"img"}
                aria-label={t(
                  "Un Brilliant Block separado en sus cuatro recursos: interfaz de usuario, API, datos e ingeniería",
                  "A Brilliant Block shown as four resources: user interface, API, data, and engineering",
                )}
                style={{ display: "block", width: "100%", height: "auto" }}
              >
                <ellipse cx={"0"} cy={"134.0"} rx={"116"} ry={"20"} fill={"#0B1520"} opacity={"0.07"} />
                <polygon
                  points={"-110,26.6 0,90.6 0,128.0 -110,64.0"}
                  fill={eng.left}
                  stroke={eng.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={eng.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"110,26.6 0,90.6 0,128.0 110,64.0"}
                  fill={eng.right}
                  stroke={eng.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={eng.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-37.4 110,26.6 0,90.6 -110,26.6"}
                  fill={eng.top}
                  stroke={eng.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={eng.dash}
                  strokeLinejoin={"round"}
                />
                <line
                  x1={"120"}
                  y1={"45.3"}
                  x2={"154"}
                  y2={"45.3"}
                  stroke={eng.lead}
                  strokeWidth={"1.5"}
                  strokeDasharray={"2 4"}
                />
                <circle cx={"120"} cy={"45.3"} r={"3"} fill={eng.lead} />
                <text
                  x={"164"}
                  y={"50.3"}
                  fontFamily={"Geist Mono, ui-monospace, monospace"}
                  fontSize={"15"}
                  fontWeight={eng.weight}
                  fill={eng.text}
                >
                  {t("Ingeniería", "Engineering")}
                </text>
                <polygon
                  points={"-110,-43.8 0,20.2 0,57.6 -110,-6.4"}
                  fill={data.left}
                  stroke={data.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={data.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"110,-43.8 0,20.2 0,57.6 110,-6.4"}
                  fill={data.right}
                  stroke={data.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={data.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-107.8 110,-43.8 0,20.2 -110,-43.8"}
                  fill={data.top}
                  stroke={data.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={data.dash}
                  strokeLinejoin={"round"}
                />
                <line
                  x1={"120"}
                  y1={"-25.1"}
                  x2={"154"}
                  y2={"-25.1"}
                  stroke={data.lead}
                  strokeWidth={"1.5"}
                  strokeDasharray={"2 4"}
                />
                <circle cx={"120"} cy={"-25.1"} r={"3"} fill={data.lead} />
                <text
                  x={"164"}
                  y={"-20.1"}
                  fontFamily={"Geist Mono, ui-monospace, monospace"}
                  fontSize={"15"}
                  fontWeight={data.weight}
                  fill={data.text}
                >
                  {t("Datos", "Data")}
                </text>
                <polygon
                  points={"-110,-114.2 0,-50.2 0,-12.8 -110,-76.8"}
                  fill={api.left}
                  stroke={api.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={api.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"110,-114.2 0,-50.2 0,-12.8 110,-76.8"}
                  fill={api.right}
                  stroke={api.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={api.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-178.2 110,-114.2 0,-50.2 -110,-114.2"}
                  fill={api.top}
                  stroke={api.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={api.dash}
                  strokeLinejoin={"round"}
                />
                <line
                  x1={"120"}
                  y1={"-95.5"}
                  x2={"154"}
                  y2={"-95.5"}
                  stroke={api.lead}
                  strokeWidth={"1.5"}
                  strokeDasharray={"2 4"}
                />
                <circle cx={"120"} cy={"-95.5"} r={"3"} fill={api.lead} />
                <text
                  x={"164"}
                  y={"-90.5"}
                  fontFamily={"Geist Mono, ui-monospace, monospace"}
                  fontSize={"15"}
                  fontWeight={api.weight}
                  fill={api.text}
                >
                  {"API"}
                </text>
                <polygon
                  points={"-110,-184.6 0,-120.6 0,-83.2 -110,-147.2"}
                  fill={ui.left}
                  stroke={ui.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={ui.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"110,-184.6 0,-120.6 0,-83.2 110,-147.2"}
                  fill={ui.right}
                  stroke={ui.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={ui.dash}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-248.6 110,-184.6 0,-120.6 -110,-184.6"}
                  fill={ui.top}
                  stroke={ui.stroke}
                  strokeWidth={"1.25"}
                  strokeDasharray={ui.dash}
                  strokeLinejoin={"round"}
                />
                <line
                  x1={"120"}
                  y1={"-165.9"}
                  x2={"154"}
                  y2={"-165.9"}
                  stroke={ui.lead}
                  strokeWidth={"1.5"}
                  strokeDasharray={"2 4"}
                />
                <circle cx={"120"} cy={"-165.9"} r={"3"} fill={ui.lead} />
                <text
                  x={"164"}
                  y={"-160.9"}
                  fontFamily={"Geist Mono, ui-monospace, monospace"}
                  fontSize={"15"}
                  fontWeight={ui.weight}
                  fill={ui.text}
                >
                  {t("Interfaz de usuario", "User interface")}
                </text>
              </svg>
            </div>
          </div>
        </div>
        <div
          style={{
            flex: "1 1 520px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            role={"group"}
            aria-label={t("Recursos del BB", "BB resources")}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
              gap: "12px",
            }}
          >
            <button
              type={"button"}
              aria-pressed={ui.pressed}
              onClick={ui.toggle}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                minHeight: "96px",
                padding: "18px 48px 18px 18px",
                boxSizing: "border-box",
                border: "1.5px solid " + ui.cardBorder,
                borderRadius: "16px",
                background: ui.cardBg,
                color: "#0B1520",
                fontFamily: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: ui.iconBg,
                  color: ui.iconColor,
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
                  <rect x={"3"} y={"4"} width={"18"} height={"12"} rx={"2"} />
                  <path d={"M8 20h8M12 16v4"} />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "17px", fontWeight: "600" }}>
                  {t("Interfaz de usuario", "User interface")}
                </span>
                <span style={{ fontSize: "14px", color: "#5B6874" }}>
                  {t("Pantallas y tableros", "Screens and dashboards")}
                </span>
              </span>
              <span
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "24px",
                  height: "24px",
                  boxSizing: "border-box",
                  borderRadius: "50%",
                  border: "1.5px solid " + ui.checkBorder,
                  background: ui.checkBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#FFFFFF"}
                  strokeWidth={"3"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ opacity: ui.checkOpacity }}
                >
                  <path d={"m5 12 5 5 9-10"} />
                </svg>
              </span>
            </button>
            <button
              type={"button"}
              aria-pressed={api.pressed}
              onClick={api.toggle}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                minHeight: "96px",
                padding: "18px 48px 18px 18px",
                boxSizing: "border-box",
                border: "1.5px solid " + api.cardBorder,
                borderRadius: "16px",
                background: api.cardBg,
                color: "#0B1520",
                fontFamily: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: api.iconBg,
                  color: api.iconColor,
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
                  <path d={"M9 15 15 9"} />
                  <path d={"M11 6.5 12.6 5a4 4 0 0 1 5.7 5.7L16.8 12.3"} />
                  <path d={"M13 17.5 11.4 19a4 4 0 0 1-5.7-5.7L7.2 11.7"} />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "17px", fontWeight: "600" }}>{"API"}</span>
                <span style={{ fontSize: "14px", color: "#5B6874" }}>
                  {t("Lógica e integraciones", "Logic and integrations")}
                </span>
              </span>
              <span
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "24px",
                  height: "24px",
                  boxSizing: "border-box",
                  borderRadius: "50%",
                  border: "1.5px solid " + api.checkBorder,
                  background: api.checkBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#FFFFFF"}
                  strokeWidth={"3"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ opacity: api.checkOpacity }}
                >
                  <path d={"m5 12 5 5 9-10"} />
                </svg>
              </span>
            </button>
            <button
              type={"button"}
              aria-pressed={data.pressed}
              onClick={data.toggle}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                minHeight: "96px",
                padding: "18px 48px 18px 18px",
                boxSizing: "border-box",
                border: "1.5px solid " + data.cardBorder,
                borderRadius: "16px",
                background: data.cardBg,
                color: "#0B1520",
                fontFamily: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: data.iconBg,
                  color: data.iconColor,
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
                  <ellipse cx={"12"} cy={"5.5"} rx={"7.5"} ry={"2.5"} />
                  <path d={"M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13"} />
                  <path d={"M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"} />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "17px", fontWeight: "600" }}>{t("Datos", "Data")}</span>
                <span style={{ fontSize: "14px", color: "#5B6874" }}>
                  {t("Almacenamiento e información", "Storage and information")}
                </span>
              </span>
              <span
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "24px",
                  height: "24px",
                  boxSizing: "border-box",
                  borderRadius: "50%",
                  border: "1.5px solid " + data.checkBorder,
                  background: data.checkBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#FFFFFF"}
                  strokeWidth={"3"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ opacity: data.checkOpacity }}
                >
                  <path d={"m5 12 5 5 9-10"} />
                </svg>
              </span>
            </button>
            <button
              type={"button"}
              aria-pressed={eng.pressed}
              onClick={eng.toggle}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                minHeight: "96px",
                padding: "18px 48px 18px 18px",
                boxSizing: "border-box",
                border: "1.5px solid " + eng.cardBorder,
                borderRadius: "16px",
                background: eng.cardBg,
                color: "#0B1520",
                fontFamily: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: eng.iconBg,
                  color: eng.iconColor,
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
                  <path d={"m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"} />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "17px", fontWeight: "600" }}>
                  {t("Ingeniería", "Engineering")}
                </span>
                <span style={{ fontSize: "14px", color: "#5B6874" }}>
                  {t("Desarrollo especializado", "Specialized development")}
                </span>
              </span>
              <span
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "24px",
                  height: "24px",
                  boxSizing: "border-box",
                  borderRadius: "50%",
                  border: "1.5px solid " + eng.checkBorder,
                  background: eng.checkBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#FFFFFF"}
                  strokeWidth={"3"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ opacity: eng.checkOpacity }}
                >
                  <path d={"m5 12 5 5 9-10"} />
                </svg>
              </span>
            </button>
          </div>
          <div
            aria-live={"polite"}
            style={{
              flex: "1",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px 32px",
              padding: "28px 32px",
              boxSizing: "border-box",
              borderRadius: "20px",
              background: "#0B1520",
              color: "#FFFFFF",
              boxShadow: "0 24px 48px -28px rgba(11,21,32,0.5)",
            }}
          >
            <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px" }}>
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
                {t("Combinación de recursos", "Resource combination")}
              </span>
              <span
                style={{
                  fontSize: "26px",
                  lineHeight: "1.2",
                  fontWeight: "600",
                  letterSpacing: "-0.02em",
                }}
              >
                {combo}
              </span>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A9B6C1" }}>
                {t(
                  "Esta es una combinación posible. Antes de agregar un BB, revisamos la capacidad que ya contrataste.",
                  "This is one possible combination. Before adding a BB, we review the capacity you already subscribe to.",
                )}
              </span>
            </div>
            <div
              style={{
                flex: "none",
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                paddingLeft: "28px",
                borderLeft: "1px solid #2C3C4D",
              }}
            >
              <span
                style={{
                  fontSize: "56px",
                  lineHeight: "1",
                  fontWeight: "700",
                  letterSpacing: "-0.04em",
                  color: "#86C5C0",
                }}
              >
                {"40 h"}
              </span>
              <span className={"mono"} style={{ fontSize: "13px", color: "#A9B6C1" }}>
                {t("por BB al año", "per BB per year")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-label={t("Claves", "Key points")}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "flex-start",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              flex: "none",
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
              <path d={"m12 2.5 9 5-9 5-9-5 9-5z"} />
              <path d={"m3 12 9 5 9-5"} />
              <path d={"m3 16.5 9 5 9-5"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h2 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
              {t("Solo lo que necesitas.", "Only what you need.")}
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Un BB puede incluir uno o varios recursos. Cada pantalla, punto de conexión o tabla de datos puede formar parte del mismo bloque.",
                "A BB can include one or more resources. Screens, endpoints, and data tables can belong to the same block.",
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "flex-start",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              flex: "none",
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
              <circle cx={"12"} cy={"12"} r={"9"} />
              <path d={"M12 7v5l3 2"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h2 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
              {t("Siempre incluye horas de ingeniería.", "Engineering hours are always included.")}
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Cada BB contratado incluye 40 horas anuales de ingeniería sénior, independientemente de los recursos que lo componen.",
                "Each subscribed BB includes 40 hours of senior engineering per year, whatever its mix of resources.",
              )}
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
