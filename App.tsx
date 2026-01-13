
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import ResultView from './components/ResultView';
import DashboardOverview from './components/DashboardOverview';
import ZoneInsights from './components/ZoneInsights';
import ForecastReport from './components/ForecastReport';
import ZoneDetail from './components/ZoneDetail';
import Login from './components/Login';
import { SimulationContext, PredictionResult } from './types';
import { getDemandPrediction } from './geminiService';

type View = 'dashboard' | 'predictor' | 'insights' | 'report' | 'zone-detail';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default to true for demo purposes
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [selectedZone, setSelectedZone] = useState<any>(null);
  const [context, setContext] = useState<SimulationContext>({
    address: '',
    lat: 40.7128,
    lng: -74.0060,
    weather: 'Sunny',
    temperature: 22,
    eventName: '',
    eventSize: 'None',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleContextChange = useCallback((updates: Partial<SimulationContext>) => {
    setContext(prev => ({ ...prev, ...updates }));
  }, []);

  const runPrediction = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDemandPrediction(context);
      setPrediction(data);
      setActiveView('predictor'); 
    } catch (err) {
      console.error(err);
      setError('Failed to generate prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeepDive = (zone: any) => {
    setSelectedZone(zone);
    setActiveView('zone-detail');
  };

  const handleSimulateInZone = (zone: any) => {
    const coords: Record<string, [number, number]> = {
      'Financial District': [40.7075, -74.0113],
      'University Campus': [40.8075, -73.9626],
      'Tech Village': [37.7749, -122.4194],
      'Central Park': [40.7829, -73.9654],
    };
    const [lat, lng] = coords[zone.name] || [40.7128, -74.0060];
    
    setContext(prev => ({ ...prev, lat, lng, address: zone.name }));
    setActiveView('predictor');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveView('dashboard');
    setPrediction(null);
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-slate-50 transition-colors duration-500">
      <Header 
        currentView={activeView === 'report' || activeView === 'zone-detail' ? 'insights' : activeView} 
        onViewChange={(view) => setActiveView(view as View)} 
        onLogout={handleLogout}
      />
      
      <main className="max-w-7xl mx-auto px-4">
        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-3 animate-bounce">
            <i className="fas fa-exclamation-circle"></i>
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {activeView === 'dashboard' && (
          <DashboardOverview 
            onGoToPredictor={() => setActiveView('predictor')} 
            onReadReport={() => setActiveView('report')}
            onViewAllActivity={() => setActiveView('insights')}
          />
        )}

        {activeView === 'insights' && (
          <ZoneInsights onDeepDive={handleDeepDive} />
        )}

        {activeView === 'zone-detail' && selectedZone && (
          <ZoneDetail 
            zone={selectedZone} 
            onBack={() => setActiveView('insights')} 
            onSimulate={() => handleSimulateInZone(selectedZone)}
          />
        )}

        {activeView === 'report' && (
          <ForecastReport onBack={() => setActiveView('dashboard')} />
        )}

        {activeView === 'predictor' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Predicting Demand Surge
              </h1>
              <p className="text-slate-500 mt-2">
                Real-time geospatial reasoning engine.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 sticky top-24">
                <PredictionForm 
                  context={context}
                  onChange={handleContextChange}
                  onPredict={runPrediction}
                  loading={loading}
                />
                
                <div className="mt-6 bg-indigo-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden">
                  <div className="relative z-10">
                    <h4 className="font-bold mb-2">System Methodology</h4>
                    <p className="text-xs text-indigo-200 leading-relaxed">
                      Inputs are analyzed against historical density models, real-time meteorological data, 
                      and city-wide event registries to calculate forward-looking demand indices.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ResultView result={prediction} />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-12 text-center text-slate-400 text-xs py-8 border-t border-slate-200">
        SurgeWise Network Analysis Platform
      </footer>
    </div>
  );
};

export default App;
