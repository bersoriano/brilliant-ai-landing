export default function Subscription({ t }) {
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
          {t("Suscripciones sencillas.", "Simple subscriptions.")}{" "}
          <span style={{ color: "#246A65" }}>
            {t("Responsabilidades claras.", "Clear responsibilities.")}
          </span>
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
            "Todos los BB tienen la misma tarifa anual. La suscripción de tu aplicación depende de la cantidad de BB que acordemos, sin contar por separado cada elemento técnico.",
            "Every BB has the same annual rate. Your app’s subscription depends on the number of BBs we agree on, without counting each technical component separately.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Qué incluye tu suscripción", "What your subscription covers")}
        style={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
          <article
            style={{
              flex: "1 1 400px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
              padding: "36px",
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
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span
                  className={"mono"}
                  style={{
                    alignSelf: "flex-start",
                    padding: "6px 12px",
                    borderRadius: "999px",
                    background: "rgba(134,197,192,0.16)",
                    fontSize: "12px",
                    fontWeight: "500",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#86C5C0",
                  }}
                >
                  {t("Misma tarifa anual", "One annual rate")}
                </span>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "30px",
                    lineHeight: "1.15",
                    fontWeight: "600",
                    letterSpacing: "-0.025em",
                  }}
                >
                  {t("Suscripción anual por BB", "Annual subscription per BB")}
                </h2>
              </div>
              <svg
                viewBox={"-50 -58 100 116"}
                width={"88"}
                height={"102"}
                aria-hidden={"true"}
                style={{ display: "block", flex: "none" }}
              >
                <polygon
                  points={"-48,-28 0,0 0,56 -48,28"}
                  fill={"#6FB3AD"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"48,-28 0,0 0,56 48,28"}
                  fill={"#3F857F"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
                <polygon
                  points={"0,-56 48,-28 0,0 -48,-28"}
                  fill={"#B5E0DB"}
                  stroke={"#DDF1EE"}
                  strokeWidth={"1"}
                  strokeLinejoin={"round"}
                />
              </svg>
            </div>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "14px 0",
                  borderTop: "1px solid #1F2D3B",
                  fontSize: "17px",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(134,197,192,0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"#86C5C0"}
                    strokeWidth={"2.5"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                </span>
                {t("Software administrado", "Managed software")}
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "14px 0",
                  borderTop: "1px solid #1F2D3B",
                  fontSize: "17px",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(134,197,192,0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"#86C5C0"}
                    strokeWidth={"2.5"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                </span>
                {t("Uso normal de la infraestructura en la nube", "Normal cloud infrastructure usage")}
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "14px 0",
                  borderTop: "1px solid #1F2D3B",
                  fontSize: "17px",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(134,197,192,0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"#86C5C0"}
                    strokeWidth={"2.5"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"m5 12 5 5 9-10"} />
                  </svg>
                </span>
                <span>
                  <b style={{ color: "#86C5C0" }}>{t("40 horas anuales", "40 annual hours")}</b>{" "}
                  {t("de ingeniería sénior por BB", "of senior engineering per BB")}
                </span>
              </li>
            </ul>
          </article>
          <div
            style={{
              flex: "1 1 520px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                flex: "1",
                display: "flex",
                gap: "18px",
                alignItems: "flex-start",
                padding: "24px 28px",
                boxSizing: "border-box",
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
                <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
                  {t("Ingeniería adicional", "Additional engineering")}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                  {t(
                    "Puedes comprar horas por única ocasión para trabajo aprobado que no requiera otra suscripción recurrente.",
                    "You can buy one-time hours for approved work that doesn’t require another recurring subscription.",
                  )}
                </p>
              </div>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                gap: "18px",
                alignItems: "flex-start",
                padding: "24px 28px",
                boxSizing: "border-box",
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
                  <path d={"M4 14v-2a8 8 0 0 1 16 0v2"} />
                  <rect x={"3"} y={"13"} width={"4"} height={"7"} rx={"1.5"} />
                  <rect x={"17"} y={"13"} width={"4"} height={"7"} rx={"1.5"} />
                  <path d={"M19 20a3 3 0 0 1-3 2h-3"} />
                </svg>
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
                  {t("Soporte adicional", "Additional support")}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                  {t(
                    "Una vez entregado el BB, puedes comprar horas de soporte para asistencia cotidiana y dudas de uso a una tarifa menor que la de ingeniería.",
                    "After a BB is delivered, you can purchase support hours for day-to-day assistance at a lower rate than engineering.",
                  )}
                </p>
              </div>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                gap: "18px",
                alignItems: "flex-start",
                padding: "24px 28px",
                boxSizing: "border-box",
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
                  <path d={"M7 19h10.5a4.5 4.5 0 0 0 .6-9 6 6 0 0 0-11.6 1.5A3.8 3.8 0 0 0 7 19z"} />
                </svg>
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>
                  {t("Consumo adicional de nube", "Additional cloud usage")}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
                  {t(
                    "El uso normal está incluido. El consumo de infraestructura que exceda los límites acordados se cobra por separado.",
                    "Normal usage is included. Infrastructure consumption above the agreed allowance is billed separately.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
            gap: "20px",
          }}
        >
          <article
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "32px",
              border: "1px solid #DCE3E1",
              borderRadius: "20px",
              background: "#FFFFFF",
            }}
          >
            <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", letterSpacing: "-0.01em" }}>
              {t("Propiedad del software y los datos", "Software and data ownership")}
            </h3>
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px",
                  borderRadius: "14px",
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
                  style={{ flex: "none" }}
                >
                  <path d={"m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"} />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "600" }}>{"Software"}</span>
                  <span className={"mono"} style={{ fontSize: "12px", color: "#A9B6C1" }}>
                    {"Brilliant"}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px",
                  borderRadius: "14px",
                  background: "#E1F0EE",
                  color: "#0B1520",
                }}
              >
                <svg
                  aria-hidden={"true"}
                  width={"22"}
                  height={"22"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#246A65"}
                  strokeWidth={"1.75"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  style={{ flex: "none" }}
                >
                  <ellipse cx={"12"} cy={"5.5"} rx={"7.5"} ry={"2.5"} />
                  <path d={"M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13"} />
                  <path d={"M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"} />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "600" }}>{t("Datos", "Data")}</span>
                  <span className={"mono"} style={{ fontSize: "12px", color: "#1A4F4B" }}>
                    {t("Tu empresa", "Your business")}
                  </span>
                </div>
              </div>
            </div>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Brilliant conserva la propiedad intelectual de su software y se encarga de mantenerlo. Los datos de tu empresa te pertenecen, tú los controlas y puedes exportarlos.",
                "Brilliant owns and maintains its software. Your company owns its data, controls it, and can export it.",
              )}
            </p>
          </article>
          <article
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "32px",
              border: "1px solid #DCE3E1",
              borderRadius: "20px",
              background: "#FFFFFF",
            }}
          >
            <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", letterSpacing: "-0.01em" }}>
              {t("Compromisos a largo plazo", "Long-term commitments")}
            </h3>
            <div
              role={"img"}
              aria-label={t("Compromiso mínimo de tres años", "Three-year minimum commitment")}
              style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{ height: "46px", borderRadius: "10px 4px 4px 10px", background: "#B5E0DB" }}
                />
                <span className={"mono"} style={{ fontSize: "12px", color: "#5B6874" }}>
                  {t("Año 1", "Year 1")}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ height: "46px", borderRadius: "4px", background: "#6FB3AD" }} />
                <span className={"mono"} style={{ fontSize: "12px", color: "#5B6874" }}>
                  {t("Año 2", "Year 2")}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{ height: "46px", borderRadius: "4px 10px 10px 4px", background: "#3F857F" }}
                />
                <span className={"mono"} style={{ fontSize: "12px", color: "#5B6874" }}>
                  {t("Año 3", "Year 3")}
                </span>
              </div>
            </div>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Las aplicaciones complejas con varios BB y un alto grado de personalización requieren un compromiso mínimo de tres años. Podemos hacer una excepción cuando ya existe una solución adecuada.",
                "Complex, highly customized apps with multiple BBs require a minimum three-year commitment. We may waive it when a suitable solution already exists.",
              )}
            </p>
          </article>
        </div>
      </section>
    </section>
  );
}
