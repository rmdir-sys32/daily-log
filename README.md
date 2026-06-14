# Daily Log

A high-performance, minimalist daily task tracker and session logger built with Next.js 15, React 19, and Tailwind CSS. Designed specifically for focused session tracking (like placement prep), it offers a sleek, dark-themed interface with smooth horizontal navigation and categorized task management.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)

![Daily Log Demo](./public/demo.png)

## ✨ Features

- **Minimalist Aesthetic**: Ultra-clean, dark-themed UI with focus-driven design and high-quality typography.
- **Categorized Logging**: Pre-defined categories for focused tracking:
  - **DSA**: Data Structures & Algorithms progress.
  - **Learning**: New concepts and documentation read.
  - **Project**: Development milestones and feature implementations.
  - **Aptitude**: Quantitative and logical reasoning practice.
  - **Core**: Computer Science fundamentals (OS, DBMS, Networking).
- **Interactive Session Builder**: Step-by-step guided routine to quickly log achievements for the day.
- **Dynamic Grid Layouts**: Toggle between single-column and two-column grid views for your logs.
- **Smooth Horizontal Navigation**: Custom wheel-scrolling experience for navigating through daily log cards.
- **Local Persistence**: Logs are stored locally in a `logs.json` file via a dedicated API route, ensuring data is kept within your workspace.
- **Batch Editing**: Edit entire log cards in a single view with a raw text interface.
- **Responsive Design**: Optimized for both desktop horizontal scrolling and mobile vertical stacking.

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/) (Button, Checkbox, Dropdown Menu)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Storage**: Local JSON filesystem storage

## 🛠️ Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn 

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/daily-log.git
   cd daily-log
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

- `src/app/`: Next.js App Router pages and API routes.
  - `api/logs/`: Backend logic for reading/writing `logs.json`.
- `src/components/ui/`: Reusable UI components powered by Shadcn and Tailwind.
- `src/data/`: Location of the `logs.json` file (created automatically on first run).
- `src/lib/`: Utility functions and helper classes.

## ⌨️ Keyboard Shortcuts (Interactive Mode)

- `Alt + 1-5`: Quick switch between categories (DSA, Learning, Project, Aptitude, Core).
- `Enter`: Move to the next category or finish the session (when not in multiline mode).
- `Esc`: Abort the current session builder.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built for focus. Track your progress, one day at a time.
