"use client";

import { pdf } from "@react-pdf/renderer";
import { InvoiceData } from "@/lib/types";
import InvoicePDF from "./invoice-pdf";
import { useState } from "react";

export default function GeneratePDFButton({ data }: { data: InvoiceData }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const blob = await pdf(<InvoicePDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `invoice-${data.invoiceNumber}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="w-full py-3 rounded-lg bg-accent hover:bg-accent-light text-white hover:text-accent-dark font-semibold transition-colors disabled:opacity-50 cursor-pointer"
    >
      {loading ? "Generating..." : "Download PDF"}
    </button>
  );
}
