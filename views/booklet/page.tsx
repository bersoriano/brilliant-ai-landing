import type { Locale } from "@/lib/locale";
import { BookletReader } from "./BookletReader";
import "./booklet.css";

export default function Booklet({ locale }: { locale: Locale }) {
  return <BookletReader key={locale} locale={locale} />;
}
