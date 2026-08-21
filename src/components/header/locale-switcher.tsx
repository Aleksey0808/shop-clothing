"use client";

import { useLocale } from "@/lib/i18n/context";
import { LOCALES, LOCALE_LABELS } from "@/lib/i18n/locales";
import { Popover, PopoverOption } from "@/components/ui/popover";

export function LocaleSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <Popover label={t("settings.language")} trigger={<span className="uppercase">{locale}</span>}>
      {(close) => (
        <>
          {LOCALES.map((code) => (
            <PopoverOption
              key={code}
              active={code === locale}
              onClick={() => {
                setLocale(code);
                close();
              }}
            >
              {LOCALE_LABELS[code]}
            </PopoverOption>
          ))}
        </>
      )}
    </Popover>
  );
}
