import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Locale } from "@/lib/locale";
import { BookletReader } from "./BookletReader";

export default async function Booklet({ locale }: { locale: Locale }) {
  const directory = path.join(process.cwd(), "views/booklet");
  const [markup, colorsAndLayout] = await Promise.all([
    readFile(path.join(directory, locale + ".html"), "utf8"),
    readFile(path.join(directory, "booklet.css"), "utf8"),
  ]);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: colorsAndLayout }} />
      <BookletReader key={locale} locale={locale} markup={markup} />
    </>
  );
}
