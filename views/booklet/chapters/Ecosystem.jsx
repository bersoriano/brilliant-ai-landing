export default function Ecosystem({ t }) {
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
          {t("Tres niveles para una empresa", "Three levels for a")}{" "}
          <span style={{ color: "#246A65" }}>{t("conectada.", "connected business.")}</span>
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
            "El ecosistema reúne la tecnología de tu empresa. Cada aplicación resuelve una necesidad del negocio y los Brilliant Blocks aportan los recursos que la hacen funcionar.",
            "Your ecosystem brings your technology together. Each app addresses a business need, and Brilliant Blocks provide the resources that make it work.",
          )}
        </p>
      </div>
      <section
        aria-label={t(
          "El ecosistema de tu empresa en tres niveles",
          "The three levels of your business ecosystem",
        )}
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "clamp(24px, 3vw, 44px)",
          border: "1px solid #DCE3E1",
          borderRadius: "28px",
          background: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px" }}>
          <div
            style={{
              flex: "1 1 240px",
              maxWidth: "260px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              paddingBottom: "28px",
              boxSizing: "border-box",
            }}
          >
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "#0B1520",
                color: "#86C5C0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              {"1"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                className={"mono"}
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#246A65",
                }}
              >
                {t("Ecosistema", "Ecosystem")}
              </span>
              <span style={{ fontSize: "17px", fontWeight: "600" }}>
                {t("Toda la empresa", "Your whole business")}
              </span>
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5B6874" }}>
                {t(
                  "Todas tus aplicaciones Brilliant conectadas entre sí.",
                  "All your Brilliant apps connected to one another.",
                )}
              </span>
            </div>
          </div>
          <div
            style={{
              flex: "999 1 560px",
              minWidth: "0",
              alignSelf: "stretch",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                flex: "none",
                height: "64px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                borderRadius: "16px",
                background: "#0B1520",
                color: "#FFFFFF",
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
              >
                <path d={"m12 2.5 9 5-9 5-9-5 9-5z"} />
                <path d={"m3 12 9 5 9-5"} />
                <path d={"m3 16.5 9 5 9-5"} />
              </svg>
              <span
                className={"mono"}
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                }}
              >
                {t("El ecosistema de tu empresa", "Your business ecosystem")}
              </span>
            </div>
            <div aria-hidden={"true"} style={{ flex: "1 0 36px", position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: "calc(50% - 1px)",
                  top: "0",
                  width: "2px",
                  height: "50%",
                  background: "#A9BDBA",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "calc((100% - 40px) / 6 - 1px)",
                  right: "calc((100% - 40px) / 6 - 1px)",
                  top: "calc(50% - 1px)",
                  height: "2px",
                  background: "#A9BDBA",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "calc((100% - 40px) / 6 - 1px)",
                  top: "50%",
                  width: "2px",
                  height: "50%",
                  background: "#A9BDBA",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "calc(50% - 1px)",
                  top: "50%",
                  width: "2px",
                  height: "50%",
                  background: "#A9BDBA",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  right: "calc((100% - 40px) / 6 - 1px)",
                  top: "50%",
                  width: "2px",
                  height: "50%",
                  background: "#A9BDBA",
                }}
              />
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px" }}>
          <div
            style={{
              flex: "1 1 240px",
              maxWidth: "260px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              paddingBottom: "28px",
              boxSizing: "border-box",
            }}
          >
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "#0B1520",
                color: "#86C5C0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              {"2"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                className={"mono"}
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#246A65",
                }}
              >
                {t("Aplicación", "App")}
              </span>
              <span style={{ fontSize: "17px", fontWeight: "600" }}>
                {t("Una función del negocio", "One business capability")}
              </span>
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5B6874" }}>
                {t(
                  "Una solución con funciones relacionadas que se gestiona de forma independiente.",
                  "A set of related features managed as an independent application.",
                )}
              </span>
            </div>
          </div>
          <div
            style={{
              flex: "999 1 560px",
              minWidth: "0",
              alignSelf: "stretch",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "12px",
                  padding: "20px 16px",
                  border: "1px solid #DCE3E1",
                  borderRadius: "16px",
                  background: "#F7F9F9",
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
                <span style={{ fontSize: "17px", fontWeight: "600", lineHeight: "1.3" }}>
                  {t("Acceso y permisos", "Access and permissions")}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "12px",
                  padding: "20px 16px",
                  border: "1px solid #DCE3E1",
                  borderRadius: "16px",
                  background: "#F7F9F9",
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
                    <circle cx={"9"} cy={"8"} r={"3.5"} />
                    <path d={"M2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6"} />
                    <path d={"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c1.9.8 3.2 2.9 3.5 5.7"} />
                  </svg>
                </span>
                <span style={{ fontSize: "17px", fontWeight: "600", lineHeight: "1.3" }}>
                  {t("Ventas y CRM", "Sales and CRM")}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "12px",
                  padding: "20px 16px",
                  border: "1px solid #DCE3E1",
                  borderRadius: "16px",
                  background: "#F7F9F9",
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
                    <path d={"M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17H3z"} />
                    <path d={"M7 17h1M11 17h1M15 17h1"} />
                  </svg>
                </span>
                <span style={{ fontSize: "17px", fontWeight: "600", lineHeight: "1.3" }}>
                  {t("Producción", "Production")}
                </span>
              </div>
            </div>
            <div
              aria-hidden={"true"}
              style={{
                flex: "1 0 32px",
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "20px",
              }}
            >
              <span style={{ justifySelf: "center", width: "2px", background: "#A9BDBA" }} />
              <span style={{ justifySelf: "center", width: "2px", background: "#A9BDBA" }} />
              <span style={{ justifySelf: "center", width: "2px", background: "#A9BDBA" }} />
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px" }}>
          <div
            style={{
              flex: "1 1 240px",
              maxWidth: "260px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              paddingBottom: "28px",
              boxSizing: "border-box",
            }}
          >
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "#0B1520",
                color: "#86C5C0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              {"3"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                className={"mono"}
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#246A65",
                }}
              >
                {"BB"}
              </span>
              <span style={{ fontSize: "17px", fontWeight: "600" }}>
                {t("Un bloque de construcción", "A building block")}
              </span>
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5B6874" }}>
                {t(
                  "Una suscripción anual estándar que incluye software administrado y horas de ingeniería.",
                  "A standard annual subscription that includes managed software and engineering hours.",
                )}
              </span>
            </div>
          </div>
          <div
            style={{
              flex: "999 1 560px",
              minWidth: "0",
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "20px",
              alignItems: "end",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                padding: "20px 12px",
                borderRadius: "16px",
                background: "#F2F5F4",
              }}
            >
              <svg
                viewBox={"-48 -126 96 184"}
                width={"80"}
                height={"153"}
                aria-hidden={"true"}
                style={{ display: "block", width: "100%", maxWidth: "80px", height: "auto" }}
              >
                <ellipse cx={"0"} cy={"44"} rx={"44"} ry={"10"} fill={"#0B1520"} opacity={"0.08"} />
                <polygon
                  points={"-34,-20.0 0,0.0 0,40.0 -34,20.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-20.0 0,0.0 0,40.0 34,20.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-40.0 34,-20.0 0,0.0 -34,-20.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
              </svg>
              <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                {"40 h"}
              </span>
              <span className={"mono"} style={{ fontSize: "13px", color: "#5B6874" }}>
                {t("1 BB · al año", "1 BB · per year")}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                padding: "20px 12px",
                borderRadius: "16px",
                background: "#F2F5F4",
              }}
            >
              <svg
                viewBox={"-48 -126 96 184"}
                width={"80"}
                height={"153"}
                aria-hidden={"true"}
                style={{ display: "block", width: "100%", maxWidth: "80px", height: "auto" }}
              >
                <ellipse cx={"0"} cy={"44"} rx={"44"} ry={"10"} fill={"#0B1520"} opacity={"0.08"} />
                <polygon
                  points={"-34,-20.0 0,0.0 0,40.0 -34,20.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-20.0 0,0.0 0,40.0 34,20.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-40.0 34,-20.0 0,0.0 -34,-20.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"-34,-60.0 0,-40.0 0,0.0 -34,-20.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-60.0 0,-40.0 0,0.0 34,-20.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-80.0 34,-60.0 0,-40.0 -34,-60.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
              </svg>
              <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                {"80 h"}
              </span>
              <span className={"mono"} style={{ fontSize: "13px", color: "#5B6874" }}>
                {t("2 BB · al año", "2 BBs · per year")}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                padding: "20px 12px",
                borderRadius: "16px",
                background: "#F2F5F4",
              }}
            >
              <svg
                viewBox={"-48 -126 96 184"}
                width={"80"}
                height={"153"}
                aria-hidden={"true"}
                style={{ display: "block", width: "100%", maxWidth: "80px", height: "auto" }}
              >
                <ellipse cx={"0"} cy={"44"} rx={"44"} ry={"10"} fill={"#0B1520"} opacity={"0.08"} />
                <polygon
                  points={"-34,-20.0 0,0.0 0,40.0 -34,20.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-20.0 0,0.0 0,40.0 34,20.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-40.0 34,-20.0 0,0.0 -34,-20.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"-34,-60.0 0,-40.0 0,0.0 -34,-20.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-60.0 0,-40.0 0,0.0 34,-20.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-80.0 34,-60.0 0,-40.0 -34,-60.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"-34,-100.0 0,-80.0 0,-40.0 -34,-60.0"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"34,-100.0 0,-80.0 0,-40.0 34,-60.0"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-120.0 34,-100.0 0,-80.0 -34,-100.0"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
              </svg>
              <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-0.03em" }}>
                {"120 h"}
              </span>
              <span className={"mono"} style={{ fontSize: "13px", color: "#5B6874" }}>
                {t("3 BB · al año", "3 BBs · per year")}
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px", paddingTop: "24px" }}>
          <div aria-hidden={"true"} style={{ flex: "1 1 240px", maxWidth: "260px" }} />
          <div
            style={{
              flex: "999 1 560px",
              minWidth: "0",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px 16px",
              padding: "16px 20px",
              boxSizing: "border-box",
              borderRadius: "14px",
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
              <circle cx={"7.5"} cy={"15.5"} r={"4.5"} />
              <path d={"m10.7 12.3 9.3-9.3M17 6l3 3M14.5 8.5l2 2"} />
            </svg>
            <span style={{ flex: "1 1 260px", fontSize: "15px", lineHeight: "1.45", fontWeight: "500" }}>
              {t(
                "La aplicación de acceso gestiona el inicio de sesión y los permisos",
                "The access app manages sign-in and permissions",
              )}
            </span>
            <svg
              aria-hidden={"true"}
              width={"56"}
              height={"12"}
              viewBox={"0 0 56 12"}
              fill={"none"}
              stroke={"#246A65"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              style={{ flex: "none" }}
            >
              <path d={"M2 6h50"} strokeDasharray={"4 5"} />
              <path d={"m47 1.5 5 4.5-5 4.5"} />
            </svg>
            <span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.45", fontWeight: "500" }}>
              {t("Las demás aplicaciones usan ese acceso", "Other apps use that access")}
            </span>
          </div>
        </div>
      </section>
    </section>
  );
}
