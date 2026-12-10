export default function WhyBrilliant({ t }) {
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
        gap: "56px",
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
          {t("La tecnología debe adaptarse a tu empresa.", "Technology should adapt to your business.")}{" "}
          <span style={{ color: "#246A65" }}>{t("No al revés.", "Not the other way around.")}</span>
        </h1>
        <p
          style={{
            margin: "0",
            maxWidth: "700px",
            fontSize: "19px",
            lineHeight: "1.55",
            color: "#3B4855",
            textWrap: "pretty",
          }}
        >
          {t(
            "Las herramientas desconectadas, el software rígido y los proyectos de desarrollo interminables dificultan cambiar tu forma de trabajar.",
            "Disconnected tools, rigid software, and open-ended development projects make it hard to change how you work.",
          )}
        </p>
      </div>
      <section
        aria-label={t("Comparación", "Comparison")}
        style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}
      >
        <article
          style={{
            flex: "1 1 420px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            padding: "36px",
            boxSizing: "border-box",
            border: "1px solid #DCE3E1",
            borderRadius: "24px",
            background: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span
              className={"mono"}
              style={{
                alignSelf: "flex-start",
                padding: "6px 12px",
                borderRadius: "999px",
                background: "#EDF1F0",
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#5B6874",
              }}
            >
              {t("La elección habitual", "The usual choice")}
            </span>
            <h2
              style={{
                margin: "0",
                fontSize: "26px",
                lineHeight: "1.2",
                letterSpacing: "-0.02em",
                fontWeight: "600",
                color: "#0B1520",
              }}
            >
              {t(
                "Comprar software o desarrollarlo por tu cuenta.",
                "Buy software or build it yourself.",
              )}
            </h2>
          </div>
          <div
            aria-hidden={"true"}
            style={{
              height: "150px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "22px",
              borderRadius: "16px",
              background: "#F5F7F7",
              border: "1px dashed #D3DCDA",
            }}
          >
            <span
              className={"mono"}
              style={{
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1.5px solid #C3D0CD",
                fontSize: "18px",
                fontWeight: "600",
                color: "#5B6874",
                transform: "translateY(-18px) rotate(-6deg)",
              }}
            >
              {"A"}
            </span>
            <span style={{ width: "26px", height: "0", borderTop: "2px dashed #C3D0CD" }} />
            <span
              className={"mono"}
              style={{
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1.5px solid #C3D0CD",
                fontSize: "18px",
                fontWeight: "600",
                color: "#5B6874",
                transform: "translateY(20px) rotate(5deg)",
              }}
            >
              {"B"}
            </span>
            <span style={{ width: "26px", height: "0", borderTop: "2px dashed #C3D0CD" }} />
            <span
              className={"mono"}
              style={{
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1.5px solid #C3D0CD",
                fontSize: "18px",
                fontWeight: "600",
                color: "#5B6874",
                transform: "translateY(-6px) rotate(-3deg)",
              }}
            >
              {"C"}
            </span>
            <span
              className={"mono"}
              style={{
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                border: "1.5px dashed #C3D0CD",
                fontSize: "18px",
                color: "#8C98A3",
                transform: "translateY(14px)",
              }}
            >
              {"⋯"}
            </span>
          </div>
          <p
            style={{
              margin: "0",
              fontSize: "16px",
              lineHeight: "1.6",
              color: "#3B4855",
              textWrap: "pretty",
            }}
          >
            {t(
              "El software de catálogo puede limitarte. Con un desarrollo a la medida, tu empresa puede quedar a cargo del mantenimiento.",
              "Off-the-shelf software can limit your options. With custom software, your company may have to handle maintenance.",
            )}
          </p>
        </article>
        <article
          style={{
            flex: "1 1 420px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            padding: "36px",
            boxSizing: "border-box",
            borderRadius: "24px",
            background: "#0B1520",
            color: "#EEF0EE",
            boxShadow: "0 24px 48px -24px rgba(11,21,32,0.45)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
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
              {t("La propuesta de Brilliant", "Brilliant’s approach")}
            </span>
            <h2
              style={{
                margin: "0",
                fontSize: "26px",
                lineHeight: "1.2",
                letterSpacing: "-0.02em",
                fontWeight: "600",
                color: "#FFFFFF",
              }}
            >
              {t("Suscríbete a un software que evoluciona.", "Subscribe to software that evolves.")}
            </h2>
          </div>
          <div
            aria-hidden={"true"}
            style={{
              height: "150px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0",
              padding: "0 24px",
              borderRadius: "16px",
              background: "#111D2A",
              border: "1px solid #1F2D3B",
            }}
          >
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#1C2D3D",
                border: "1.5px solid #4E9C96",
                fontSize: "18px",
                fontWeight: "600",
                color: "#86C5C0",
              }}
            >
              {"A"}
            </span>
            <span style={{ flex: "1 1 16px", maxWidth: "40px", height: "2px", background: "#4E9C96" }} />
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#1C2D3D",
                border: "1.5px solid #4E9C96",
                fontSize: "18px",
                fontWeight: "600",
                color: "#86C5C0",
              }}
            >
              {"B"}
            </span>
            <span style={{ flex: "1 1 16px", maxWidth: "40px", height: "2px", background: "#4E9C96" }} />
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#1C2D3D",
                border: "1.5px solid #4E9C96",
                fontSize: "18px",
                fontWeight: "600",
                color: "#86C5C0",
              }}
            >
              {"C"}
            </span>
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "40px",
                textAlign: "center",
                fontSize: "22px",
                color: "#E2C48A",
              }}
            >
              {"+"}
            </span>
            <span
              className={"mono"}
              style={{
                flex: "none",
                width: "60px",
                height: "60px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background: "#E2C48A",
                fontSize: "18px",
                fontWeight: "700",
                color: "#0B1520",
                boxShadow: "0 0 0 6px rgba(226,196,138,0.16)",
              }}
            >
              {"D"}
            </span>
          </div>
          <p
            style={{
              margin: "0",
              fontSize: "16px",
              lineHeight: "1.6",
              color: "#C9D0D6",
              textWrap: "pretty",
            }}
          >
            {t(
              "Creamos, operamos, mantenemos y mejoramos aplicaciones que trabajan juntas. Tú te concentras en dirigir tu empresa.",
              "We build, operate, maintain, and improve apps that work together. You focus on running your business.",
            )}
          </p>
        </article>
      </section>
      <section
        aria-label={t("Lo que obtienes", "What you get")}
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
            gap: "18px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "48px",
              height: "48px",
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
              width={"24"}
              height={"24"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.75"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <circle cx={"12"} cy={"12"} r={"9"} />
              <circle cx={"12"} cy={"12"} r={"5"} />
              <circle cx={"12"} cy={"12"} r={"1"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <h3
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              {t("A la medida de tu operación", "Built for your operation")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Diseñamos las aplicaciones en función de lo que tu empresa necesita hacer.",
                "We design apps around what your business needs to do.",
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "48px",
              height: "48px",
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
              width={"24"}
              height={"24"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.75"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M20 11a8 8 0 0 0-14.5-4.6L4 8"} />
              <path d={"M4 3v5h5"} />
              <path d={"M4 13a8 8 0 0 0 14.5 4.6L20 16"} />
              <path d={"M20 21v-5h-5"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <h3
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              {t("Mejoras continuas", "Ongoing improvements")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Cada año tienes horas de ingeniería para las mejoras que apruebes.",
                "Every year, you have engineering hours for improvements you approve.",
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            padding: "28px",
            border: "1px solid #DCE3E1",
            borderRadius: "20px",
            background: "#FFFFFF",
          }}
        >
          <span
            style={{
              width: "48px",
              height: "48px",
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
              width={"24"}
              height={"24"}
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
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <h3
              style={{
                margin: "0",
                fontSize: "20px",
                lineHeight: "1.3",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              {t("Aprovecha lo que funciona", "Reuse what works")}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#3B4855" }}>
              {t(
                "Tus aplicaciones comparten funciones para evitar trabajo duplicado.",
                "Your apps share capabilities so you can avoid duplicate work.",
              )}
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
