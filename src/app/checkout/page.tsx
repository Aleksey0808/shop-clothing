"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { clsx } from "clsx";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/checkout/stepper";
import { Field } from "@/components/checkout/field";
import { useCart } from "@/lib/cart/context";
import { useLocale } from "@/lib/i18n/context";
import { useCurrency } from "@/lib/currency/context";
import { pickLocale } from "@/lib/i18n/locales";

const SHIPPING_STANDARD_USD = 0;
const SHIPPING_EXPRESS_USD = 18;
const TAX_RATE = 0.07;

type PaymentMethod = "card" | "paypal" | "cod";
type ShippingMethod = "standard" | "express";

export default function CheckoutPage() {
  const router = useRouter();
  const { linesWithProducts, subtotalUSD, clearCart } = useCart();
  const { t, locale } = useLocale();
  const { format, currency } = useCurrency();

  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);

  const [contact, setContact] = useState({ email: "", phone: "" });
  const [shipping, setShipping] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    method: "standard" as ShippingMethod,
  });
  const [payment, setPayment] = useState({
    method: "card" as PaymentMethod,
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const hasBoysItems = linesWithProducts.some((l) => l.product.category === "boys");

  const shippingUSD = shipping.method === "express" ? SHIPPING_EXPRESS_USD : SHIPPING_STANDARD_USD;
  const taxUSD = useMemo(() => subtotalUSD * TAX_RATE, [subtotalUSD]);
  const totalUSD = subtotalUSD + shippingUSD + taxUSD;

  useEffect(() => {
    if (linesWithProducts.length === 0 && !placing) {
      router.replace("/cart");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linesWithProducts.length, placing]);

  const steps = [t("checkout.steps.contact"), t("checkout.steps.shipping"), t("checkout.steps.payment"), t("checkout.steps.review")];

  function handleStepSubmit(event: FormEvent) {
    event.preventDefault();
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function placeOrder() {
    setPlacing(true);
    const orderNumber = `COLT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    try {
      window.sessionStorage.setItem(
        "colt-last-order",
        JSON.stringify({ orderNumber, email: contact.email, totalUSD, currency })
      );
    } catch {
      // sessionStorage unavailable — confirmation page falls back to a generic message
    }
    clearCart();
    router.push("/checkout/confirmation");
  }

  if (linesWithProducts.length === 0) return null;

  return (
    <Container className="py-10 sm:py-14">
      <h1 className="font-display text-3xl sm:text-4xl">{t("checkout.title")}</h1>

      <div className="mt-8 mb-10">
        <Stepper steps={steps} current={step} />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <StepShell key="contact">
                <form onSubmit={handleStepSubmit} className="flex flex-col gap-4">
                  <h2 className="font-display text-xl">{t("checkout.contact.title")}</h2>
                  <Field
                    label={t("checkout.contact.email")}
                    type="email"
                    required
                    value={contact.email}
                    onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                  />
                  <Field
                    label={t("checkout.contact.phone")}
                    type="tel"
                    required
                    value={contact.phone}
                    onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                  />
                  {hasBoysItems && (
                    <p className="rounded-lg bg-accent-soft px-4 py-3 text-xs leading-relaxed text-fg">
                      {t("checkout.contact.minorNote")}
                    </p>
                  )}
                  <Button type="submit" size="lg" className="mt-2 self-start">
                    {t("checkout.continue")}
                  </Button>
                </form>
              </StepShell>
            )}

            {step === 1 && (
              <StepShell key="shipping">
                <form onSubmit={handleStepSubmit} className="flex flex-col gap-4">
                  <h2 className="font-display text-xl">{t("checkout.shipping.title")}</h2>
                  <Field
                    label={t("checkout.shipping.fullName")}
                    required
                    value={shipping.fullName}
                    onChange={(e) => setShipping((s) => ({ ...s, fullName: e.target.value }))}
                  />
                  <Field
                    label={t("checkout.shipping.address")}
                    required
                    value={shipping.address}
                    onChange={(e) => setShipping((s) => ({ ...s, address: e.target.value }))}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Field
                      label={t("checkout.shipping.city")}
                      required
                      value={shipping.city}
                      onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))}
                    />
                    <Field
                      label={t("checkout.shipping.postalCode")}
                      required
                      value={shipping.postalCode}
                      onChange={(e) => setShipping((s) => ({ ...s, postalCode: e.target.value }))}
                    />
                  </div>
                  <Field
                    label={t("checkout.shipping.country")}
                    required
                    value={shipping.country}
                    onChange={(e) => setShipping((s) => ({ ...s, country: e.target.value }))}
                  />

                  <fieldset className="mt-2 flex flex-col gap-2">
                    <legend className="mb-1 text-sm font-medium">{t("checkout.shipping.method")}</legend>
                    <ShippingOption
                      checked={shipping.method === "standard"}
                      onSelect={() => setShipping((s) => ({ ...s, method: "standard" }))}
                      label={t("checkout.shipping.standard")}
                      price={t("checkout.shipping.standardPrice")}
                    />
                    <ShippingOption
                      checked={shipping.method === "express"}
                      onSelect={() => setShipping((s) => ({ ...s, method: "express" }))}
                      label={t("checkout.shipping.express")}
                      price={format(SHIPPING_EXPRESS_USD)}
                    />
                  </fieldset>

                  <div className="mt-2 flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(0)}>
                      {t("checkout.back")}
                    </Button>
                    <Button type="submit" size="lg">
                      {t("checkout.continue")}
                    </Button>
                  </div>
                </form>
              </StepShell>
            )}

            {step === 2 && (
              <StepShell key="payment">
                <form onSubmit={handleStepSubmit} className="flex flex-col gap-4">
                  <h2 className="font-display text-xl">{t("checkout.payment.title")}</h2>
                  <fieldset className="flex flex-col gap-2">
                    <PaymentOption
                      checked={payment.method === "card"}
                      onSelect={() => setPayment((p) => ({ ...p, method: "card" }))}
                      label={t("checkout.payment.card")}
                    />
                    <PaymentOption
                      checked={payment.method === "paypal"}
                      onSelect={() => setPayment((p) => ({ ...p, method: "paypal" }))}
                      label={t("checkout.payment.paypal")}
                    />
                    <PaymentOption
                      checked={payment.method === "cod"}
                      onSelect={() => setPayment((p) => ({ ...p, method: "cod" }))}
                      label={t("checkout.payment.cod")}
                    />
                  </fieldset>

                  {payment.method === "card" && (
                    <div className="flex flex-col gap-4">
                      <Field
                        label={t("checkout.payment.cardNumber")}
                        required
                        inputMode="numeric"
                        placeholder="4242 4242 4242 4242"
                        value={payment.cardNumber}
                        onChange={(e) => setPayment((p) => ({ ...p, cardNumber: e.target.value }))}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Field
                          label={t("checkout.payment.expiry")}
                          required
                          placeholder="MM/YY"
                          value={payment.expiry}
                          onChange={(e) => setPayment((p) => ({ ...p, expiry: e.target.value }))}
                        />
                        <Field
                          label={t("checkout.payment.cvc")}
                          required
                          inputMode="numeric"
                          placeholder="123"
                          value={payment.cvc}
                          onChange={(e) => setPayment((p) => ({ ...p, cvc: e.target.value }))}
                        />
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-fg-muted">{t("checkout.payment.demoNote")}</p>

                  <div className="mt-2 flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      {t("checkout.back")}
                    </Button>
                    <Button type="submit" size="lg">
                      {t("checkout.continue")}
                    </Button>
                  </div>
                </form>
              </StepShell>
            )}

            {step === 3 && (
              <StepShell key="review">
                <h2 className="font-display text-xl">{t("checkout.review.title")}</h2>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {linesWithProducts.map((line) => (
                    <li key={`${line.slug}-${line.size}-${line.color ?? ""}`} className="flex items-center gap-4 py-4">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-surface">
                        <Image
                          src={line.product.images[0].src}
                          alt={pickLocale(line.product.images[0].alt, locale)}
                          fill
                          sizes="56px"
                          className="object-cover photo-grade"
                        />
                      </div>
                      <div className="flex-1 text-sm">
                        <p className="font-medium">{pickLocale(line.product.name, locale)}</p>
                        <p className="text-fg-muted">
                          {t("cart.size")} {line.size} · {t("cart.quantity")} {line.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium">{format(line.product.priceUSD * line.quantity)}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs text-fg-muted">{t("checkout.review.currencyNote")}</p>
                <p className="mt-2 text-xs text-fg-muted">{t("checkout.review.termsNote")}</p>

                <div className="mt-6 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>
                    {t("checkout.back")}
                  </Button>
                  <Button type="button" size="lg" onClick={placeOrder}>
                    {t("checkout.placeOrder")}
                  </Button>
                </div>
              </StepShell>
            )}
          </AnimatePresence>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg">{t("checkout.review.items")}</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Row label={t("checkout.review.subtotal")} value={format(subtotalUSD)} />
            <Row label={t("checkout.review.shipping")} value={shippingUSD === 0 ? t("checkout.shipping.standardPrice") : format(shippingUSD)} />
            <Row label={t("checkout.review.tax")} value={format(taxUSD)} />
            <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
              <span className="font-medium">{t("checkout.review.total")}</span>
              <span className="font-display text-xl">{format(totalUSD)}</span>
            </div>
          </div>
          <Link href="/cart" className="mt-4 block text-center text-xs text-fg-muted hover:text-fg">
            {t("cart.viewCart")}
          </Link>
        </aside>
      </div>
    </Container>
  );
}

function StepShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      {children}
    </motion.div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-fg-muted">
      <span>{label}</span>
      <span className="text-fg">{value}</span>
    </div>
  );
}

function ShippingOption({
  checked,
  onSelect,
  label,
  price,
}: {
  checked: boolean;
  onSelect: () => void;
  label: string;
  price: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        "flex items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors",
        checked ? "border-accent bg-accent-soft" : "border-border hover:border-fg"
      )}
    >
      <span className="flex items-center gap-3">
        <span
          className={clsx(
            "flex h-4 w-4 items-center justify-center rounded-full border-2",
            checked ? "border-accent" : "border-fg-muted"
          )}
        >
          {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
        </span>
        {label}
      </span>
      <span className="font-medium">{price}</span>
    </button>
  );
}

function PaymentOption({ checked, onSelect, label }: { checked: boolean; onSelect: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        "flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
        checked ? "border-accent bg-accent-soft" : "border-border hover:border-fg"
      )}
    >
      <span
        className={clsx(
          "flex h-4 w-4 items-center justify-center rounded-full border-2",
          checked ? "border-accent" : "border-fg-muted"
        )}
      >
        {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
      </span>
      {label}
    </button>
  );
}
