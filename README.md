# MyShop - Dynamic React E-Commerce Storefront

A fast, fully responsive server-less e-commerce web application built using the modern React frontend architecture. This project showcases advanced global state architecture using Redux Toolkit to power real-time shopping cart workflows, item quantity modifications, and dynamic checkout states.

---

## ⚡ Key Features & Engineering Highlights

* **Global State Management:** Orchestrates complex application states (adding items, managing persistent counts, real-time total price processing) using decoupled **Redux Toolkit Slices**.
* **Dynamic Cart Operations:** Seamless user experience allowing real-time increments, decrements, and total item purging natively within the checkout screen.
* **Modern Tooling & Performance:** Scaffolded with **Vite** for blazing-fast Hot Module Replacement (HMR) and optimized build bundling.
* **Responsive Fluid Design:** Built with fluid grid styling parameters ensuring production-grade usability across mobile devices, tablets, and desktop displays.
* **Simulated Checkout Flow:** Features an integrated transactional safety alert notifying users immediately upon successful local order placement.

---

## 🛠️ Technology Stack

* **Core Framework:** React 18+
* **Build Engine:** Vite
* **State Management Architecture:** Redux Toolkit (`@reduxjs/toolkit` & `react-redux`)
* **Component Styling:** Tailwind CSS / Modern CSS Flexbox & Grids
* **Package Management:** npm

---

## 📂 Architecture Mapping

```text
├── public/              # Global static asset arrays
├── src/                 # Application source root
│   ├── assets/          # Project vector paths (SVGs, brand imagery)
│   ├── redux/           # Global state configuration data
│   │   └── AddToCart.jsx # Redux Toolkit slice managing product/cart states
│   ├── App.css          # Core design layouts and application grids
│   ├── App.jsx          # Principal root route wrapper and shell setup
│   ├── CartList.jsx     # Checkout template mapping cart line items & quantity overrides
│   ├── Header.jsx       # Persistent responsive navigational bar with live cart tallying
│   ├── index.css        # Fundamental viewport baseline styling definitions
│   ├── main.jsx         # System entry point initializing the Redux Store Provider
│   └── Product.jsx      # Reusable single product item presentation template
├── .gitignore           # File tracking exceptions for secure sync operations
├── eslint.config.js     # Code quality static analysis parameters
├── index.html           # Main document entry shell
├── package.json         # Manifest defining library dependencies and execution scripts
├── README.md            # Project operational blueprint and structural guide
└── vite.config.js       # Vite configuration environment bindings