# CreditX — Local Setup Guide

Follow these steps to recreate and run the project locally.

## 1) Create the Next.js App
```bash
npx create-next-app@latest creditx --ts --tailwind --app --eslint
```

## 2) Install Required Dependencies
```bash
cd creditx
npm install framer-motion recharts lucide-react clsx tailwind-merge class-variance-authority @radix-ui/react-slot
```

## 3) Replace the Generated Files
Copy the provided `app`, `components`, `lib`, and configuration files from this repository into your new project directory, replacing the defaults.

## 4) Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 5) Optional: Production Build
```bash
npm run build
npm start
```
