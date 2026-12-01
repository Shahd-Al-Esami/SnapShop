# Snapaholic Shop

A responsive beauty e-commerce interface for makeup, skincare, haircare, and perfume in Lebanon. The project provides a polished shopping experience with product browsing, variant selection, cart management, and a Cash on Delivery checkout flow.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)

## Overview

Snapaholic Shop is a frontend beauty store featuring curated beauty products and fragrances. It includes category navigation, featured sections, brand listings, product tabs, search, quick-view modals, and a cart persisted in the user's browser.

## Features

- Visually engaging hero and announcement sections
- Makeup, skincare, haircare, perfume, and limited-edition categories
- Best Sellers and New Arrivals product tabs
- Shade and size variant selection
- Quick-view product modal
- Add-to-cart, quantity updates, and item removal
- Cart persistence with `localStorage`
- Cash on Delivery checkout in USD
- Validation for customer name, phone, region, and delivery address
- Delivery coverage across Lebanon with a 2–5 day estimate
- Responsive search, mobile navigation, and WhatsApp button
- Featured brands, FAQs, trust information, and product cards
- Fully responsive layouts for mobile, tablet, and desktop
- SEO metadata and social sharing tags

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- Swiper
- React Compiler and Babel
- Oxlint
- HTML5, CSS3, and JavaScript

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, normally:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

## Project Structure

```text
task4/
├── public/
├── src/
│   ├── assets/                # Images and videos
│   ├── components/
│   │   ├── constants/         # Products, categories, brands, and FAQs
│   │   ├── sections/          # Homepage sections
│   │   └── ui/                # Interface, cart, and checkout components
│   ├── hooks/                 # Custom React hooks
│   ├── App.jsx
│   ├── Layout.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cart and Checkout

- Matching cart items are combined based on the selected product and variant
- Cart data is stored locally under `snapaholicshop_cart_v1`
- Checkout is a frontend demo and does not submit orders to a backend
- The displayed payment method is Cash on Delivery in USD
- Successful checkout clears the cart and generates a local order reference

## Development Notes

- The project does not currently include an API, database, real payment gateway, or order management backend
- Connecting checkout confirmations to email, WhatsApp, or an admin dashboard requires a backend or external integration
- Product, category, brand, and FAQ data can be edited in `src/components/constants`

## Production Build

```bash
npm run build
```

The generated files are placed in `dist/` and can be deployed to Netlify, Vercel, or any static hosting provider that supports Vite applications.
