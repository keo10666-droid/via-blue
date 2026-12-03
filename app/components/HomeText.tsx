"use client";

import { useSiteLocale } from "./LocaleProvider";
import { frenchHomeText } from "@/lib/frenchHomeCopy";
import { romanianHomeText } from "@/lib/romanianHomeCopy";
import { germanHomeText } from "@/lib/germanHomeCopy";
import { russianHomeText } from "@/lib/russianHomeCopy";
import { italianHomeText } from "@/lib/italianHomeCopy";

type HomeTextProps = {
  en: string;
  de?: string;
  fr?: string;
  ro?: string;
  ru?: string;
  it?: string;
  className?: string;
};

export default function HomeText({ en, de, fr, ro, ru, it, className }: HomeTextProps) {
  const { locale: language } = useSiteLocale();
  const translated = (value: string, translate: (source: string) => string) => {
    const exact = translate(value);
    if (exact !== value) return exact;
    return translate(value.endsWith(".") ? value : `${value}.`);
  };

  const result = language === "it"
    ? (it ?? italianHomeText(en))
    : language === "de"
      ? (de ?? translated(en, germanHomeText))
      : language === "fr"
        ? (fr ?? translated(en, frenchHomeText))
        : language === "ro"
          ? (ro ?? translated(en, romanianHomeText))
          : language === "ru"
            ? (ru ?? translated(en, russianHomeText))
            : en;

  return <span className={className}>{result}</span>;
}
