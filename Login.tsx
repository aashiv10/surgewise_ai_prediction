
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/20 blur-[120px] rounded-full"></div>
      
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-700 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-indigo-600 rounded-2xl shadow-2xl shadow-indigo-500/20 mb-6">
            <i className="fas fa-bolt text-white text-3xl"></i>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">SurgeWise AI</h1>
          <p className="text-slate-400 mt-2 font-medium">Network Administration Portal</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest">Operator Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  defaultValue="admin@surgewise.network"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  required
                />
                <i className="fas fa-envelope absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"></i>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest">Security Key</label>
              <div className="relative">
                <input 
                  type="password" 
                  defaultValue="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  required
                />
                <i className="fas fa-lock absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"></i>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <i className="fas fa-circle-notch fa-spin"></i>
              ) : (
                <>
                  <span>Initialize System</span>
                  <i className="fas fa-arrow-right text-xs"></i>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-not-allowed">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Secure Auth:</span>
              <i className="fab fa-google text-white text-lg"></i>
              <i className="fab fa-apple text-white text-lg"></i>
              <i className="fab fa-microsoft text-white text-lg"></i>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-500 text-[10px] mt-8 uppercase tracking-[0.2em] font-bold">
          Authorized Personnel Only • IP: 192.168.1.1
        </p>
      </div>
    </div>
  );
};

export default Login;
