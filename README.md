# Platty Invoice Generator

A lightweight web application for generating professional PDF invoices with Platty's brand identity.

## Features

- **Invoice Form**: Fill in invoice details, receiver, and payer information
- **Live Preview**: Real-time HTML preview of the invoice as you type
- **PDF Generation**: Download professional PDF invoices with one click
- **Multi-Currency**: Support for USD, AUD, and BRL with locale-aware formatting
- **Auto-Save**: Form data persists in localStorage across sessions
- **Pre-filled Sender**: Platty's info comes pre-filled as the default receiver

## Tech Stack

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Framework      | Next.js 16 (App Router)             |
| Language       | TypeScript                          |
| Styling        | Tailwind CSS v4                     |
| PDF Generation | @react-pdf/renderer (client-side)   |
| Font           | Inter (Google Fonts)                |
| Testing        | Vitest + React Testing Library      |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch
```

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (Inter font, dark theme)
│   ├── page.tsx                # Main page with header + form
│   └── globals.css             # Tailwind + brand CSS variables
├── components/
│   ├── invoice-form.tsx        # Main form component (client-side)
│   ├── invoice-preview.tsx     # Live HTML preview
│   └── pdf/
│       ├── invoice-pdf.tsx     # PDF document (@react-pdf/renderer)
│       └── generate-pdf-button.tsx  # Download trigger button
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── constants.ts            # Brand colors, currencies, defaults
│   └── utils.ts                # Formatting & generation utilities
└── __tests__/
    ├── setup.ts                # Vitest setup (jest-dom matchers)
    ├── utils.test.ts           # Unit tests for utility functions
    └── invoice-preview.test.tsx # Component tests for preview
```

## Architecture

The project follows a clean separation of concerns:

- **Domain Layer** (`lib/types.ts`): Pure TypeScript interfaces defining the invoice data model
- **Application Layer** (`lib/utils.ts`, `lib/constants.ts`): Business logic (currency formatting, invoice number generation) and configuration
- **Presentation Layer** (`components/`): React components for form, preview, and PDF output
- **Infrastructure** (`pdf/`): PDF generation using @react-pdf/renderer, isolated from the UI

### Design Principles

- **Single Responsibility**: Each module has one clear purpose
- **Open/Closed**: Currency configs and brand constants are extensible without modifying core logic
- **Dependency Inversion**: Components depend on types/interfaces, not concrete implementations
- **No unnecessary abstractions**: Simple is better than clever

## Brand Identity

| Token           | Value     | Usage                    |
| --------------- | --------- | ------------------------ |
| Accent          | `#6C63FF` | Headers, labels, buttons |
| Background      | `#0A0A0F` | Page background          |
| Card Background | `#12121A` | Form sections            |
| Border          | `#2A2A3E` | Input borders, dividers  |
| Text Primary    | `#FFFFFF` | Headings, values         |
| Text Secondary  | `#A0A0B8` | Labels, descriptions     |

## License

Private - Platty Tech
