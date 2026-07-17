# Athena AI

Athena AI is an advanced, multi-agent research system built with Next.js and the Vercel AI SDK. It leverages a structured agentic architecture—featuring a Planner Agent and Worker Agents—to orchestrate comprehensive research tasks. The platform integrates seamlessly with the NVIDIA NIM API for high-performance AI inference and uses SearxNG for real-time external data retrieval.

## 🚀 Features

- **Multi-Agent Architecture**: Intelligent task orchestration using specialized Planner and Worker agents.
- **High-Performance AI**: Powered by NVIDIA NIM API for ultra-fast, low-latency AI responses.
- **Real-Time Research**: Integration with SearxNG to gather the latest information from the web.
- **Premium UI/UX**: An Apple-inspired, sleek interface built with Framer Motion, Tailwind CSS, and Lucide React.
- **Robust State Management**: Utilizes Zustand for predictable and scalable frontend state management.
- **Type-Safe & Structured**: End-to-end type safety using TypeScript and Zod for schema validation.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Frontend**: React 19, Tailwind CSS, Framer Motion
- **AI & ML**: [Vercel AI SDK](https://sdk.vercel.ai/docs), NVIDIA NIM API
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Validation**: [Zod](https://zod.dev/)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, pnpm, or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/athena-ai.git
   cd athena-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root of your project and configure the required API keys (e.g., NVIDIA NIM API, SearxNG endpoints).
   ```env
   NVIDIA_API_KEY=your_nvidia_api_key_here
   SEARXNG_URL=your_searxng_url_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `/app` - Next.js App Router pages and API routes (e.g., `/api/research/plan`).
- `/components` - Reusable UI components.
- `/store` - Zustand state management files.
- `/lib` - Utility functions and shared logic.
- `/public` - Static assets, including the Athena AI logo.

## 📄 License

This project is licensed under the MIT License.
