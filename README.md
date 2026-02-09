# Surface Prompt Generator

A fast, professional web app that generates structured AI prompts for interior surface visualisation. Built for designers and specifiers who need consistent, high-quality prompts for ChatGPT image editing workflows.

## What It Does

- Generates structured text prompts based on room type, surface reference codes, and realism level
- Outputs copy-ready prompts optimised for ChatGPT image editing
- Covers kitchens, bathrooms, offices, commercial spaces, and custom rooms
- Runs entirely client-side — no backend, no data stored

## How To Use

1. Select a room type
2. Enter your surface reference codes (cupboard, worktop, wall)
3. Add any custom notes
4. Choose realism level
5. Click **Generate Prompt**
6. Click **Copy Prompt** and paste into ChatGPT alongside your photograph

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Client-side only

## Getting Started

```bash
npm install
npm run dev
```

The app opens automatically at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/       # Reusable UI components
  config/           # App configuration (room options, defaults)
  templates/        # Prompt template engine
    kitchen.ts
    bathroom.ts
    commercial.ts
    office.ts
    custom.ts
    shared.ts       # Shared realism blocks
    index.ts        # Template registry and generator
  types/            # TypeScript type definitions
  App.tsx           # Main application
  main.tsx          # Entry point
```

## Licence

Private — internal use only.
