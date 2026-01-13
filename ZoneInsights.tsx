
import React from 'react';

interface ZoneInsightsProps {
  onDeepDive: (zone: any) => void;
}

const ZoneInsights: React.FC<ZoneInsightsProps> = ({ onDeepDive }) => {
  const zones = [
    { name: 'Financial District', surge: '1.8x', status: 'High', demand: 92, drivers: 45 },
    { name: 'University Campus', surge: '1.2x', status: 'Medium', demand: 64, drivers: 120 },
    { name: 'Industrial Port', surge: '1.0x', status: 'Low', demand: 15, drivers: 30 },
    { name: 'Tech Village', surge: '2.1x', status: 'Extreme', demand: 98, drivers: 12 },
    { name: 'West Suburbs', surge: '1.0x', status: 'Low', demand: 22, drivers: 85 },
    { name: 'Central Park', surge: '1.4x', status: 'Medium', demand: 55, drivers: 60 },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">City Zone Insights</h1>
        <p className="text-slate-500 mt-1">Comparative analysis across all operational districts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zones.map((zone, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">{zone.name}</h3>
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  zone.status === 'Extreme' || zone.status === 'High' ? 'text-rose-500' : 'text-slate-400'
                }`}>
                  {zone.status} Demand
                </span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-900">{zone.surge}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Current Surge</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-500">Utilization</span>
                  <span className="text-slate-800">{zone.demand}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      zone.demand > 80 ? 'bg-rose-500' : zone.demand > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${zone.demand}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <i className="fas fa-car-side text-slate-400"></i>
                  <span className="text-xs font-bold text-slate-600">{zone.drivers} Drivers</span>
                </div>
                <button 
                  onClick={() => onDeepDive(zone)}
                  className="text-indigo-600 text-xs font-bold hover:underline flex items-center gap-1"
                >
                  Deep Dive <i className="fas fa-chevron-right text-[10px]"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ZoneInsights;
