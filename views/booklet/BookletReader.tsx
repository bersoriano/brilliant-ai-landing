"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/locale";
import Cover from "./chapters/Cover";
import WhyBrilliant from "./chapters/WhyBrilliant";
import Ecosystem from "./chapters/Ecosystem";
import BlockBuilder from "./chapters/BlockBuilder";
import EngineeringHours from "./chapters/EngineeringHours";
import Reuse from "./chapters/Reuse";
import Growth from "./chapters/Growth";
import Subscription from "./chapters/Subscription";
import Contact from "./chapters/Contact";

const chapters = [
  { name: ["A better way", "Una mejor manera"], Page: Cover },
  { name: ["Why Brilliant", "Por qué Brilliant"], Page: WhyBrilliant },
  { name: ["Your ecosystem", "Tu ecosistema"], Page: Ecosystem },
  { name: ["Brilliant Blocks", "Brilliant Blocks"], Page: BlockBuilder },
  { name: ["Engineering hours", "Horas de ingeniería"], Page: EngineeringHours },
  { name: ["Build on what you have", "Aprovecha lo que tienes"], Page: Reuse },
  { name: ["Growth example", "Ejemplo de crecimiento"], Page: Growth },
  { name: ["Your subscription", "Tu suscripción"], Page: Subscription },
  { name: ["Let’s talk", "Hablemos"], Page: Contact },
];

function chapterFromHash() {
  const match = /^#chapter-([1-9])$/.exec(window.location.hash);
  return match ? Number(match[1]) - 1 : 0;
}

export function BookletReader({ locale }: { locale: Locale }) {
  const [chapter, setChapter] = useState(0);
  const main = useRef<HTMLElement>(null);
  const spanish = locale === "es";
  const t = (es: string, en: string) => (spanish ? es : en);
  const name = (i: number) => chapters[i].name[spanish ? 1 : 0];
  const jump = (i: number) => "#chapter-" + (i + 1);
  const number = (i: number) => String(i + 1).padStart(2, "0");

  useLayoutEffect(() => {
    const stage = main.current;
    const page = stage?.querySelector<HTMLElement>(".chapter:not([hidden])");
    if (!stage || !page || typeof ResizeObserver === "undefined") return;

    stage.dataset.fit = "true";
    function fitChapter() {
      if (!stage || !page || !page.offsetHeight) return;
      // Transforms leave these layout dimensions intact when the scale changes.
      const scale = Math.min(1, stage.clientWidth / page.scrollWidth, stage.clientHeight / page.scrollHeight);
      page.style.setProperty("--chapter-scale", String(scale));
    }
    fitChapter();
    const observer = new ResizeObserver(fitChapter);
    observer.observe(stage);
    observer.observe(page);
    return () => {
      observer.disconnect();
      delete stage.dataset.fit;
      page.style.removeProperty("--chapter-scale");
    };
  }, [chapter]);

  useEffect(() => {
    const readChapter = () => {
      if (window.location.hash && !/^#chapter-[1-9]$/.test(window.location.hash)) return;
      setChapter(chapterFromHash());
      main.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    setChapter(chapterFromHash());
    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      if (
        event.target instanceof Element &&
        event.target.closest("input,button,a,textarea,select,[contenteditable=true]")
      )
        return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const next = chapterFromHash() + (event.key === "ArrowLeft" ? -1 : 1);
      if (next >= 0 && next < chapters.length) {
        event.preventDefault();
        window.location.hash = jump(next);
      }
    }
    window.addEventListener("hashchange", readChapter);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("hashchange", readChapter);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const editionHash = chapter ? jump(chapter) : "";
  return (
    <div id="sales-booklet" className={chapter === 0 || chapter === chapters.length - 1 ? "night" : ""}>
      <header className="booklet-header">
        <a
          className="wordmark"
          href="#chapter-1"
          aria-label={t("Brilliant · portada", "Brilliant · cover")}
        >
          brilliant<span>.</span>dev
        </a>
        <nav className="chapter-nav" aria-label={t("Capítulos del folleto", "Booklet chapters")}>
          {chapters.map((_, i) => (
            <a
              key={i}
              href={jump(i)}
              aria-current={i === chapter ? "page" : undefined}
              data-visited={i < chapter}
              title={name(i)}
              aria-label={number(i) + " · " + name(i)}
            >
              <span />
            </a>
          ))}
        </nav>
        <div className="reader-tools">
          <div className="editions">
            <a
              href={"/booklet" + editionHash}
              hrefLang="en"
              lang="en"
              aria-label="English"
              aria-current={!spanish || undefined}
            >
              EN
            </a>
            <a
              href={"/es/booklet" + editionHash}
              hrefLang="es-MX"
              lang="es-MX"
              aria-label="Español"
              aria-current={spanish || undefined}
            >
              ES
            </a>
          </div>
          <button type="button" className="print-button" onClick={() => window.print()}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z" />
            </svg>
            {t("Imprimir / Guardar PDF", "Print / Save PDF")}
          </button>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        {chapters.map(({ Page }, i) => (
          <div
            className={"chapter" + (i === 0 || i === chapters.length - 1 ? " night" : "")}
            key={i}
            hidden={chapter !== i}
          >
            <Page t={t} />
          </div>
        ))}
      </main>
      <footer className="booklet-footer">
        {chapter > 0 ? (
          <a className="previous" href={jump(chapter - 1)}>
            ← {t("Atrás", "Back")}
          </a>
        ) : (
          <span className="previous" aria-disabled="true">
            ← {t("Atrás", "Back")}
          </span>
        )}
        <span className="position mono" aria-live="polite">
          {number(chapter)} / 09 <span>·</span> {name(chapter)}
        </span>
        {chapter < chapters.length - 1 ? (
          <a className="next" href={jump(chapter + 1)}>
            {t("Siguiente", "Next")} →
          </a>
        ) : (
          <span className="next" aria-disabled="true">
            {t("Siguiente", "Next")} →
          </span>
        )}
      </footer>
    </div>
  );
}
