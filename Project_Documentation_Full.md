# Happy Dog Bites - Complete Project Documentation

This document contains the complete documentation for the Happy Dog Bites project, including the project overview, setup instructions, and the detailed technical guide.

---

# Part 1: Project Overview (README)

A high-fidelity, responsive landing page for "Happy Dog Bites", a premium fresh dog food brand. This project features a modern design, interactive elements, and a focus on visual storytelling.

![Hero Section](./brain/7ee1e749-0c47-4165-81bd-316fd64e03cd/hero_section_top_800px_1768590618636.png)

## 🚀 Features

*   **Interactive Hero Section**: A "Before & After" comparison slider demonstrating the difference between standard kibble and real fresh food.
*   **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.
*   **Custom Design System**: Implementation of a cohesive color palette, typography system, and spacing scale using CSS Variables.
*   **Modern Aesthetics**: Glassmorphism effects, soft shadows, and vibrant imagery.
*   **Sections**:
    *   **Hero**: Value prop and visual comparison.
    *   **Features Grid**: Highlight of key benefits (Real Food, Premium Ingredients, etc.).
    *   **Nutrition**: Scientific backing and stats.
    *   **GI Health**: Focus on digestion and absorption.
    *   **Prebiotics**: Educational content on gut health.

## 🛠️ Tech Stack

*   **HTML5**: Semantic markup.
*   **CSS3**: Native CSS with Custom Properties (Variables) for theming. No external CSS frameworks were used, ensuring a lightweight and custom look.
*   **JavaScript**: Vanilla JS for the interactive comparison slider logic.
*   **Vite**: Next Generation Frontend Tooling for fast development.

## 📦 Project Structure

```
├── index.html          # Main HTML structure
├── style.css           # Global design system and component styles
├── main.js             # Logic for the comparison slider
├── public/             # Static assets (images, icons)
├── vite.config.js      # Vite configuration
└── package.json        # Project dependencies and scripts
```

## 🔧 Installation & Usage

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rahulgaur608/happy-Dog.git
    cd happy-Dog
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

---

# Part 2: Technical Guide

This section provides a deep dive into the technical implementation, design system, and architecture of the Happy Dog Bites landing page.

## 🎨 Design System

The project uses a native CSS variable-based design system defined in `style.css`. This allows for easy theming and consistency.

### Color Palette

| Variable | Value | Usage |
| :--- | :--- | :--- |
| `--color-primary` | `#E7714E` (Coral) | Primary buttons, active states, highlights |
| `--color-primary-hover` | `#D06040` | Hover states for primary actions |
| `--color-text-main` | `#001C3D` (Navy) | Headings, strong text |
| `--color-text-body` | `#4A5568` (Grey) | Paragraphs, descriptions |
| `--color-background` | `#F8F9FB` (Off-white) | Page background |
| `--color-white` | `#FFFFFF` | Card backgrounds, text on dark |

### Typography

*   **Primary Font**: `Inter` (sans-serif)
*   **Scale**:
    *   `h1` (Hero): `3rem` (Mobile: `2.5rem`)
    *   `h2` (Section): `2.25rem`
    *   `body`: `1rem` with `1.6` line-height

### Spacing & Layout

We use a T-shirt sizing scale for consistent margins and padding:
*   `--spacing-sm`: `1rem` (16px)
*   `--spacing-md`: `1.5rem` (24px)
*   `--spacing-lg`: `2rem` (32px)
*   `--spacing-xl`: `4rem` (64px)
*   `--container-width`: `1200px` (Max-width for content wrappers)

## 🏗️ Architecture & Component Logic

### 1. Hero Comparison Slider (`main.js`)

The core interactive feature is the "Before & After" slider in the Hero section.

**HTML Structure**:
```html
<div class="comparison-slider">
    <div class="slider-image kibble-image"></div> <!-- Behind (Full width) -->
    <div class="slider-image real-image"></div>   <!-- Overlay (Clipped width) -->
    <div class="slider-handle"></div>             <!-- Draggable Handle -->
</div>
```

**Logic**:
*   The script listens for `mousedown`, `touchstart`, `mousemove`, and `touchmove` events on the container.
*   **Math**: It calculates the cursor/finger position relative to the container width.
    ```javascript
    const slide = (x) => {
        let containerRect = container.getBoundingClientRect();
        let position = ((x - containerRect.left) / containerRect.width) * 100;
        // Clamped between 0% and 100%
        realImage.style.width = `${position}%`;
        handle.style.left = `${position}%`;
    }
    ```
*   **Responsiveness**: Works seamlessly on touch devices via standardized event handlers.

### 2. CSS Architecture

We follow a loose BEM (Block Element Modifier) naming convention for clarity.

*   **Global Resets**: Minimal reset applied to `*` for box-sizing.
*   **Utilities**: Helper classes like `.text-center`, `.container`, `.btn` reuse standard styles.
*   **Section Styles**: Each section has its own namespace (e.g., `.nutrition-section`, `.gi-section`) to prevent style leaks.

**Example - Glassmorphism Header**:
The header uses `backdrop-filter: blur(10px)` with a semi-transparent white background to create a modern, frosted glass effect that sticks to the top of the viewport.

## 📁 File Structure Deep Dive

*   **`index.html`**: The semantic document structure.
    *   Uses `<section>` tags for accessibility.
    *   Uses semantic `<header>`, `<main>`, and `<footer>` regions.
*   **`style.css`**: Single source of truth for styles.
    *   **Lines 1-50**: Design Tokens (Root variables).
    *   **Lines 50-130**: Base styles & Utilities.
    *   **Lines 130+**: Component-specific styles (Hero, Nutrition, etc.).
*   **`main.js`**: Pure Vanilla JavaScript. Zero dependencies.
*   **`vite.config.js`**: Configuration for the Vite build tool. ensuring assets are handled correctly relative to the project root.

## 🚀 Performance Optimizations

1.  **Asset Loading**: Textures and images are loaded from the `public/` directory, which Vite serves directly.
2.  **Vector Icons**: We use lightweight images for feature icons to keep the bundle size small.
3.  **No Frameworks**: By avoiding React/Vue for this landing page, we achieve a near-instant First Contentful Paint (FCP).
