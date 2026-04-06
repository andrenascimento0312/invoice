/**
 * Domain types for the Platty Invoice Generator.
 *
 * Follows the Single Responsibility Principle — each type
 * represents a single, well-defined concept in the invoice domain.
 */

/** Supported currencies for invoice generation. */
export type Currency = "BRL" | "USD" | "AUD";

/** Contact information for a person or entity on the invoice. */
export interface PersonInfo {
  fullName: string;
  email: string;
  address: string;
}

/** Complete invoice data model. */
export interface InvoiceData {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: Currency;
  amount: number;
  description: string;
  receiver: PersonInfo;
  payer: PersonInfo;
}

/** Currency display configuration. */
export interface CurrencyConfig {
  symbol: string;
  locale: string;
  name: string;
}
