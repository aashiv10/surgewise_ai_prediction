# SurgeWise AI - Demand Surge Prediction System

SurgeWise AI is a sophisticated, AI-powered ride-hailing demand forecasting platform. It utilizes the Gemini 3 Flash model to perform real-time geospatial reasoning, analyzing weather, events, and historical patterns to predict demand spikes with high precision.

## 🚀 Key Features

- **Real-time Demand Prediction**: Input coordinates, weather, and events to get instant surge probability.
- **24-Hour Forecasting**: Visualized demand curves using Recharts.
- **City Zone Insights**: Comparative health metrics across different urban districts.
- **Deep Dive Analytics**: Granular analysis of supply vs. demand velocity for specific zones.
- **Strategic Briefings**: Comprehensive AI-generated forecast reports for operational planning.

## 🛠️ Technical Stack

- **Frontend**: React 19, Tailwind CSS
- **Intelligence**: Google Gemini API (@google/genai)
- **Data Visualization**: Recharts
- **Icons**: Font Awesome 6
- **Typography**: Inter via Google Fonts

## 💻 Local Setup Instructions

To run SurgeWise AI on your local machine, follow these steps:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### 2. Initialize Project
```bash
mkdir surgewise-ai
cd surgewise-ai
npm init -y
```

### 3. Install Dependencies
```bash
npm install react react-dom @google/genai recharts
npm install -D vite @vitejs/plugin-react typescript
```

### 4. Project Structure
Ensure your files are organized as follows:
```text
surgewise-ai/
├── index.html
├── App.tsx
├── index.tsx
├── types.ts
├── geminiService.ts
├── components/
│   ├── Header.tsx
│   ├── PredictionForm.tsx
│   ├── ResultView.tsx
│   ├── DashboardOverview.tsx
│   ├── ZoneInsights.tsx
│   ├── ForecastReport.tsx
│   └── ZoneDetail.tsx
└── vite.config.ts
```

### 5. Configure Vite
Create a `vite.config.ts` file in the root directory:
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.API_KEY': JSON.stringify('YOUR_GEMINI_API_KEY_HERE')
  }
});
```
*Note: Replace `YOUR_GEMINI_API_KEY_HERE` with your actual key.*

### 6. Update index.html
In your `index.html`, ensure the script tag points to `index.tsx`:
```html
<script type="module" src="/index.tsx"></script>
```

### 7. Run the Development Server
```bash
npx vite
```
Open `http://localhost:5173` in your browser.

## ⚠️ Important Note on API Key
The application requires `process.env.API_KEY` to communicate with the Gemini API. In a production environment, never expose your API key in client-side code. Use a backend proxy or environment variables securely managed by your hosting provider.

---
*SurgeWise AI - Empowering Urban Mobility with Intelligence.*
