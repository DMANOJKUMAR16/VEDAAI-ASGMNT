# VedaAI — High-Fidelity Assessment Generator 🎓

VedaAI is a highly optimized, full-stack React and Express web application designed for educators to easily generate, customize, download, and print offline-ready school exams. The interface features realistic school exam paper layouts mimicking formal academic formats (inspired directly by Delhi Public School, Bokaro).

---

## 🚀 Key Features

*   **⚡ Prompt-to-Paper Exam Generator**: Control difficulty tiers, Bloom's Taxonomy criteria, mark distributions, syllabus text, and subject categories.
*   **✏️ Dual-Mode Output Canvas**: Easily toggle between the **Student Exam Paper** (with neat fill-in blanks, blank answer lines, and class sections) and the **Teacher's Answer Key** (with correct solutions highlighted in active modes).
*   **📜 Delhi Public School High-Fidelity Look**: Generates academic watermarks, school headers, student data registration blocks, page numbers, signature boxes, and marks-aligned layouts.
*   **🖨️ Clean PDF & Paper Export**: Pure, eye-safe, and ink-efficient media CSS print rules that hide UI distraction components to render perfect paper layouts on standard A4 layout.
*   **📊 Integrated Dashboard Management**: Real-time generation state, intuitive item list rendering, dynamic filters, and lightweight single-click action panels.
*   **🔋 Production-Grade Full-Stack Engine**: Combines Vite client routing with an robust Express API engine featuring smart dynamic fallback paper structures.

---

## 🛠️ Technology Stack

*   **Frontend**: React 18, Vite (for superfast dev and static bundling), Tailwind CSS (for modern atomic utility styling).
*   **Animations**: Framer Motion (dynamic interactive state sliders).
*   **Backend Server**: Express.js, TypeScript runtime compilation (`tsx`).
*   **Icons**: Lucide React.

---

## 📦 Local Installation & Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/DMANOJKUMAR16/VEDAAI-ASGMNT.git
    cd VEDAAI-ASGMNT
    ```

2.  **Install Base Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Dev Servers**:
    ```bash
    npm run dev
    ```
    The full-stack app will be active locally at `http://localhost:3000`.

4.  **Production Production Build**:
    ```bash
    npm run build
    npm run start
    ```

---

## 🌍 One-Click Cloud Deployment (Railway)

The application features a modern **Express-serves-React** architecture. When building, Vite builds static client files into `dist/`, which the Express server serves dynamically on a process-bound `PORT`. 

### Railway Deploy Process:
1. Link your GitHub repository `DMANOJKUMAR16/VEDAAI-ASGMNT` to your **Railway** dashboard.
2. Railway detects the Node.js environment automatically. Under variables, ensure no absolute ports are forced, as the server listens securely on `process.env.PORT` dynamically!
3. The platform will boot using `npm run build && npm run start`, serving the complete full-stack app under a single unified web interface URL.
