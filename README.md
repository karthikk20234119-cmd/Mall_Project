<div align="center">

# 🚀 Mall Interative

![JAVASCRIPT](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![TYPESCRIPT](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![NEXT.JS](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) ![NODE.JS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![GitHub stars](https://img.shields.io/github/stars/karthikk20234119-cmd/Mall_Project?style=flat-square&logo=github)

<p align="center">
  A premium, high-performance project built using <strong>Node.js/JavaScript/TypeScript</strong> and structured with <strong>Next.js</strong>.
</p>

<h4>
  <a href="https://github.com/karthikk20234119-cmd/Mall_Project.git">💻 View Codebase</a>
  <span> · </span>
  <a href="https://github.com/karthikk20234119-cmd/Mall_Project/issues">🐛 Report Bug</a>
  <span> · </span>
  <a href="https://github.com/karthikk20234119-cmd/Mall_Project/pulls">💡 Request Feature</a>
</h4>

</div>

---

## 📋 Table of Contents
- [📖 About the Project](#-about-the-project)
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack & Dependencies](#-tech-stack--dependencies)
- [⚙️ Getting Started & Installation](#️-getting-started--installation)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🖼️ Visuals & Screenshots](#-visuals--screenshots)
- [🚀 Future Roadmap](#-future-roadmap)
- [🤝 Contributing Guidelines](#-contributing-guidelines)
- [📄 License](#-license)
- [👤 Author & Contact](#-author--contact)

## 📖 About the Project

### Custom Documentation Details

## 📋 Table of Contents
- [📖 About the Project](#-about-the-project)
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack & Dependencies](#-tech-stack--dependencies)
- [⚙️ Getting Started & Installation](#️-getting-started--installation)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🖼️ Visuals & Screenshots](#-visuals--screenshots)
- [🚀 Future Roadmap](#-future-roadmap)
- [🤝 Contributing Guidelines](#-contributing-guidelines)
- [📄 License](#-license)
- [👤 Author & Contact](#-author--contact)

## 📖 About the Project

### Custom Documentation Details

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router, Static Export) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + CSS Variables |
| **State** | Zustand |
| **Animations** | CSS animations + IntersectionObserver |
| **Icons** | Lucide React |
| **Forms** | React Hook Form patterns |

## 🚀 Quick Start

```bash
## 📐 Architecture

MISE is a **static single-page application** with zero backend dependencies at runtime. All data is bundled as JSON at build time.

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, meta, providers)
│   ├── page.tsx            # Main page (all sections composed)
│   ├── not-found.tsx       # Custom 404
│   └── globals.css         # Design tokens & global styles
├── components/
│   ├── ui/                 # Shared primitives
│   │   ├── Navigation.tsx  # Persistent nav with scroll-spy
│   │   ├── SectionWrapper.tsx # IntersectionObserver wrapper
│   │   ├── CTAButton.tsx   # Luxury CTA with shimmer
│   │   ├── AnimatedCounter.tsx # Count-up animation
│   │   └── Footer.tsx      # Site footer
│   └── sections/           # Page sections
│       ├── HeroSection.tsx
│       ├── WhySection.tsx
│       ├── RetailSection.tsx
│       ├── LuxurySection.tsx
│       ├── DiningSection.tsx
│       ├── AttractionsSection.tsx
│       └── EventsSection.tsx
├── lib/
│   ├── data/               # JSON content (CMS-ready)
│   │   ├── property.json
│   │   ├── tenants.json
│   │   ├── attractions.json
│   │   ├── dining.json
│   │   └── events.json
│   ├── types/              # TypeScript interfaces
│   │   └── index.ts
│   └── store.ts            # Zustand state management
```

## 🎨 Design System

### Color Palette
- **Navy** `#0a0f1c` — Primary background
- **Gold** `#c9a84c` — Accent / CTA / Luxury feel
- **Pearl** `#f8f6f2` — Primary text
- **Slate** `#94a3b8` — Secondary text

### Typography
- **Display**: Playfair Display (serif) — Headlines
- **Body**: Inter (sans-serif) — Body copy

### Key Design Patterns
- Glass morphism cards with backdrop blur
- Gold gradient text accents
- Staggered reveal animations on scroll
- Shimmer effect on primary CTA buttons
- Animated SVG data visualizations

## 📱 Responsive Breakpoints

| Width | Target |
|-------|--------|
| ≥1440px | Desktop / Ultrawide |
| 1024–1439px | Laptop / Large Tablet |
| 768–1023px | Tablet |
| <768px | Mobile |

## 🧩 Sections

1. **Hero** — Full-viewport animated gradient with staggered headline reveal
2. **Why This Property** — Animated stat counters, SVG catchment map, demographics
3. **Retail** — Logo marquee, SVG donut chart, occupancy ring, tenant spotlights
4. **Luxury Wing** — Editorial carousel, brand logo grid, positioning statement
5. **Dining & Lifestyle** — Interactive category filter, restaurant cards
6. **Attractions** — Accessible tabbed interface with color-coded attraction panels
7. **Events & Platform** — Past events gallery, venue cards, booking inquiry form

## ♿ Accessibility

- Skip-to-content link
- ARIA roles on tabs
- Keyboard-navigable
- Focus-visible outlines
- `prefers-reduced-motion` support
- Semantic HTML throughout

## 🤖 AI Tools Used

- **Code**: Claude (component scaffolding, architecture)
- **Design Assets**: CSS-only visual treatments (gradient backgrounds, SVG charts)
- **Copy**: Edited for brand voice; avoids clichés

## 📄 License

MIT — Built as a screening assignment for Liat AI.

## 🛠️ Tech Stack & Dependencies
*   **Language**: Node.js/JavaScript/TypeScript
*   **Framework/Platform**: Next.js

### 📦 Key Dependencies
- `@gsap/react`
- `chart.js`
- `gsap`
- `lucide-react`
- `next`
- `react`
- `react-chartjs-2`
- `react-dom`


## ⚙️ Getting Started & Installation

### 📋 Prerequisites
Ensure you have the runtime environment and managers installed for **Node.js/JavaScript/TypeScript**:
*   For JS/TS: **Node.js (v18+) & NPM**
*   For Python: **Python 3.10+ & pip**
*   For Flutter: **Flutter SDK**
*   For C#/.NET: **.NET SDK (v6.0+)**

### 💻 Installation Walkthrough

1. Clone the repository to your local workspace:
   ```bash
   git clone https://github.com/karthikk20234119-cmd/Mall_Project.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Mall Interative
   ```
3. Initialize the development environment and install dependencies:
   * **NodeJS**: `npm install`
   * **Python**: `pip install -r requirements.txt` (or activate your virtual environment first)
   * **Flutter**: `flutter pub get`
   * **.NET**: `dotnet restore`

4. Launch the application / script:
   * **NodeJS Dev Server**: `npm run dev`
   * **Python Core Script**: `python main.py` or `python app.py`
   * **FastAPI Server**: `uvicorn main:app --reload`
   * **Flutter Application**: `flutter run`
   * **.NET Core Solution**: `dotnet run`

## 📂 Project Directory Structure
```text
├── .eslintrc.json
├── .gitignore
├── .next/
│   ├── app-build-manifest.json
│   ├── build-manifest.json
│   ├── cache/
│   ├── package.json
│   ├── react-loadable-manifest.json
│   ├── server/
│   ├── static/
│   ├── trace
│   └── types/
├── MISE_Project_Planning.md
├── README.md
├── copy_assets.js
├── fix_npm.ps1
├── next-env.d.ts
├── next.config.js
├── package-lock.json
├── package.json
├── postcss.config.js
└── ... and more items
```

## 🖼️ Visuals & Screenshots
> [!NOTE]
> *A visual walkthrough, screenshots, or design architecture diagram of the system will be showcased below.*

<div align="center">
  <img src="https://via.placeholder.com/800x400.png?text=Application+Screenshot+Placeholder" alt="App Showcase" width="800"/>
</div>

## 🚀 Future Roadmap
- [ ] Add comprehensive suite of unit and integration tests.
- [ ] Establish automated CI/CD pipelines via GitHub Actions.
- [ ] Optimize containerization structure with Docker multi-stage builds.
- [ ] Enhance documentation with API specifications (Swagger/OpenAPI if applicable).

## 🤝 Contributing Guidelines
Contributions are welcome! If you would like to submit bug fixes, feature requests, or improvements:
1. Fork the Project repository.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License
Distributed under the **MIT License**. See the `LICENSE` file for more details.

## 👤 Author & Contact
*   **Developer**: [karthikk20234119-cmd](https://github.com/karthikk20234119-cmd)
*   **GitHub Link**: [https://github.com/karthikk20234119-cmd](https://github.com/karthikk20234119-cmd)

Designed with modern development practices in mind, this repository showcases a clean implementation optimized for scalability and readability.

## ✨ Key Features
- **Modular Architecture**: Separated concerns and clean layer boundaries for code reusability.
- **High-Performance Setup**: Optimized execution loops and configuration management.
- **Standards-Compliant**: Follows industry-wide formatting, design principles, and linting guidelines.
- **Ready for Deployment**: Structured to support quick dockerization, environment variables, or local launching.

## 🛠️ Tech Stack & Dependencies
*   **Language**: Node.js/JavaScript/TypeScript
*   **Framework/Platform**: Next.js

### 📦 Key Dependencies
- `@gsap/react`
- `chart.js`
- `gsap`
- `lucide-react`
- `next`
- `react`
- `react-chartjs-2`
- `react-dom`


## ⚙️ Getting Started & Installation

### 📋 Prerequisites
Ensure you have the runtime environment and managers installed for **Node.js/JavaScript/TypeScript**:
*   For JS/TS: **Node.js (v18+) & NPM**
*   For Python: **Python 3.10+ & pip**
*   For Flutter: **Flutter SDK**
*   For C#/.NET: **.NET SDK (v6.0+)**

### 💻 Installation Walkthrough

1. Clone the repository to your local workspace:
   ```bash
   git clone https://github.com/karthikk20234119-cmd/Mall_Project.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Mall Interative
   ```
3. Initialize the development environment and install dependencies:
   * **NodeJS**: `npm install`
   * **Python**: `pip install -r requirements.txt` (or activate your virtual environment first)
   * **Flutter**: `flutter pub get`
   * **.NET**: `dotnet restore`

4. Launch the application / script:
   * **NodeJS Dev Server**: `npm run dev`
   * **Python Core Script**: `python main.py` or `python app.py`
   * **FastAPI Server**: `uvicorn main:app --reload`
   * **Flutter Application**: `flutter run`
   * **.NET Core Solution**: `dotnet run`

## 📂 Project Directory Structure
```text
├── .eslintrc.json
├── .gitignore
├── .next/
│   ├── app-build-manifest.json
│   ├── build-manifest.json
│   ├── cache/
│   ├── package.json
│   ├── react-loadable-manifest.json
│   ├── server/
│   ├── static/
│   ├── trace
│   └── types/
├── MISE_Project_Planning.md
├── README.md
├── copy_assets.js
├── fix_npm.ps1
├── next-env.d.ts
├── next.config.js
├── package-lock.json
├── package.json
├── postcss.config.js
└── ... and more items
```

## 🖼️ Visuals & Screenshots
> [!NOTE]
> *A visual walkthrough, screenshots, or design architecture diagram of the system will be showcased below.*

<div align="center">
  <img src="https://via.placeholder.com/800x400.png?text=Application+Screenshot+Placeholder" alt="App Showcase" width="800"/>
</div>

## 🚀 Future Roadmap
- [ ] Add comprehensive suite of unit and integration tests.
- [ ] Establish automated CI/CD pipelines via GitHub Actions.
- [ ] Optimize containerization structure with Docker multi-stage builds.
- [ ] Enhance documentation with API specifications (Swagger/OpenAPI if applicable).

## 🤝 Contributing Guidelines
Contributions are welcome! If you would like to submit bug fixes, feature requests, or improvements:
1. Fork the Project repository.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License
Distributed under the **MIT License**. See the `LICENSE` file for more details.

## 👤 Author & Contact
*   **Developer**: [karthikk20234119-cmd](https://github.com/karthikk20234119-cmd)
*   **GitHub Link**: [https://github.com/karthikk20234119-cmd](https://github.com/karthikk20234119-cmd)
