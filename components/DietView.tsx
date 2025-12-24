
import React, { useState } from 'react';
import { AppState } from '../types';
import { MEAL_PLANS, DIET_RULES } from '../constants';
import { UtensilsCrossed, Sparkles, AlertTriangle, Droplets, ShieldCheck } from 'lucide-react';
import { checkMealWarning } from '../geminiService';

interface DietViewProps {
  state: AppState;
}

const DietView: React.FC<DietViewProps> = ({ state }) => {
  const budget = state.profile?.budget || 'normal';
  const plans = MEAL_PLANS[budget];
  
  const [mealInput, setMealInput] = useState('');
  const [analyzerResult, setAnalyzerResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeMeal = async () => {
    if (!mealInput.trim()) return;
    setLoading(true);
    const result = await checkMealWarning(mealInput);
    setAnalyzerResult(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      <h2 className="text-3xl font-oswald font-bold text-orange-500 uppercase italic tracking-tighter">Nutrition Control</h2>
      
      {/* DIET RULES */}
      <section className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="text-orange-500" size={20} />
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">The Champion's Rules</h3>
        </div>
        <div className="space-y-3">
          {DIET_RULES.map((rule, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-black/40 rounded-xl border border-zinc-800/50">
               <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
               <p className="text-xs font-bold text-zinc-300 uppercase tracking-tight">{rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MEAL ANALYZER */}
      <section className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-orange-500" size={20} />
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">AI Nutrition Scan</h3>
        </div>
        <p className="text-[10px] text-zinc-500 italic">Describe your meal to see if it fits your weight loss macro goals.</p>
        <textarea 
          value={mealInput}
          onChange={e => setMealInput(e.target.value)}
          placeholder="e.g. 2 eggs, bowl of dal and one small cup of rice..."
          className="w-full bg-black border border-zinc-800 rounded-2xl p-4 text-sm text-zinc-300 min-h-[100px] outline-none focus:border-orange-500 transition-all shadow-inner"
        />
        <button 
          onClick={analyzeMeal}
          disabled={loading}
          className="w-full bg-orange-500 text-black font-extrabold py-4 rounded-2xl uppercase text-xs tracking-widest disabled:opacity-50 shadow-lg shadow-orange-500/10 active:scale-95 transition-transform"
        >
          {loading ? 'Scanning Macros...' : 'Run Scan'}
        </button>

        {analyzerResult && (
          <div className={`mt-4 p-5 rounded-2xl flex gap-3 animate-in zoom-in-95 duration-300 ${
            analyzerResult.toLowerCase().includes('solid fuel') 
            ? 'bg-green-500/10 border border-green-500/20 text-green-200' 
            : 'bg-red-500/10 border border-red-500/20 text-red-200'
          }`}>
             {analyzerResult.toLowerCase().includes('solid fuel') ? <Sparkles size={20} /> : <AlertTriangle size={20} />}
             <p className="text-xs italic leading-relaxed">{analyzerResult}</p>
          </div>
        )}
      </section>

      {/* MEAL RECOMMENDATIONS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Budget Meal Plan ({budget})</h3>
        </div>
        
        {(Object.entries(plans) as [string, string[]][]).map(([time, options]) => (
          <div key={time} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
            <h4 className="text-orange-500 font-oswald text-xl uppercase mb-4 italic border-b border-zinc-800 pb-2">{time}</h4>
            <div className="space-y-3">
              {options.map((opt, i) => (
                <div key={i} className="flex items-center gap-3 bg-black/20 p-3 rounded-xl">
                  <UtensilsCrossed size={14} className="text-zinc-600" />
                  <p className="text-xs text-zinc-300 font-medium">{opt}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default DietView;
