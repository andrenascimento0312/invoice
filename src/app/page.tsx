import InvoiceForm from "@/components/invoice-form";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Header */}
      <header className="border-b border-border-color bg-bg-secondary/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center">
          <h1 className="text-lg font-bold text-accent-light">Platty</h1>
          <span className="text-text-muted text-sm mx-3 hidden sm:inline">
            |
          </span>
          <span className="text-text-secondary text-sm hidden sm:inline">
            Invoice Generator
          </span>
        </div>
      </header>

      <InvoiceForm />
    </main>
  );
}
