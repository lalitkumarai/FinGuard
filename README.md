# FinGuard AI

FinGuard AI is a Premium Fraud Detection Dashboard and Autonomous Fraud Intelligence System. It features a modern, responsive frontend and a robust backend powered by AI to detect and analyze fraudulent activities.

## Technologies Used

### Frontend (Client)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide React

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: Google Generative AI (`@google/generative-ai`)
- **Other Tools**: CORS, dotenv, UUID

## Project Structure

- `client/`: Contains the frontend React application.
- `server/`: Contains the backend Express application and AI agents.

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB instance (local or Atlas)
- Google Gemini API Key

### Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add your environment variables (e.g., `PORT`, `MONGODB_URI`, `GEMINI_API_KEY`).
4. Start the server in development mode:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will typically be accessible at `http://localhost:5173` (or as specified by Vite).

## License
Private / Proprietary
