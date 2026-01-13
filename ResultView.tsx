
import React from 'react';
import { PredictionResult, SurgeCategory } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResultViewProps {
  result: PredictionResult | null;
}

const ResultView: React.FC<ResultViewProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="bg-slate-100 h-full rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
        <i className="fas fa-robot text-5xl mb-4"></i>
        <p className="font-medium text-lg">Waiting for parameters...</p>
        <p className="text-sm">Set your simulation details and click predict to see AI analysis.</p>
      </div>
    );
  }

  const getCategoryColor = (cat: SurgeCategory) => {
    switch (cat) {
      case SurgeCategory.LOW: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case SurgeCategory.MEDIUM: return 'bg-amber-100 text-amber-700 border-amber-200';
      case SurgeCategory.HIGH: return 'bg-rose-100 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Zone Identity</p>
          <h3 className="text-xl font-bold text-slate-800">{result.zone}</h3>
          <p className="text-xs text-slate-500 mt-1">{result.timeWindow}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Surge Category</p>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryColor(result.surgeCategory)}`}>
            {result.surgeCategory}
          </span>
          <p className="text-xl font-bold text-slate-800 mt-2">{result.surgeProbability}% Probability</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Current Demand</p>
          <div className="w-full bg-slate-100 h-3 rounded-full mt-3 relative overflow-hidden">
             <div 
              className={`h-full transition-all duration-1000 ${result.predictedDemandLevel > 70 ? 'bg-rose-500' : result.predictedDemandLevel > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${result.predictedDemandLevel}%` }}
             ></div>
          </div>
          <p className="text-xs font-bold text-slate-600 mt-2">{result.predictedDemandLevel}/100 Score</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2">
          <i className="fas fa-history text-indigo-500"></i>
          24-Hour Demand Projection
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.hourlyPattern}>
              <defs>
                <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Area type="monotone" dataKey="demand" stroke="#6366f1" fillOpacity={1} fill="url(#colorDemand)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <h4 className="text-indigo-800 font-bold mb-2 flex items-center gap-2">
            <i className="fas fa-lightbulb"></i>
            Impact Analysis
          </h4>
          <div className="space-y-3">
            <div>
              <p className="text-[10px] font-bold text-indigo-400 uppercase">Weather Impact</p>
              <p className="text-sm text-indigo-700 font-medium">{result.weatherImpact}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-indigo-400 uppercase">Event Impact</p>
              <p className="text-sm text-indigo-700 font-medium">{result.eventImpact}</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl">
          <h4 className="text-indigo-400 font-bold mb-2">System Reasoning</h4>
          <p className="text-slate-300 text-sm leading-relaxed italic">
             "{result.explanation}"
          </p>
          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Confidence: 94.2%</span>
            <i className="fas fa-shield-check text-emerald-500"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
