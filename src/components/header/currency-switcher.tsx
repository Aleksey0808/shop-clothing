"use client";

import { useCurrency } from "@/lib/currency/context";
import { CURRENCIES } from "@/lib/currency/rates";
import { useLocale } from "@/lib/i18n/context";
import { Popover, PopoverOption } from "@/components/ui/popover";

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  const { t } = useLocale();

  return (
    <Popover label={t("settings.currency")} trigger={<span>{currency}</span>}>
      {(close) => (
        <>
          {CURRENCIES.map((code) => (
            <PopoverOption
              key={code}
              active={code === currency}
              onClick={() => {
                setCurrency(code);
                close();
              }}
            >
              {code}
            </PopoverOption>
          ))}
        </>
      )}
    </Popover>
  );
}
