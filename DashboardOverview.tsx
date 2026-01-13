
import React from 'react';

interface DashboardOverviewProps {
  onGoToPredictor: () => void;
  onReadReport: () => void;
  onViewAllActivity: () => void;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onGoToPredictor, onReadReport, onViewAllActivity }) => {
  const stats = [
    { label: 'Active Drivers', value: '1,284', trend: '+12%', color: 'indigo' },
    { label: 'Avg. Surge Multiplier', value: '1.45x', trend: '+0.2', color: 'amber' },
    { label: 'Wait Time', value: '4.2m', trend: '-15%', color: 'emerald' },
    { label: 'Fulfillment Rate', value: '98.2%', trend: '+0.5%', color: 'violet' },
  ];

  const alerts = [
    { id: 1, type: 'surge', zone: 'Downtown', message: 'High demand detected due to stadium event.', time: '2m ago' },
    { id: 2, type: 'weather', zone: 'Westside', message: 'Rain expected in 20m. Demand may spike.', time: '15m ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Network Overview</h1>
          <p className="text-slate-500 mt-1">Real-time city performance and surge status.</p>
        </div>
        <button 
          onClick={onGoToPredictor}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2 group"
        >
          <i className="fas fa-plus group-hover:rotate-90 transition-transform"></i>
          New Prediction
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-2xl font-black text-slate-800">{stat.value}</h3>
              <span className={`text-xs font-bold px-2 py-1 rounded-md bg-${stat.color}-50 text-${stat.color}-600`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <i className="fas fa-satellite-dish text-indigo-500"></i>
              Active Surge Alerts
            </h3>
            <span className="text-xs font-medium text-slate-400">Auto-refreshing...</span>
          </div>
          <div className="divide-y divide-slate-50">
            {alerts.map(alert => (
              <div key={alert.id} className="p-6 hover:bg-slate-50 transition-colors flex items-start gap-4">
                <div className={`p-3 rounded-full ${alert.type === 'surge' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                  <i className={`fas ${alert.type === 'surge' ? 'fa-bolt' : 'fa-cloud-rain'}`}></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800">{alert.zone}</h4>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{alert.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-slate-50 text-center">
            <button 
              onClick={onViewAllActivity}
              className="text-indigo-600 text-xs font-bold hover:underline"
            >
              View All Network Activity
            </button>
          </div>
        </div>

        <div className="bg-indigo-600 rounded-3xl p-8 text-white relative shadow-2xl shadow-indigo-200 flex flex-col justify-between">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4 leading-tight">Prepare for the Morning Rush</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6">
              Predictive models indicate a significant increase in demand across residential zones tomorrow due to scheduled transit adjustments.
            </p>
            <button 
              onClick={onReadReport}
              className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-50 transition-colors"
            >
              Read Forecast Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
