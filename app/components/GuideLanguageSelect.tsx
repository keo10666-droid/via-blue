"use client";

import { useState } from "react";

type GuideLanguage =
  | "English"
  | "German"
  | "Russian"
  | "French"
  | "Italian"
  | "Spanish"
  | "Polish"
  | "Romanian"
  | "Dutch"
  | "Czech"
  | "Turkish"
  | "Portuguese"
  | "Lithuanian";

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  locale?: "en" | "pl";
};

const languages: Array<{ name: GuideLanguage; country: string }> = [
  { name: "English", country: "gb" },
  { name: "German", country: "de" },
  { name: "Russian", country: "ru" },
  { name: "French", country: "fr" },
  { name: "Italian", country: "it" },
  { name: "Spanish", country: "es" },
  { name: "Polish", country: "pl" },
  { name: "Romanian", country: "ro" },
  { name: "Dutch", country: "nl" },
  { name: "Czech", country: "cz" },
  { name: "Turkish", country: "tr" },
  { name: "Portuguese", country: "pt" },
  { name: "Lithuanian", country: "lt" },
];

function CountryFlag({ country, name }: { country: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/24x18/${country}.png`}
      srcSet={`https://flagcdn.com/48x36/${country}.png 2x`}
      alt={`${name} flag`}
      width={24}
      height={18}
      loading="lazy"
      className="h-[18px] w-6 shrink-0 rounded-[3px] object-cover shadow-sm"
    />
  );
}

export default function GuideLanguageSelect({
  id,
  value,
  onChange,
  invalid = false,
  locale = "en",
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = languages.find((language) => language.name === value);
  const languageLabel = (name: GuideLanguage) => locale === "pl" ? ({ English: "Angielski", German: "Niemiecki", Russian: "Rosyjski", French: "Francuski", Italian: "Włoski", Spanish: "Hiszpański", Polish: "Polski", Romanian: "Rumuński", Dutch: "Niderlandzki", Czech: "Czeski", Turkish: "Turecki", Portuguese: "Portugalski", Lithuanian: "Litewski" }[name]) : name;

  return (
    <div className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 text-left text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 ${
          invalid ? "border-red-400" : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          {selected ? (
            <>
              <CountryFlag country={selected.country} name={selected.name} />
              <span className="truncate">{languageLabel(selected.name)}</span>
            </>
          ) : (
            <span className="truncate text-slate-400">{locale === "pl" ? "Wybierz język" : "Choose language"}</span>
          )}
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.16)]"
        >
          {languages.map((language) => {
            const isSelected = value === language.name;
            return (
              <button
                key={language.name}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(language.name);
                  setIsOpen(false);
                }}
                className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                  isSelected
                    ? "bg-blue-50 font-bold text-blue-950"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <CountryFlag country={language.country} name={language.name} />
                <span className="flex-1">{languageLabel(language.name)}</span>
                {isSelected && (
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-orange-500" aria-hidden="true">
                    <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
