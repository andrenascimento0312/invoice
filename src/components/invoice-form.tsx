"use client";

import { useState, useEffect } from "react";
import { InvoiceData, Currency } from "@/lib/types";
import { createDefaultInvoice, formatCurrency } from "@/lib/utils";
import InvoicePreview from "./invoice-preview";
import dynamic from "next/dynamic";

const GeneratePDFButton = dynamic(() => import("./pdf/generate-pdf-button"), {
  ssr: false,
  loading: () => (
    <button
      disabled
      className="w-full py-3 rounded-lg bg-accent/50 text-white font-semibold"
    >
      Loading...
    </button>
  ),
});

import { STORAGE_KEY } from "@/lib/constants";

export default function InvoiceForm() {
  const [data, setData] = useState<InvoiceData>(createDefaultInvoice);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  function update(field: keyof InvoiceData, value: string | number) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function updateReceiver(field: string, value: string) {
    setData((prev) => ({
      ...prev,
      receiver: { ...prev.receiver, [field]: value },
    }));
  }

  function updatePayer(field: string, value: string) {
    setData((prev) => ({
      ...prev,
      payer: { ...prev.payer, [field]: value },
    }));
  }

  function handleClear() {
    const fresh = createDefaultInvoice();
    setData(fresh);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl mx-auto p-4 lg:p-8">
      {/* Form */}
      <div className="flex-1 space-y-6">
        {/* Invoice Details */}
        <Section title="Invoice Details" titleClassName="text-accent-light">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Invoice Number">
              <input
                type="text"
                value={data.invoiceNumber}
                onChange={(e) => update("invoiceNumber", e.target.value)}
              />
            </Field>
            <Field label="Currency">
              <select
                value={data.currency}
                onChange={(e) =>
                  update("currency", e.target.value as Currency)
                }
              >
                <option value="USD">USD ($)</option>
                <option value="AUD">AUD (A$)</option>
                <option value="BRL">BRL (R$)</option>
              </select>
            </Field>
            <Field label="Issue Date">
              <input
                type="date"
                value={data.issueDate}
                onChange={(e) => update("issueDate", e.target.value)}
              />
            </Field>
            <Field label="Due Date">
              <input
                type="date"
                value={data.dueDate}
                onChange={(e) => update("dueDate", e.target.value)}
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Amount">
              <input
                type="number"
                min="0"
                step="0.01"
                value={data.amount || ""}
                placeholder="0.00"
                onChange={(e) =>
                  update("amount", parseFloat(e.target.value) || 0)
                }
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Description">
              <textarea
                rows={3}
                value={data.description}
                placeholder="Service description..."
                onChange={(e) => update("description", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* Receiver */}
        <Section title="Receiver (From)" titleClassName="text-accent-light">
          <div className="space-y-3">
            <Field label="Full Name">
              <input
                type="text"
                value={data.receiver.fullName}
                onChange={(e) => updateReceiver("fullName", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={data.receiver.email}
                onChange={(e) => updateReceiver("email", e.target.value)}
              />
            </Field>
            <Field label="Address">
              <input
                type="text"
                value={data.receiver.address}
                onChange={(e) => updateReceiver("address", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* Payer */}
        <Section title="Payer (Bill To)" titleClassName="text-accent-light">
          <div className="space-y-3">
            <Field label="Full Name">
              <input
                type="text"
                value={data.payer.fullName}
                placeholder="Client name"
                onChange={(e) => updatePayer("fullName", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={data.payer.email}
                placeholder="client@company.com"
                onChange={(e) => updatePayer("email", e.target.value)}
              />
            </Field>
            <Field label="Address">
              <input
                type="text"
                value={data.payer.address}
                placeholder="Client address"
                onChange={(e) => updatePayer("address", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleClear}
            className="px-6 py-3 rounded-lg border border-border-color text-text-secondary hover:text-white hover:border-accent transition-colors cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="flex-1 lg:sticky lg:top-8 lg:self-start space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-secondary">
            Preview
          </h2>
          <span className="text-2xl font-bold text-accent-light">
            {formatCurrency(data.amount, data.currency)}
          </span>
        </div>
        <GeneratePDFButton data={data} />
        <InvoicePreview data={data} />
      </div>
    </div>
  );
}

function Section({
  title,
  titleClassName,
  children,
}: {
  title: string;
  titleClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-bg-secondary rounded-xl p-5 border border-border-color">
      <h2 className={`text-lg font-semibold mb-4 ${titleClassName ?? "text-accent"}`}>{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label>{label}</label>
      {children}
    </div>
  );
}
