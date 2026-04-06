import { Currency, CurrencyConfig, PersonInfo } from "./types";

/** Platty brand color palette. */
export const brand = {
  accent: "#005341",
  accentLight: "#DAFF99",
  accentDark: "#003D30",
  bgPrimary: "#0A0A0F",
  bgSecondary: "#12121A",
  bgTertiary: "#1A1A2E",
  textPrimary: "#FFFFFF",
  textSecondary: "#A0A0B8",
  textMuted: "#6B6B80",
  border: "#2A2A3E",
} as const;

/** Currency formatting configuration map. */
export const currencyConfig: Record<Currency, CurrencyConfig> = {
  USD: { symbol: "$", locale: "en-US", name: "US Dollar" },
  AUD: { symbol: "A$", locale: "en-AU", name: "Australian Dollar" },
  BRL: { symbol: "R$", locale: "pt-BR", name: "Brazilian Real" },
};

/** Default receiver (Platty) info, pre-filled in the form. */
export const defaultReceiver: PersonInfo = {
  fullName: "Platty Tech",
  email: "hello@platty.tech",
  address: "Sydney, NSW, Australia",
};

/** Default payer info, pre-filled in the form. */
export const defaultPayer: PersonInfo = {
  fullName: "PLATTY PTY LTD",
  email: "",
  address: "31 Langport Parade, Mudgeeraba, QLD 4213",
};

/** localStorage key for persisting invoice data between sessions. */
export const STORAGE_KEY = "platty-invoice-data";
