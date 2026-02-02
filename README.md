# NSK.AI Certificate Generator

A high-fidelity certificate generation tool built for the 2026 NSK.AI Exchange Conference. This application allows users to input their name and instantly generate a premium, vector-quality PDF certificate of participation.

## Features

- **Dynamic PDF Generation**: Generates A4 Landscape certificates with vector-sharp text.
- **Client-Side Rendering**: Uses `html2canvas` and `jspdf` to generate PDFs directly in the browser (no server required).
- **Custom SVG Assets**: "Gold Seal" and "Red Globe" patterns are recreated as scalable vectors for perfect clarity.
- **Responsive Design**: Mobile-friendly input/preview interface.
- **Compatibility**: Optimized to handle modern CSS features for PDF export.

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 + Custom CSS (Hex colors used for PDF compatibility)
- **PDF Engine**: `html2canvas` (Canvas capture) + `jsPDF` (PDF assembly)
- **Animations**: `framer-motion`
- **Icons**: `lucide-react`

## Getting Started

1.  **Install dependencies**

    ```bash
    pnpm install
    ```

2.  **Run Development Server**

    ```bash
    pnpm dev
    ```

3.  **Build for Production**
    ```bash
    pnpm build
    ```

## Usage

1.  Enter your full name in the input field.
2.  Review the live preview.
3.  Click **Download PDF**.
4.  The application handles the high-res capture and downloads the file automatically.
