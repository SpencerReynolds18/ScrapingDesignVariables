# Azure Container App UI

A React web application replicating the Azure Portal's "Create Container App" interface, built with React, TypeScript, Vite, and shadcn/ui components styled according to the Azure design system.

## Features

- **Design System Integration**: Uses design tokens extracted from Figma variables
- **shadcn/ui Components**: Custom-styled shadcn components matching Azure Portal design
- **Responsive Layout**: Replicates the exact layout from the Figma design
- **Form Components**: Includes form fields, radio buttons, selects, and cards

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── azure/          # Azure-specific components
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── BreadcrumbBar.tsx
│   │   │   ├── BladeHeader.tsx
│   │   │   ├── TemplateCard.tsx
│   │   │   ├── FormField.tsx
│   │   │   └── FooterBar.tsx
│   │   └── ui/             # shadcn/ui base components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── radio-group.tsx
│   │       └── select.tsx
│   ├── lib/
│   │   ├── utils.ts        # Utility functions
│   │   └── design-system.ts # Design system tokens
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── design-system-variables.json  # Figma design tokens
└── tailwind.config.js      # Tailwind configuration
```

## Design System

The design system is based on variables extracted from Figma:

- **Colors**: Primary (#0078D4), text colors, neutral grays
- **Typography**: Segoe UI font family with specific sizes and weights
- **Spacing**: Card gaps, padding values
- **Shadows**: Elevation shadows matching Azure Portal

See `src/lib/design-system.ts` for the complete design token definitions.

## Components

### Azure Components

- **SiteHeader**: Top navigation bar with search and user controls
- **BreadcrumbBar**: Navigation breadcrumbs
- **BladeHeader**: Page header with title and actions
- **TemplateCard**: Card component for deployment source selection
- **FormField**: Reusable form field with label, input/select/radio support
- **FooterBar**: Bottom action bar with Next and Cancel buttons

### UI Components

All shadcn/ui components are customized to match the Azure design system:
- Button, Card, Input, Label, RadioGroup, Select

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Technologies

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Component library
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library

## Design Reference

This application replicates the design from:
- Figma File: ACA Simplification – Dilithium - Selenium
- Node ID: 6833-4505

All design tokens and variables are extracted from the Figma file and stored in `design-system-variables.json`.
