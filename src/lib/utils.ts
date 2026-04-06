import { Currency, InvoiceData } from "./types";
import { currencyConfig, defaultReceiver, defaultPayer } from "./constants";

/**
 * Generate a unique invoice number in the format PLT-YYMM-XXXX.
 *
 * Uses current date for year/month prefix and a random 4-digit suffix
 * to minimize collision probability for typical usage volumes.
 */
export function generateInvoiceNumber(): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `PLT-${year}${month}-${rand}`;
}

/**
 * Format a numeric amount as a localized currency string.
 *
 * Uses `Intl.NumberFormat` for locale-aware formatting:
 * - USD: $1,000.00
 * - AUD: A$1,000.00
 * - BRL: R$ 1.000,00
 */
export function formatCurrency(amount: number, currency: Currency): string {
  const config = currencyConfig[currency];
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Return today's date as an ISO string (YYYY-MM-DD). */
export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

/** Return a future date as an ISO string, offset by the given number of days. */
export function dueDateISO(days = 30): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

/** Create a default InvoiceData with auto-generated number and dates. */
export function createDefaultInvoice(): InvoiceData {
  return {
    invoiceNumber: generateInvoiceNumber(),
    issueDate: todayISO(),
    dueDate: dueDateISO(30),
    currency: "USD",
    amount: 0,
    description: "",
    receiver: { ...defaultReceiver },
    payer: { ...defaultPayer },
  };
}
