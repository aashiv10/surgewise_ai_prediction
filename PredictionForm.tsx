
import React, { useState } from 'react';
import { SimulationContext } from '../types';

interface PredictionFormProps {
  context: SimulationContext;
  onChange: (updates: Partial<SimulationContext>) => void;
  onPredict: () => void;
  loading: boolean;
}

const PredictionForm: React.FC<PredictionFormProps> = ({ context, onChange, onPredict, loading }) => {
  const [showCoords, setShowCoords] = useState(false);

  const handleGeo = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        onChange({ 
          lat: pos.coords.latitude, 
          lng: pos.coords.longitude,
          address: '' // Clear address if coordinates are used
        });
        setShowCoords(true);
      });
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <i className="fas fa-sliders-h text-indigo-500"></i>
        Simulation Parameters
      </h2>

      <div className="space-y-4">
        {/* Address Input */}
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Street Address or Landmark</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="e.g. 5th Ave, New York or Eiffel Tower"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={context.address || ''}
              onChange={(e) => onChange({ address: e.target.value })}
            />
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          </div>
        </div>

        {/* Coordinates Toggle */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-2">
            <button 
              onClick={() => setShowCoords(!showCoords)}
              className="text-[10px] font-bold text-indigo-600 uppercase hover:underline"
            >
              {showCoords ? 'Hide Coordinates' : 'Manual Coordinates'}
            </button>
            <button 
              onClick={handleGeo}
              className="text-[10px] text-emerald-600 font-bold uppercase hover:underline flex items-center gap-1"
            >
              <i className="fas fa-location-arrow"></i> Use current position
            </button>
          </div>

          {showCoords && (
            <div className="grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">LAT</span>
                <input 
                  type="number" step="0.0001"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  value={context.lat}
                  onChange={(e) => onChange({ lat: parseFloat(e.target.value) })}
                />
              </div>
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">LNG</span>
                <input 
                  type="number" step="0.0001"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  value={context.lng}
                  onChange={(e) => onChange({ lng: parseFloat(e.target.value) })}
                />
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-slate-50 pt-4">
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Weather & Temp</label>
          <div className="grid grid-cols-2 gap-2">
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={context.weather}
              onChange={(e) => onChange({ weather: e.target.value })}
            >
              <option value="Sunny">Sunny</option>
              <option value="Cloudy">Cloudy</option>
              <option value="Light Rain">Light Rain</option>
              <option value="Heavy Rain">Heavy Rain</option>
              <option value="Thunderstorm">Thunderstorm</option>
              <option value="Snow">Snow</option>
            </select>
            <div className="relative">
               <input 
                type="number" placeholder="°C"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 pr-8 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                value={context.temperature}
                onChange={(e) => onChange({ temperature: parseInt(e.target.value) })}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">°C</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Events Nearby</label>
          <input 
            type="text" placeholder="e.g. Coldplay Concert"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none mb-2"
            value={context.eventName}
            onChange={(e) => onChange({ eventName: e.target.value })}
          />
          <select 
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            value={context.eventSize}
            onChange={(e) => onChange({ eventSize: e.target.value as any })}
          >
            <option value="None">No Event</option>
            <option value="Small">Small (Local Gathering)</option>
            <option value="Medium">Medium (Festival/Theater)</option>
            <option value="Large">Large (Stadium/Conference)</option>
          </select>
        </div>

        <button 
          onClick={onPredict}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95"
        >
          {loading ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            <i className="fas fa-chart-line"></i>
          )}
          Generate Prediction
        </button>
      </div>
    </div>
  );
};

export default PredictionForm;
