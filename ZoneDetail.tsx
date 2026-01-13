
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface ZoneDetailProps {
  zone: any;
  onBack: () => void;
  onSimulate: () => void;
}

const ZoneDetail: React.FC<ZoneDetailProps> = ({ zone, onBack, onSimulate }) => {
  // Mock trend data
  const trendData = [
    { time: '08:00', demand: 45, supply: 50 },
    { time: '10:00', demand: 52, supply: 48 },
    { time: '12:00', demand: 78, supply: 40 },
    { time: '14:00', demand: 65, supply: 42 },
    { time: '16:00', demand: 92, supply: 35 },
    { time: '18:00', demand: 88, supply: 38 },
    { time: '20:00', demand: 60, supply: 45 },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
        >
          <i className="fas fa-arrow-left text-sm"></i>
          Back to Insights
        </button>
        <button 
          onClick={onSimulate}
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2"
        >
          <i className="fas fa-flask"></i>
          Simulate Surge
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
          <div>
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              zone.status === 'Extreme' || zone.status === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
            }`}>
              {zone.status} Priority
            </span>
            <h1 className="text-3xl font-black text-slate-900 mt-2">{zone.name}</h1>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Multiplier</p>
              <p className="text-2xl font-black text-slate-800">{zone.surge}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Drivers</p>
              <p className="text-2xl font-black text-slate-800">{zone.drivers}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 text-sm">Zone Health Index</h4>
            <div className="space-y-3">
              {[
                { label: 'Demand Velocity', value: 85, color: 'indigo' },
                { label: 'Supply Gap', value: 12, color: 'rose' },
                { label: 'Wait Sensitivity', value: 94, color: 'amber' },
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span className="text-slate-400 uppercase">{metric.label}</span>
                    <span className="text-slate-700">{metric.value}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${metric.color}-500 rounded-full`}
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart View */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <i className="fas fa-chart-area text-indigo-500"></i>
              Demand vs. Supply Velocity (24h)
            </h3>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Demand</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-slate-300 rounded-full"></span> Supply</span>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorDemandDetail" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="demand" stroke="#6366f1" strokeWidth={4} fill="url(#colorDemandDetail)" />
                <Area type="monotone" dataKey="supply" stroke="#cbd5e1" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <i className="fas fa-brain text-indigo-400"></i>
            Localized AI Reasoning
          </h3>
          <div className="space-y-6">
            <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-sm italic text-slate-300 leading-relaxed">
                "We are observing a tightening of the supply-demand delta in the {zone.name}. 
                The surge multiplier has increased by 0.3x in the last 15 minutes, primarily driven by outbound rail delays 
                and a sudden 4-degree temperature drop."
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Confidence Score</p>
                <div className="h-1.5 bg-white/10 rounded-full mt-2">
                  <div className="h-full bg-indigo-500 rounded-full w-[96%]"></div>
                </div>
              </div>
              <span className="text-xl font-black text-indigo-400">96.8%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Fulfillment Breakdown</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Completed', val: 85, fill: '#10b981' },
                { name: 'Cancelled', val: 12, fill: '#f43f5e' },
                { name: 'Timed Out', val: 3, fill: '#64748b' }
              ]}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="val" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZoneDetail;
