"use client";
import { useTranslations } from "next-intl";

import { APP_SHELL_THEME as T } from "@/lib/theme";
import { appCardStyle } from "@/components/ui/AppPrimitives";
import { Field, Select } from "@/components/ui/Field";
import { locales, menuLocales, type Locale } from "@/i18n/config";

export function DefaultsTab({
  defaultLocale,
  onChange,
  isPending,
}: {
  defaultLocale: Locale;
  onChange: (locale: Locale) => void;
  isPending: boolean;
}) {
  const tr = useTranslations("Ui.Admin");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ ...appCardStyle, padding: "24px" }}>
        <Field theme={T} label={tr("defaultLanguage")} hint={tr("defaultLanguageHint")}>
          <Select
            theme={T}
            value={defaultLocale}
            disabled={isPending}
            onChange={(event) => onChange(event.target.value as Locale)}
          >
            {menuLocales.map((locale) => (
              <option key={locale} value={locale}>
                {locales[locale].nativeName} ({locale})
              </option>
            ))}
          </Select>
        </Field>
      </div>
    </div>
  );
}
