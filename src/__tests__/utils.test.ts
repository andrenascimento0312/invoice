import { describe, it, expect } from "vitest";
import {
  generateInvoiceNumber,
  formatCurrency,
  todayISO,
  dueDateISO,
  createDefaultInvoice,
} from "@/lib/utils";

describe("generateInvoiceNumber", () => {
  it("returns a string matching the PLT-YYMM-XXXX pattern", () => {
    const num = generateInvoiceNumber();
    expect(num).toMatch(/^PLT-\d{4}-\d{4}$/);
  });

  it("uses current year and month as prefix", () => {
    const now = new Date();
    const year = now.getFullYear().toString().slice(-2);
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const num = generateInvoiceNumber();
    expect(num).toContain(`PLT-${year}${month}-`);
  });

  it("generates different numbers on successive calls", () => {
    const numbers = new Set(
      Array.from({ length: 20 }, () => generateInvoiceNumber())
    );
    expect(numbers.size).toBeGreaterThan(1);
  });
});

describe("formatCurrency", () => {
  it("formats USD correctly", () => {
    const result = formatCurrency(1500, "USD");
    expect(result).toContain("1,500");
    expect(result).toContain("$");
  });

  it("formats BRL correctly", () => {
    const result = formatCurrency(1500, "BRL");
    expect(result).toContain("R$");
  });

  it("formats AUD correctly", () => {
    const result = formatCurrency(1500, "AUD");
    // AUD may format as "A$1,500.00" or "$1,500.00" depending on locale
    expect(result).toContain("$");
    expect(result).toContain("1,500");
  });

  it("includes two decimal places", () => {
    const result = formatCurrency(100, "USD");
    expect(result).toContain("100.00");
  });

  it("handles zero amount", () => {
    const result = formatCurrency(0, "USD");
    expect(result).toContain("0.00");
  });

  it("handles large amounts", () => {
    const result = formatCurrency(1000000, "USD");
    expect(result).toContain("1,000,000");
  });
});

describe("todayISO", () => {
  it("returns a date in YYYY-MM-DD format", () => {
    const today = todayISO();
    expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("returns today's date", () => {
    const today = todayISO();
    const expected = new Date().toISOString().split("T")[0];
    expect(today).toBe(expected);
  });
});

describe("dueDateISO", () => {
  it("returns a date 30 days in the future by default", () => {
    const due = dueDateISO();
    const expected = new Date();
    expected.setDate(expected.getDate() + 30);
    expect(due).toBe(expected.toISOString().split("T")[0]);
  });

  it("accepts a custom number of days", () => {
    const due = dueDateISO(15);
    const expected = new Date();
    expected.setDate(expected.getDate() + 15);
    expect(due).toBe(expected.toISOString().split("T")[0]);
  });
});

describe("createDefaultInvoice", () => {
  it("returns a valid InvoiceData object", () => {
    const invoice = createDefaultInvoice();
    expect(invoice).toHaveProperty("invoiceNumber");
    expect(invoice).toHaveProperty("issueDate");
    expect(invoice).toHaveProperty("dueDate");
    expect(invoice).toHaveProperty("currency", "USD");
    expect(invoice).toHaveProperty("amount", 0);
    expect(invoice).toHaveProperty("description", "");
  });

  it("pre-fills receiver with Platty defaults", () => {
    const invoice = createDefaultInvoice();
    expect(invoice.receiver.fullName).toBe("Platty Tech");
    expect(invoice.receiver.email).toBe("hello@platty.tech");
    expect(invoice.receiver.address).toContain("Sydney");
  });

  it("pre-fills payer with PLATTY PTY LTD defaults", () => {
    const invoice = createDefaultInvoice();
    expect(invoice.payer.fullName).toBe("PLATTY PTY LTD");
    expect(invoice.payer.address).toContain("Mudgeeraba");
  });

  it("sets issue date to today", () => {
    const invoice = createDefaultInvoice();
    expect(invoice.issueDate).toBe(todayISO());
  });

  it("sets due date to 30 days from today", () => {
    const invoice = createDefaultInvoice();
    expect(invoice.dueDate).toBe(dueDateISO(30));
  });
});
