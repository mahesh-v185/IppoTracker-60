
import React, { useState } from 'react';
import { UserProfile, Gender, BudgetLevel } from '../types';
import { ShieldAlert } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    weight: 80,
    height: 175,
    age: 25,
    gender: 'male' as Gender,
    budget: 'normal' as BudgetLevel,
    hasGymAccess: false,
    pushups: 10,
    squats: 15,
    runDistance: 1.0,
  });

  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: UserProfile = {
      ...formData,
      initialStamina: {
        pushups: formData.pushups,
        squats: formData.squats,
        runDistance: formData.runDistance,
      },
      startDate: new Date().toISOString(),
    };
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col p-6 items-center justify-center">
      <div className="w-full max-w-md bg-zinc-900 rounded-3xl p-8 border border-zinc-800 shadow-2xl">
        <h1 className="text-3xl font-oswald font-bold text-orange-500 mb-2 uppercase italic tracking-tighter">Enter the Ring</h1>
        <p className="text-zinc-400 text-sm mb-8 italic">"Don't stop when you're tired. Stop when you're done."</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <div>
                <label className="block text-xs uppercase font-bold text-zinc-500 mb-1">Combatant Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white focus:border-orange-500 outline-none transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-bold text-zinc-500 mb-1">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: Number(e.target.value)})}
                    className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold text-zinc-500 mb-1">Age</label>
                  <input 
                    type="number" 
                    value={formData.age}
                    onChange={e => setFormData({...formData, age: Number(e.target.value)})}
                    className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-zinc-500 mb-1">Budget Level</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, budget: 'low'})}
                    className={`p-4 rounded-xl border text-xs font-bold uppercase transition-all ${formData.budget === 'low' ? 'bg-orange-500 text-black border-orange-500' : 'border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
                  >Low Budget</button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, budget: 'normal'})}
                    className={`p-4 rounded-xl border text-xs font-bold uppercase transition-all ${formData.budget === 'normal' ? 'bg-orange-500 text-black border-orange-500' : 'border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
                  >Normal</button>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-zinc-100 text-black font-bold py-4 rounded-2xl hover:bg-white transition-colors uppercase tracking-widest mt-4"
              >Next: Facilities & Stats</button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-500">
               <div>
                <label className="block text-xs uppercase font-bold text-zinc-500 mb-2">Facility Access</label>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, hasGymAccess: !formData.hasGymAccess})}
                  className={`w-full p-4 rounded-xl border text-xs font-bold uppercase flex justify-between items-center transition-all ${formData.hasGymAccess ? 'bg-orange-500 text-black border-orange-500' : 'border-zinc-800 text-zinc-500'}`}
                >
                  <span>Do you have a gym?</span>
                  <span className="bg-black/20 px-3 py-1 rounded-full">{formData.hasGymAccess ? 'YES' : 'NO'}</span>
                </button>
              </div>
               <div>
                <label className="block text-xs uppercase font-bold text-zinc-500 mb-1">Current Max Push-ups</label>
                <input 
                  type="number" 
                  value={formData.pushups}
                  onChange={e => setFormData({...formData, pushups: Number(e.target.value)})}
                  className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none"
                />
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 p-4 rounded-2xl flex gap-3">
                <ShieldAlert className="text-orange-500 shrink-0" size={24} />
                <p className="text-[10px] text-orange-200">
                  STOP immediately if you feel sharp pain, dizziness, or chest pain. This program is high intensity. Seek medical advice before starting.
                </p>
              </div>
              <div className="flex gap-2 pt-4">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 border border-zinc-800 text-zinc-500 font-bold py-4 rounded-2xl uppercase tracking-widest"
                >Back</button>
                <button 
                  type="submit"
                  className="w-2/3 bg-orange-500 text-black font-bold py-4 rounded-2xl hover:bg-orange-400 transition-colors uppercase tracking-widest shadow-lg shadow-orange-500/20"
                >Start Program</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
