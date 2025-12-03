# Resume Website

A clean, minimalist resume website built with Next.js and Tailwind CSS.

## Features

- **Responsive Design**: Looks great on mobile, tablet, and desktop.
- **Print Friendly**: Optimized styles for printing or saving as PDF.
- **Easy Customization**: Simply update `lib/data.ts` with your information.
- **Lightweight**: No backend, database, or authentication required.
- **Type Safe**: Built with TypeScript.

## Tech Stack

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Lucide React](https://lucide.dev/) (Icons)
- [Radix UI](https://www.radix-ui.com/) (Primitives)

## Getting Started

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

To personalize the resume, open `lib/data.ts` and update the `dummyResumeData` object with your details:

- **Header**: Name, contact info, social links.
- **Summary**: A brief professional summary.
- **Work Experience**: Your employment history.
- **Education**: Your educational background.
- **Skills**: A list of your technical skills.

## Building for Production

To create a production build:

```bash
pnpm run build
```

This will generate an optimized build of your application.
