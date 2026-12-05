
# pause. — Take a moment. Find a thought.

A quiet corner of the internet for thoughtful words, fresh perspectives, and moments of reflection.

**Pause** is a minimalist quote website designed to help you slow down, take a breath, and discover a thought worth carrying with you.

## ✨ Features

- **A fresh thought every visit** — Discover a different quote when you open or refresh the website.
- **Another thought** — Get a new quote whenever you feel like exploring.
- **Thoughtful design** — A calm, minimalist interface with warm colors, subtle gradients, and elegant typography.
- **Mood-inspired themes** — Visual themes inspired by peacefulness, ambition, happiness, wisdom, reflection, and courage.
- **Smooth interactions** — Subtle transitions and animations for a natural experience.
- **Responsive experience** — Designed for desktops, tablets, and mobile devices.
- **Fallback quotes** — A local collection keeps the experience available when the quote API is unavailable.
- **No distractions** — No accounts, unnecessary features, or clutter.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) | React framework |
| [React](https://react.dev/) | UI development |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Lucide React](https://lucide.dev/) | Icons |
| [ZenQuotes](https://zenquotes.io/) | Quote API |

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (20.9 or later)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd pause
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## 🌿 Design Philosophy

Pause is built around a simple idea: **not every moment needs to be filled with noise.**

The visual identity uses a warm, nature-inspired palette to create a calm reading experience.

| Color | Hex | Role |
|---|---|---|
| Olive Green | `#71951E` | Primary accent |
| Warm Amber | `#FF9808` | Secondary accent |
| Warm Ivory | `#F5F1E8` | Background |
| Soft Sage | `#DCE5C8` | Ambient tones |
| Warm Sand | `#E9D6B8` | Supporting tones |
| Forest Ink | `#383C2D` | Primary text |

## 📁 Project Structure

The project follows the Next.js App Router structure.

```text
pause/
├── app/                  # Application routes and layouts
├── components/           # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

## 🔌 Quote Source

Pause uses [ZenQuotes](https://zenquotes.io/) to retrieve quotes.

A local collection of quotes acts as a fallback when the external service is unavailable, helping maintain a usable experience.

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add: your feature"
   ```

4. Push your branch and open a pull request.

## 📄 License

This project is currently a personal project. A license will be added once the distribution terms are decided.

---

<p align="center">
  <strong>pause.</strong><br/>
  <em>Take a moment. Find a thought.</em>
</p>
