# Zasta Payments Panel

A simple React and Dashboard for manually matching incoming payments to invoices and configuring payment fees.

## Features

- Displays payment amount, sender, and reference number.
- Searches invoices by invoice number or customer name, with autocomplete suggestions.
- Requires the invoice customer name to match the payment sender before assignment.
- Splits a payment into platform, payment provider, and logistics fees.
- Calculates the remaining merchant amount as fee values change.
- Reviews the split in a confirmation modal before showing a success message.
- Displays service errors in an error modal and disables the interface while data is loading. Can only be seen, when activating the comments in the InvoiceServices.

## Requirements

- Node.js and npm
- I used Node v26.13.0 and npm 11.20.0

## Getting started

From the `my-app` directory, install dependencies and start the development server:

```bash
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

## Available scripts

Run these commands from `my-app`:

| Command | Description |
| --- | --- |
| `npm start` | Start the development server. |
| `npm test -- --watchAll=false` | Run the Jest and React Testing Library test suite once. |
| `npm run build` | Create an optimized production build in `build/`. |

## Data and services

Payment and invoice data are static fixtures in `src/data/`. The service classes in `src/services/` return typed data after a simulated one-second delay; no external API or database is required.

## Project structure

```text
src/
  app/          Application entry component
  components/   Payment, invoice, fee, and modal UI
  data/         Sample payments and invoices
  hooks/        Data-loading hooks
  services/     Fixture-backed service classes
  types.ts      Shared payment and invoice types
```

## Technology

- React
- TypeScript
- Tailwind CSS
- Jest and React Testing Library
