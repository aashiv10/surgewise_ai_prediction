
import React from 'react';

interface ForecastReportProps {
  onBack: () => void;
}

const ForecastReport: React.FC<ForecastReportProps> = ({ onBack }) => {
  return (
    <div className="animate-in fade-in zoom-in-95 duration-500 max-w-4xl mx-auto space-y-8">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
      >
        <i className="fas fa-arrow-left text-sm"></i>
        Back to Dashboard
      </button>

      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-100">
        {/* Report Header */}
        <div className="bg-slate-900 p-10 text-white">
          <div className="flex justify-between items-start">
            <div>
              <span className="bg-indigo-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Confidential Briefing</span>
              <h1 className="text-4xl font-black mt-4 leading-tight">Strategic Demand Forecast:<br/>24H Urban Projection</h1>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Ref ID</p>
              <p className="text-xl font-mono text-indigo-400">#SW-99812-AI</p>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <i className="fas fa-calendar-alt text-indigo-500"></i>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-clock text-indigo-500"></i>
              <span>Next 24 Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-microchip text-indigo-500"></i>
              <span>Gemini 3 Analysis</span>
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="p-10 space-y-10">
          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs">01</span>
              Executive Summary
            </h2>
            <p className="text-slate-600 leading-relaxed">
              SurgeWise AI has detected a statistically significant convergence of variables affecting the upcoming morning commute. 
              The combination of <strong>scheduled rail maintenance</strong> on the North-South corridor and an <strong>85% probability of heavy rainfall</strong> 
              starting at 06:45 AM will create a record-high demand spike in the residential sectors (Zones 4, 12, and 19).
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
              <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                <i className="fas fa-exclamation-triangle"></i> High Risk Zones
              </h3>
              <ul className="space-y-2 text-sm text-amber-800 font-medium">
                <li className="flex justify-between"><span>Financial District (AM Peak)</span> <span className="font-black">2.4x Surge</span></li>
                <li className="flex justify-between"><span>Westside Transit Hub</span> <span className="font-black">1.9x Surge</span></li>
                <li className="flex justify-between"><span>Education Quarter</span> <span className="font-black">1.5x Surge</span></li>
              </ul>
            </section>
            <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                <i className="fas fa-cloud-rain"></i> Weather Sensitivity
              </h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                Precipitation threshold of 2mm/hr is expected to trigger a <strong>34% shift</strong> from public transit to ride-hailing services. 
                Driver cancellation rates typically increase by 12% in these conditions.
              </p>
            </section>
          </div>

          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs">02</span>
              Operational Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow">
                <i className="fas fa-users text-indigo-500 mb-2"></i>
                <h4 className="font-bold text-slate-800 text-sm">Driver Staging</h4>
                <p className="text-xs text-slate-500 mt-1">Reposition 15% of idle fleet to the North Perimeter by 06:15 AM.</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow">
                <i className="fas fa-percentage text-emerald-500 mb-2"></i>
                <h4 className="font-bold text-slate-800 text-sm">Incentive Plan</h4>
                <p className="text-xs text-slate-500 mt-1">Activate $4.00 per-trip bonus for West-bound rides between 07:00-09:00.</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow">
                <i className="fas fa-bell text-rose-500 mb-2"></i>
                <h4 className="font-bold text-slate-800 text-sm">User Alerts</h4>
                <p className="text-xs text-slate-500 mt-1">Notify riders in Zone 4 to book 15 minutes earlier than usual.</p>
              </div>
            </div>
          </section>

          <div className="pt-8 border-t border-slate-100 flex items-center justify-between opacity-50">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                <i className="fas fa-check text-slate-400"></i>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase">Approved By</p>
                <p className="text-xs font-bold">SurgeWise Core AI</p>
              </div>
            </div>
            <p className="text-[10px] font-mono">HASH: 44B12-X90-Y02-Z99</p>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center pb-12">
         <button 
           onClick={() => window.print()}
           className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg text-sm font-bold hover:bg-slate-300 transition-colors flex items-center gap-2"
         >
           <i className="fas fa-print"></i>
           Export as PDF
         </button>
      </div>
    </div>
  );
};

export default ForecastReport;
