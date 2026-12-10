export default function Contact({ t }) {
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
        gap: "64px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
        <h1
          style={{
            margin: "0",
            fontSize: "clamp(40px, 4.6vw, 64px)",
            lineHeight: "1.02",
            letterSpacing: "-0.045em",
            fontWeight: "700",
            color: "#FFFFFF",
            textWrap: "balance",
          }}
        >
          {t("Cuéntanos qué necesita tu empresa.", "Tell us what your business needs.")}{" "}
          <span style={{ color: "#86C5C0" }}>
            {t("Nosotros nos encargamos de la tecnología.", "We’ll take care of the technology.")}
          </span>
        </h1>
        <p
          style={{
            margin: "0",
            maxWidth: "700px",
            fontSize: "19px",
            lineHeight: "1.55",
            color: "#C9D0D6",
            textWrap: "pretty",
          }}
        >
          {t(
            "Puedes empezar sin saber cuántos BB necesitas, qué sistemas hay que integrar o cómo diseñar la solución. Ese es nuestro trabajo.",
            "You can start without knowing how many BBs you need, which systems to connect, or how to design the solution. That’s our job.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Cómo empezamos", "How we get started")}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: "32px 24px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div aria-hidden={"true"} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#86C5C0",
                color: "#0B1520",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: "600",
                boxShadow: "0 0 0 8px rgba(134,197,192,0.14)",
              }}
            >
              {"01"}
            </span>
            <span
              style={{
                flex: "1",
                height: "2px",
                background: "linear-gradient(90deg, #86C5C0, #2C3C4D)",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "22px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.015em",
                color: "#FFFFFF",
              }}
            >
              {t("Cuéntanos qué es importante para ti.", "Tell us what matters to you.")}
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#A9B6C1" }}>
              {t(
                "Comparte tus objetivos, los retos de tu operación y los sistemas que ya utilizas.",
                "Share your goals, operational challenges, and the systems you already use.",
              )}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div aria-hidden={"true"} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#1C2D3D",
                border: "1.5px solid #86C5C0",
                boxSizing: "border-box",
                color: "#86C5C0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              {"02"}
            </span>
            <span style={{ flex: "1", height: "2px", background: "#2C3C4D" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "22px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.015em",
                color: "#FFFFFF",
              }}
            >
              {t("Definamos por dónde empezar.", "Choose where to start.")}
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#A9B6C1" }}>
              {t(
                "Revisamos tus necesidades y lo que ya tienes, proponemos aplicaciones y BB, y acordamos contigo el alcance y las condiciones.",
                "We review your needs and existing systems, propose apps and BBs, and agree on scope and terms together.",
              )}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div aria-hidden={"true"} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "#1C2D3D",
                border: "1.5px solid #86C5C0",
                boxSizing: "border-box",
                color: "#86C5C0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              {"03"}
            </span>
            <span style={{ flex: "1", height: "0", borderTop: "2px dashed #2C3C4D" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "22px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.015em",
                color: "#FFFFFF",
              }}
            >
              {t("Creamos, operamos y mejoramos.", "We build, operate, and improve.")}
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#A9B6C1" }}>
              {t(
                "Entregamos las funciones acordadas, operamos el software y planeamos contigo las mejoras que vayas necesitando.",
                "We deliver the agreed capabilities, operate the software, and plan improvements with you as your needs evolve.",
              )}
            </p>
          </div>
        </div>
      </section>
      <section
        aria-label={t("Cierre", "Closing")}
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "40px 56px",
          padding: "clamp(28px, 4vw, 56px)",
          borderRadius: "28px",
          background: "#111D2A",
          border: "1px solid #1F2D3B",
        }}
      >
        <div style={{ flex: "0 1 280px", minWidth: "200px", margin: "0 auto" }}>
          <svg
            viewBox={"-126 -98.0 252 242.0"}
            aria-hidden={"true"}
            style={{ display: "block", width: "100%", height: "auto" }}
          >
            <polygon
              points={"-40,-23.0 0,0.0 0,46.0 -40,23.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-23.0 0,0.0 0,46.0 40,23.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,-46.0 40,-23.0 0,0.0 -40,-23.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,0.0 40,23.0 40,69.0 0,46.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,0.0 40,23.0 40,69.0 80,46.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-23.0 80,0.0 40,23.0 0,0.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-80,0.0 -40,23.0 -40,69.0 -80,46.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,0.0 -40,23.0 -40,69.0 0,46.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-40,-23.0 0,0.0 -40,23.0 -80,0.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,23.0 80,46.0 80,92.0 40,69.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"120,23.0 80,46.0 80,92.0 120,69.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,0.0 120,23.0 80,46.0 40,23.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-40,23.0 0,46.0 0,92.0 -40,69.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,23.0 0,46.0 0,92.0 40,69.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,0.0 40,23.0 0,46.0 -40,23.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-120,23.0 -80,46.0 -80,92.0 -120,69.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-40,23.0 -80,46.0 -80,92.0 -40,69.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-80,0.0 -40,23.0 -80,46.0 -120,23.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,-46.0 40,-23.0 40,23.0 0,0.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,-46.0 40,-23.0 40,23.0 80,0.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-69.0 80,-46.0 40,-23.0 0,-46.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,46.0 40,69.0 40,115.0 0,92.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,46.0 40,69.0 40,115.0 80,92.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,23.0 80,46.0 40,69.0 0,46.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-80,46.0 -40,69.0 -40,115.0 -80,92.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,46.0 -40,69.0 -40,115.0 0,92.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-40,23.0 0,46.0 -40,69.0 -80,46.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-23.0 80,0.0 80,46.0 40,23.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"120,-23.0 80,0.0 80,46.0 120,23.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,-46.0 120,-23.0 80,0.0 40,-23.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"-40,69.0 0,92.0 0,138.0 -40,115.0"}
              fill={"#E2C48A"}
              stroke={"#FBF1DA"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,69.0 0,92.0 0,138.0 40,115.0"}
              fill={"#B48D45"}
              stroke={"#FBF1DA"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,46.0 40,69.0 0,92.0 -40,69.0"}
              fill={"#F5E3BA"}
              stroke={"#FBF1DA"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"0,0.0 40,23.0 40,69.0 0,46.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,0.0 40,23.0 40,69.0 80,46.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-23.0 80,0.0 40,23.0 0,0.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"40,-69.0 80,-46.0 80,0.0 40,-23.0"}
              fill={"#6FB3AD"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"120,-69.0 80,-46.0 80,0.0 120,-23.0"}
              fill={"#3F857F"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
            <polygon
              points={"80,-92.0 120,-69.0 80,-46.0 40,-69.0"}
              fill={"#B5E0DB"}
              stroke={"#DDF1EE"}
              strokeWidth={"1"}
              strokeLinejoin={"round"}
            />
          </svg>
        </div>
        <div
          style={{
            flex: "1 1 420px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontSize: "clamp(30px, 3.2vw, 44px)",
              lineHeight: "1.08",
              fontWeight: "700",
              letterSpacing: "-0.035em",
              color: "#FFFFFF",
              textWrap: "balance",
            }}
          >
            {t("Tu empresa. Tus datos.", "Your business. Your data.")}{" "}
            <span style={{ color: "#E2C48A" }}>
              {t("Tu forma de trabajar.", "Your way of working.")}
            </span>
          </h2>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5", color: "#C9D0D6" }}>
            {t(
              "Un ecosistema tecnológico que evoluciona contigo.",
              "A technology ecosystem that evolves with you.",
            )}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "12px" }}>
            <a
              href={"https://brilliant.dev"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "56px",
                padding: "0 26px",
                boxSizing: "border-box",
                borderRadius: "12px",
                background: "#86C5C0",
                color: "#0B1520",
                textDecoration: "none",
                fontSize: "17px",
                fontWeight: "600",
              }}
            >
              {t("Visita brilliant.dev", "Visit brilliant.dev")}
              <svg
                aria-hidden={"true"}
                width={"20"}
                height={"20"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
              >
                <path d={"M7 17 17 7M8 7h9v9"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </section>
  );
}
