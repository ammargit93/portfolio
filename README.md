# Ammar Ansari — Developer Portfolio

A modern, high-performance, minimalist developer portfolio built for **Ammar Ansari**, a Backend & Infrastructure Engineer. The website showcases his background in building scalable APIs, distributed systems, and cloud-native architectures using Go, Python, PostgreSQL, and GCP.

## 🚀 Live Portfolio Features

- **Responsive & Minimalist Design**: Optimized for all screen sizes with smooth transitions, modern typography, and a sleek dark theme.
- **Detailed Experience & Internships**: Highlights roles at **Memeraki** (Shopify/GCP pipelines) and **Heeddata Inc.** (Rasa/LangChain RAG chatbot).
- **Core Projects Showcase**: Displays major projects including:
  - **EmberDB**: A persistent key-value database engine in Go with write-ahead logging (WAL).
  - **ReviewBot**: An AI-powered codebase QA and code review system built with Python, FastAPI, and ChromaDB.
  - **SecretsVault**: A secure microservice in Go utilizing envelope encryption with AWS KMS.
- **Open Source Contributions**: Highlights merged contributions to major projects like `python-poetry/poetry` (34k★).
- **Interactive Navigation & Contact**: Modern layout with quick access to social profiles and direct email contact.

---

## 🛠️ Portfolio Tech Stack

The portfolio website is built using the following modern web technologies:

- **Framework**: [TanStack Start](https://tanstack.com/router/latest/docs/start/overview) (SSR React application powered by TanStack Router)
- **Runtime & Package Manager**: [Bun](https://bun.sh/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom dark-themed CSS variables, glassmorphism effects, and glow filters.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## 📁 Project Structure

```text
├── .lovable/              # Lovable-specific configurations
├── src/
│   ├── components/        # Reusable React components (UI elements)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions and configurations
│   ├── routes/            # TanStack Start file-based routing
│   │   ├── __root.tsx     # Root layout wrapping the entire app
│   │   ├── index.tsx      # Main portfolio homepage route
│   │   └── README.md      # Routing documentation
│   ├── router.tsx         # Router instantiation
│   ├── server.ts          # Start server entry point
│   ├── start.ts           # Client-side hydration entry point
│   └── styles.css         # Global Tailwind CSS directives & theme design tokens
├── package.json           # Project dependencies and npm scripts
├── tsconfig.json          # TypeScript compiler configuration
└── vite.config.ts         # Vite bundler configuration with TanStack Router plugin
```

---

## 🏃 Getting Started

To run this portfolio website locally, follow these steps:

### Prerequisites

Ensure you have [Bun](https://bun.sh/) installed on your machine. Alternatively, you can use Node.js and `npm`.

### Installation

Clone the repository and install the dependencies:

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies using Bun
bun install
```

*(If using npm, run `npm install` instead).*

### Running the Development Server

Start the development server with hot-reloading:

```bash
bun run dev
```

The application will be available at `http://localhost:3000` (or the port shown in your terminal).

### Building for Production

To create a production-ready bundle:

```bash
bun run build
```

This compiles the TypeScript files, generates the static assets, and builds the server endpoints.

### Previewing the Production Build

To preview the generated production build locally:

```bash
bun run preview
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
