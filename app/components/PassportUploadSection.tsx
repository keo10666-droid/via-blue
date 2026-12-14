"use client";

import { useState } from "react";
import {
  CheckCircle2,
  FileImage,
  FileText,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";

type Locale = "en" | "de" | "fr" | "ro" | "ru" | "it" | "pl";

type Props = {
  passengerCount: number;
  files: Array<File | null>;
  onChange: (files: Array<File | null>) => void;
  showErrors: boolean;
  locale?: Locale;
};

const MAX_FILE_BYTES = 1.2 * 1024 * 1024;
const MAX_TOTAL_BYTES = 3.7 * 1024 * 1024;

const copy: Record<Locale, {
  title: string;
  subtitle: string;
  passenger: string;
  upload: string;
  replace: string;
  accepted: string;
  privacy: string;
  required: string;
  invalid: string;
  fileTooLarge: string;
  totalTooLarge: string;
  optimizing: string;
}> = {
  en: {
    title: "Passport Documents",
    subtitle: "Upload one clear passport copy for every traveler",
    passenger: "Passenger",
    upload: "Choose passport file",
    replace: "Replace file",
    accepted: "JPG, PNG or PDF · Up to 1.2 MB per file",
    privacy: "Your passport files are sent directly to Via Blue by email and are not saved in our database or file storage.",
    required: "A passport copy is required for this passenger.",
    invalid: "Please choose a JPG, PNG or PDF file.",
    fileTooLarge: "This file is too large. The maximum size is 1.2 MB.",
    totalTooLarge: "The combined passport files are too large. Please use clearer, smaller files (3.7 MB total maximum).",
    optimizing: "Preparing file…",
  },
  de: {
    title: "Reisepass-Dokumente",
    subtitle: "Bitte laden Sie für jeden Reisenden eine gut lesbare Passkopie hoch",
    passenger: "Reisender",
    upload: "Passdatei auswählen",
    replace: "Datei ersetzen",
    accepted: "JPG, PNG oder PDF · Max. 1,2 MB pro Datei",
    privacy: "Ihre Passdateien werden direkt per E-Mail an Via Blue gesendet und nicht in unserer Datenbank oder im Dateispeicher gespeichert.",
    required: "Für diesen Reisenden ist eine Passkopie erforderlich.",
    invalid: "Bitte wählen Sie eine JPG-, PNG- oder PDF-Datei.",
    fileTooLarge: "Die Datei ist zu groß. Die maximale Größe beträgt 1,2 MB.",
    totalTooLarge: "Die Passdateien sind insgesamt zu groß. Bitte verwenden Sie kleinere Dateien (max. 3,7 MB insgesamt).",
    optimizing: "Datei wird vorbereitet…",
  },
  fr: {
    title: "Documents de passeport",
    subtitle: "Ajoutez une copie lisible du passeport de chaque voyageur",
    passenger: "Voyageur",
    upload: "Choisir le fichier du passeport",
    replace: "Remplacer le fichier",
    accepted: "JPG, PNG ou PDF · 1,2 Mo maximum par fichier",
    privacy: "Vos passeports sont envoyés directement à Via Blue par e-mail et ne sont enregistrés ni dans notre base de données ni dans notre stockage.",
    required: "Une copie du passeport est obligatoire pour ce voyageur.",
    invalid: "Veuillez choisir un fichier JPG, PNG ou PDF.",
    fileTooLarge: "Ce fichier est trop volumineux. Taille maximale : 1,2 Mo.",
    totalTooLarge: "Les fichiers sont trop volumineux au total. Veuillez choisir des fichiers plus légers (3,7 Mo maximum au total).",
    optimizing: "Préparation du fichier…",
  },
  ro: {
    title: "Documente de pașaport",
    subtitle: "Încarcă o copie clară a pașaportului pentru fiecare călător",
    passenger: "Pasager",
    upload: "Alege fișierul pașaportului",
    replace: "Înlocuiește fișierul",
    accepted: "JPG, PNG sau PDF · Maximum 1,2 MB per fișier",
    privacy: "Pașapoartele sunt trimise direct către Via Blue prin e-mail și nu sunt salvate în baza noastră de date sau în spațiul de stocare.",
    required: "Este necesară o copie a pașaportului pentru acest pasager.",
    invalid: "Alege un fișier JPG, PNG sau PDF.",
    fileTooLarge: "Fișierul este prea mare. Dimensiunea maximă este de 1,2 MB.",
    totalTooLarge: "Fișierele sunt prea mari în total. Alege fișiere mai mici (maximum 3,7 MB în total).",
    optimizing: "Se pregătește fișierul…",
  },
  it: {
    title: "Documenti del passaporto",
    subtitle: "Carica una copia chiara del passaporto per ogni viaggiatore",
    passenger: "Passeggero",
    upload: "Scegli il file del passaporto",
    replace: "Sostituisci file",
    accepted: "JPG, PNG o PDF · Massimo 1,2 MB per file",
    privacy: "I passaporti vengono inviati direttamente a Via Blue via e-mail e non vengono salvati nel nostro database o archivio file.",
    required: "È richiesta una copia del passaporto per questo passeggero.",
    invalid: "Scegli un file JPG, PNG o PDF.",
    fileTooLarge: "Il file è troppo grande. La dimensione massima è 1,2 MB.",
    totalTooLarge: "I file sono troppo grandi nel complesso. Scegli file più piccoli (massimo 3,7 MB in totale).",
    optimizing: "Preparazione del file…",
  },
  pl: {
    title: "Dokumenty paszportowe",
    subtitle: "Prześlij czytelną kopię paszportu każdego podróżnego",
    passenger: "Podróżny",
    upload: "Wybierz plik paszportu",
    replace: "Zastąp plik",
    accepted: "JPG, PNG lub PDF · Maks. 1,2 MB na plik",
    privacy: "Pliki paszportów są wysyłane bezpośrednio do Via Blue e-mailem i nie są zapisywane w naszej bazie danych ani magazynie plików.",
    required: "Kopia paszportu tego podróżnego jest wymagana.",
    invalid: "Wybierz plik JPG, PNG lub PDF.",
    fileTooLarge: "Plik jest za duży. Maksymalny rozmiar to 1,2 MB.",
    totalTooLarge: "Łączny rozmiar plików jest zbyt duży. Wybierz mniejsze pliki (maksymalnie 3,7 MB łącznie).",
    optimizing: "Przygotowywanie pliku…",
  },
  ru: {
    title: "Паспортные документы",
    subtitle: "Загрузите чёткую копию паспорта каждого путешественника",
    passenger: "Пассажир",
    upload: "Выбрать файл паспорта",
    replace: "Заменить файл",
    accepted: "JPG, PNG или PDF · До 1,2 МБ на файл",
    privacy: "Копии паспортов отправляются напрямую в Via Blue по электронной почте и не сохраняются в базе данных или файловом хранилище.",
    required: "Для этого пассажира необходимо загрузить копию паспорта.",
    invalid: "Выберите файл JPG, PNG или PDF.",
    fileTooLarge: "Файл слишком большой. Максимальный размер — 1,2 МБ.",
    totalTooLarge: "Общий размер файлов слишком велик. Выберите файлы меньшего размера (не более 3,7 МБ).",
    optimizing: "Подготовка файла…",
  },
};

async function optimizeImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || typeof createImageBitmap === "undefined") {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");

    if (!context) {
      bitmap.close();
      return file;
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.84)
    );

    if (!blob) return file;

    const baseName = file.name.replace(/\.[^.]+$/, "") || "passport";
    return new File([blob], `${baseName}.jpg`, {
      type: "image/jpeg",
      lastModified: file.lastModified,
    });
  } catch {
    return file;
  }
}

export default function PassportUploadSection({
  passengerCount,
  files,
  onChange,
  showErrors,
  locale = "en",
}: Props) {
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState("");
  const t = copy[locale];
  const selectedCount = Array.from({ length: passengerCount }, (_, index) => files[index])
    .filter(Boolean).length;

  const handleFile = async (index: number, selected: File | undefined) => {
    if (!selected) return;
    setUploadError("");

    const extension = selected.name.toLowerCase();
    const validType =
      selected.type === "image/jpeg" ||
      selected.type === "image/png" ||
      selected.type === "application/pdf" ||
      /\.(jpe?g|png|pdf)$/.test(extension);

    if (!validType) {
      setUploadError(t.invalid);
      return;
    }

    setUploadingIndex(index);
    try {
      const prepared = selected.type.startsWith("image/") || /\.(jpe?g|png)$/.test(extension)
        ? await optimizeImage(selected)
        : selected;

      if (prepared.size > MAX_FILE_BYTES) {
        setUploadError(t.fileTooLarge);
        return;
      }

      const next = Array.from({ length: passengerCount }, (_, i) => files[i] ?? null);
      next[index] = prepared;

      const totalBytes = next.reduce((sum, file) => sum + (file?.size ?? 0), 0);
      if (totalBytes > MAX_TOTAL_BYTES) {
        setUploadError(t.totalTooLarge);
        return;
      }

      onChange(next);
    } finally {
      setUploadingIndex(null);
    }
  };

  const removeFile = (index: number) => {
    const next = Array.from({ length: passengerCount }, (_, i) => files[i] ?? null);
    next[index] = null;
    onChange(next);
    setUploadError("");
  };

  return (
    <section className="mb-8 overflow-hidden rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.055)] md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#071a36] text-orange-300 shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#071a36]">{t.title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{t.subtitle}</p>
          </div>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
          <span className="text-[#0b2b5c]">{selectedCount}/{passengerCount}</span>
          <span>{locale === "ru" ? "пассажиров" : locale === "fr" ? "voyageurs" : locale === "de" ? "Reisende" : locale === "ro" ? "pasageri" : locale === "it" ? "passeggeri" : "passengers"}</span>
        </div>
      </div>

      <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        {Array.from({ length: passengerCount }, (_, index) => {
          const file = files[index] ?? null;
          const isUploading = uploadingIndex === index;
          const isPdf = file?.type === "application/pdf";

          return (
            <div key={index} className={`box-border min-w-0 w-full max-w-full overflow-hidden rounded-2xl border p-4 transition-colors ${showErrors && !file ? "border-red-200 bg-red-50/40" : "border-slate-200 bg-slate-50/70"}`}>
              <div className="mb-3 flex min-w-0 items-center justify-between gap-3">
                <span className="text-sm font-bold text-slate-800">{t.passenger} {index + 1}</span>
                {file ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    {locale === "ru" ? "Готово" : locale === "fr" ? "Ajouté" : locale === "de" ? "Hinzugefügt" : locale === "ro" ? "Adăugat" : locale === "it" ? "Caricato" : "Added"}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {locale === "ru" ? "Обязательно" : locale === "fr" ? "Obligatoire" : locale === "de" ? "Erforderlich" : locale === "ro" ? "Obligatoriu" : locale === "it" ? "Obbligatorio" : "Required"}
                  </span>
                )}
              </div>

              <label
                htmlFor={`passport-upload-${index}`}
                className="box-border flex min-h-[82px] w-full min-w-0 max-w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-dashed border-slate-300 bg-white px-3 py-3 transition hover:border-orange-300 hover:bg-orange-50/30"
              >
                <input
                  id={`passport-upload-${index}`}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  className="sr-only"
                  disabled={isUploading}
                  onChange={(event) => {
                    void handleFile(index, event.target.files?.[0]);
                    event.currentTarget.value = "";
                  }}
                />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b2b5c]">
                  {isUploading ? <UploadCloud className="h-5 w-5 animate-pulse" /> : isPdf ? <FileText className="h-5 w-5" /> : file ? <FileImage className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
                </span>
                <span className="min-w-0 flex-1 overflow-hidden">
                  <span className="block max-w-full truncate text-xs font-bold text-slate-700">
                    {isUploading ? t.optimizing : file?.name || t.upload}
                  </span>
                  <span className="mt-1 block text-[10px] leading-4 text-slate-400">
                    {file ? `${(file.size / 1024).toFixed(0)} KB` : t.accepted}
                  </span>
                </span>
                {file && (
                  <span className="shrink-0 whitespace-nowrap text-[10px] font-bold text-orange-600">{t.replace}</span>
                )}
              </label>

              {file && (
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-red-600"
                >
                  <X className="h-3.5 w-3.5" />
                  {locale === "ru" ? "Удалить" : locale === "fr" ? "Supprimer" : locale === "de" ? "Entfernen" : locale === "ro" ? "Elimină" : locale === "it" ? "Rimuovi" : locale === "pl" ? "Usuń" : "Remove"}
                </button>
              )}

              {showErrors && !file && (
                <p className="mt-2 text-[11px] font-semibold text-red-600">{t.required}</p>
              )}
            </div>
          );
        })}
      </div>

      {uploadError && (
        <p role="alert" className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {uploadError}
        </p>
      )}

      <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-blue-50/70 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0b2b5c]" />
        <p className="text-[11px] leading-5 text-slate-600">{t.privacy}</p>
      </div>
    </section>
  );
}
