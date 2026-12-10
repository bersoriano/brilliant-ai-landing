export default function Cover({ t }) {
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
        gap: "72px",
      }}
    >
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px" }}>
        <div
          style={{
            flex: "1 1 600px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <h1
            style={{
              margin: "0",
              fontSize: "clamp(52px, 6vw, 88px)",
              lineHeight: "0.98",
              letterSpacing: "-0.05em",
              fontWeight: "700",
              color: "#FFFFFF",
              textWrap: "balance",
            }}
          >
            {t("Software que crece con tu empresa", "Software that grows with your business")}
            <span style={{ color: "#86C5C0" }}>{"."}</span>
          </h1>
          <p
            style={{
              margin: "0",
              maxWidth: "560px",
              fontSize: "21px",
              lineHeight: "1.5",
              color: "#C9D0D6",
              textWrap: "pretty",
            }}
          >
            {t(
              "Obtén el software que tu empresa necesita hoy y las horas de ingeniería para seguir mejorándolo mañana.",
              "Get the software your business needs today and the engineering hours to keep improving it tomorrow.",
            )}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
            <a
              href={"#chapter-2"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "56px",
                padding: "0 26px",
                borderRadius: "12px",
                background: "#86C5C0",
                color: "#0B1520",
                textDecoration: "none",
                fontSize: "17px",
                fontWeight: "600",
              }}
            >
              {t("Descubre cómo funciona", "See how it works")}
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
                <path d={"M5 12h14M13 6l6 6-6 6"} />
              </svg>
            </a>
          </div>
        </div>
        <div
          style={{
            flex: "1 1 380px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div className="booklet-illustration" style={{ width: "100%", maxWidth: "440px" }}>
            <svg
              viewBox={"-180 -140.0 360 344.0"}
              aria-hidden={"true"}
              style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
            >
              <polygon
                points={"0,128 56,160 0,192 -56,160"}
                fill={"none"}
                stroke={"#E2C48A"}
                strokeWidth={"1.5"}
                strokeDasharray={"5 5"}
              />
              <line
                x1={"0.0"}
                y1={"160.0"}
                x2={"0.0"}
                y2={"120.0"}
                stroke={"#E2C48A"}
                strokeWidth={"1.5"}
                strokeDasharray={"3 5"}
              />
              <polygon
                points={"-56,-32.0 0,0.0 0,64.0 -56,32.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-32.0 0,0.0 0,64.0 56,32.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,-64.0 56,-32.0 0,0.0 -56,-32.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,0.0 56,32.0 56,96.0 0,64.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,0.0 56,32.0 56,96.0 112,64.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-32.0 112,0.0 56,32.0 0,0.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-112,0.0 -56,32.0 -56,96.0 -112,64.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,0.0 -56,32.0 -56,96.0 0,64.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-56,-32.0 0,0.0 -56,32.0 -112,0.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,32.0 112,64.0 112,128.0 56,96.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"168,32.0 112,64.0 112,128.0 168,96.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,0.0 168,32.0 112,64.0 56,32.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-56,32.0 0,64.0 0,128.0 -56,96.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,32.0 0,64.0 0,128.0 56,96.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,0.0 56,32.0 0,64.0 -56,32.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-168,32.0 -112,64.0 -112,128.0 -168,96.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-56,32.0 -112,64.0 -112,128.0 -56,96.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-112,0.0 -56,32.0 -112,64.0 -168,32.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,-64.0 56,-32.0 56,32.0 0,0.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,-64.0 56,-32.0 56,32.0 112,0.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-96.0 112,-64.0 56,-32.0 0,-64.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,64.0 56,96.0 56,160.0 0,128.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,64.0 56,96.0 56,160.0 112,128.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,32.0 112,64.0 56,96.0 0,64.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-112,64.0 -56,96.0 -56,160.0 -112,128.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,64.0 -56,96.0 -56,160.0 0,128.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-56,32.0 0,64.0 -56,96.0 -112,64.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-32.0 112,0.0 112,64.0 56,32.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"168,-32.0 112,0.0 112,64.0 168,32.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,-64.0 168,-32.0 112,0.0 56,-32.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,0.0 56,32.0 56,96.0 0,64.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,0.0 56,32.0 56,96.0 112,64.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-32.0 112,0.0 56,32.0 0,0.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,-96.0 112,-64.0 112,0.0 56,-32.0"}
                fill={"#6FB3AD"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"168,-96.0 112,-64.0 112,0.0 168,-32.0"}
                fill={"#3F857F"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"112,-128.0 168,-96.0 112,-64.0 56,-96.0"}
                fill={"#B5E0DB"}
                stroke={"#DDF1EE"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"-56,12.0 0,44.0 0,108 -56,76"}
                fill={"#E2C48A"}
                stroke={"#FBF1DA"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"56,12.0 0,44.0 0,108 56,76"}
                fill={"#B48D45"}
                stroke={"#FBF1DA"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
              <polygon
                points={"0,-20.0 56,12.0 0,44.0 -56,12.0"}
                fill={"#F5E3BA"}
                stroke={"#FBF1DA"}
                strokeWidth={"1"}
                strokeLinejoin={"round"}
              />
            </svg>
          </div>
          <div
            className={"mono"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "12px",
              fontWeight: "500",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#E2C48A",
            }}
          >
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E2C48A" }} />
            {t("Crece a tu ritmo", "Grow at your own pace")}
          </div>
        </div>
      </section>
      <section
        aria-label={t("Beneficios", "Benefits")}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: "24px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "flex-start",
            paddingTop: "28px",
            borderTop: "1px solid #2C3C4D",
          }}
        >
          <span
            style={{
              flex: "none",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(134,197,192,0.12)",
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
              <path d={"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"} />
              <path d={"m4 7.5 8 4.5 8-4.5M12 12v9"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{ fontSize: "20px", fontWeight: "600", letterSpacing: "-0.01em", color: "#FFFFFF" }}
            >
              {t("Empieza en pequeño", "Start small")}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", color: "#A9B6C1" }}>
              {t("Una función del negocio a la vez", "One business capability at a time")}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "flex-start",
            paddingTop: "28px",
            borderTop: "1px solid #2C3C4D",
          }}
        >
          <span
            style={{
              flex: "none",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(134,197,192,0.12)",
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
              <path d={"M20 11a8 8 0 0 0-14.5-4.6L4 8"} />
              <path d={"M4 3v5h5"} />
              <path d={"M4 13a8 8 0 0 0 14.5 4.6L20 16"} />
              <path d={"M20 21v-5h-5"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{ fontSize: "20px", fontWeight: "600", letterSpacing: "-0.01em", color: "#FFFFFF" }}
            >
              {t("Conserva la flexibilidad", "Stay flexible")}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", color: "#A9B6C1" }}>
              {t("Ingeniería sénior incluida", "Senior engineering included")}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "18px",
            alignItems: "flex-start",
            paddingTop: "28px",
            borderTop: "1px solid #2C3C4D",
          }}
        >
          <span
            style={{
              flex: "none",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(134,197,192,0.12)",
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
              <path d={"M9 15 15 9"} />
              <path d={"M11 6.5 12.6 5a4 4 0 0 1 5.7 5.7L16.8 12.3"} />
              <path d={"M13 17.5 11.4 19a4 4 0 0 1-5.7-5.7L7.2 11.7"} />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{ fontSize: "20px", fontWeight: "600", letterSpacing: "-0.01em", color: "#FFFFFF" }}
            >
              {t("Conecta tus aplicaciones", "Connect your apps")}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", color: "#A9B6C1" }}>
              {t("Aprovecha lo que ya tienes", "Build on what you already have")}
            </div>
          </div>
        </div>
      </section>
      <section
        aria-labelledby={"contenido"}
        style={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <h2
          id={"contenido"}
          className={"mono"}
          style={{
            margin: "0",
            fontSize: "13px",
            fontWeight: "500",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#A9B6C1",
          }}
        >
          {t("Conoce Brilliant", "Explore Brilliant")}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: "12px",
          }}
        >
          <a
            href={"#chapter-1"}
            aria-current={"page"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #4E9C96",
              borderRadius: "14px",
              background: "rgba(134,197,192,0.08)",
              color: "#FFFFFF",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"01"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Una mejor manera", "A better way")}
            </span>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#86C5C0" }} />
          </a>
          <a
            href={"#chapter-2"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"02"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Por qué Brilliant", "Why Brilliant")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-3"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"03"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Tu ecosistema", "Your ecosystem")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-4"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"04"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>{"Brilliant Blocks"}</span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-5"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"05"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Horas de ingeniería", "Engineering hours")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-6"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"06"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Aprovecha lo que tienes", "Build on what you have")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-7"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"07"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Ejemplo de crecimiento", "Growth example")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-8"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"08"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Tu suscripción", "Your subscription")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
          <a
            href={"#chapter-9"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              minHeight: "64px",
              padding: "12px 20px",
              boxSizing: "border-box",
              border: "1px solid #1F2D3B",
              borderRadius: "14px",
              background: "#0F1B28",
              color: "#EEF0EE",
              textDecoration: "none",
            }}
          >
            <span className={"mono"} style={{ fontSize: "13px", color: "#86C5C0" }}>
              {"09"}
            </span>
            <span style={{ flex: "1", fontSize: "16px", fontWeight: "500" }}>
              {t("Hablemos", "Let’s talk")}
            </span>
            <svg
              aria-hidden={"true"}
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#7D8B97"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M5 12h14M13 6l6 6-6 6"} />
            </svg>
          </a>
        </div>
      </section>
    </section>
  );
}
