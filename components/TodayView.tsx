
import React, { useState, useEffect, useRef } from 'react';
import { AppState, DailyLog, Phase } from '../types';
import { PHASES, ScalableExercise, DIET_RULES, MEAL_PLANS } from '../constants';
import { MapPin, Play, Square, CheckCircle, ChevronDown, ChevronUp, AlertCircle, Dumbbell, Clock, Droplets, Utensils, Zap } from 'lucide-react';
import { getMotivationalSummary } from '../geminiService';

interface TodayViewProps {
  state: AppState;
  updateLog: (log: DailyLog) => void;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const TodayView: React.FC<TodayViewProps> = ({ state, updateLog }) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const currentLog = state.logs.find(l => l.date === todayStr) || {
    date: todayStr,
    distanceCompleted: 0,
    distanceTarget: 0,
    timeSpent: 0,
    waterLiters: 0,
    workoutType: state.profile?.hasGymAccess ? 'gym' : 'home',
    dietRules: { noSugar: false, noFried: false, stopEating9PM: false, proteinMet: false },
    tasks: {},
    energyLevel: 5,
    sleepHours: 8,
    meals: []
  };

  const currentPhaseIdx = PHASES.findIndex(p => state.currentDay >= p.range[0] && state.currentDay <= p.range[1]);
  const currentPhase = PHASES[currentPhaseIdx !== -1 ? currentPhaseIdx : 0];
  const targetDist = currentPhase.distanceBase;

  const [tracking, setTracking] = useState(false);
  const [manualEntry, setManualEntry] = useState(false);
  const [manualKm, setManualKm] = useState(currentLog.distanceCompleted.toString());
  const [manualMins, setManualMins] = useState(Math.floor(currentLog.timeSpent / 60).toString());
  const [motivation, setMotivation] = useState<string | null>(null);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  
  const geoWatchId = useRef<number | null>(null);
  const lastPos = useRef<GeolocationPosition | null>(null);
  const timerInterval = useRef<number | null>(null);

  useEffect(() => {
    const fetchMotivation = async () => {
      const streak = state.logs.filter(l => l.distanceCompleted > 0).length;
      const msg = await getMotivationalSummary(state.currentDay, currentPhase.name, {
        currentDist: currentLog.distanceCompleted,
        targetDist: targetDist,
        streak: streak,
        totalKm: state.logs.reduce((s, l) => s + l.distanceCompleted, 0).toFixed(1)
      });
      setMotivation(msg);
    };
    fetchMotivation();
  }, [state.currentDay]);

  useEffect(() => {
    if (tracking) {
      timerInterval.current = window.setInterval(() => {
        updateLog({ ...currentLog, timeSpent: (currentLog.timeSpent || 0) + 1 });
      }, 1000);
    } else {
      if (timerInterval.current) clearInterval(timerInterval.current);
    }
    return () => { if (timerInterval.current) clearInterval(timerInterval.current); };
  }, [tracking, currentLog.date]);

  const toggleDietRule = (rule: keyof DailyLog['dietRules']) => {
    const newRules = { ...currentLog.dietRules, [rule]: !currentLog.dietRules[rule] };
    updateLog({ ...currentLog, dietRules: newRules });
  };

  const addWater = (amount: number) => {
    updateLog({ ...currentLog, waterLiters: Number((currentLog.waterLiters + amount).toFixed(1)) });
  };

  const toggleTask = (taskId: string) => {
    const newTasks = { ...currentLog.tasks, [taskId]: !currentLog.tasks[taskId] };
    updateLog({ ...currentLog, tasks: newTasks });
  };

  const startTracking = () => {
    if ("geolocation" in navigator) {
      setTracking(true);
      geoWatchId.current = navigator.geolocation.watchPosition(
        (pos) => {
          if (lastPos.current) {
            const dist = calculateDistance(lastPos.current.coords.latitude, lastPos.current.coords.longitude, pos.coords.latitude, pos.coords.longitude);
            updateLog({ ...currentLog, distanceCompleted: Number((currentLog.distanceCompleted + dist).toFixed(2)) });
          }
          lastPos.current = pos;
        },
        null, { enableHighAccuracy: true }
      );
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const getScaledReps = (ex: ScalableExercise) => {
    if (!ex.scalingKey || !state.profile) return ex.reps;
    const initial = state.profile.initialStamina[ex.scalingKey] || 10;
    const bonus = 1 + (state.currentDay * 0.015);
    return `${ex.reps} of ${Math.ceil(initial * ex.baseMultiplier * bonus)} reps`;
  };

  const streakCount = state.logs.filter(l => l.distanceCompleted > 0).length;
  const progressPercent = Math.min(100, (currentLog.distanceCompleted / targetDist) * 100);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {/* Motivational Briefing */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-orange-500 font-oswald text-2xl uppercase italic tracking-tighter">{currentPhase.name}</h2>
            <div className="flex gap-2 mt-1">
              <div className="bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase">STREAK: {streakCount} DAYS</div>
            </div>
          </div>
          <Zap className="text-orange-500 opacity-20" size={40} />
        </div>
        {motivation && (
          <div className="mt-4 p-4 bg-orange-500/5 border-l-4 border-orange-500 rounded-r-2xl text-sm italic text-zinc-300 leading-relaxed">
            "{motivation}"
          </div>
        )}
      </div>

      {/* DISTANCE SECTION */}
      <section className="bg-zinc-900 border-2 border-orange-500/50 rounded-3xl p-6 shadow-xl shadow-orange-500/5">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1 mb-2">
              <MapPin size={12} /> Live Distance Tracking
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-oswald font-bold leading-none tracking-tighter">{currentLog.distanceCompleted}</span>
              <span className="text-zinc-500 text-sm font-bold">/ {targetDist} KM</span>
            </div>
          </div>
          <div className="text-right">
             <div className="flex flex-col items-end gap-1">
               <span className="text-[10px] font-bold text-zinc-500 uppercase flex items-center gap-1"><Clock size={12} /> Timer</span>
               <span className="text-3xl font-oswald font-bold text-orange-500">{formatTime(currentLog.timeSpent || 0)}</span>
             </div>
          </div>
        </div>

        <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden mb-8 p-1">
          <div className="h-full bg-orange-500 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progressPercent}%` }}></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {!tracking ? (
            <button onClick={startTracking} className="bg-white text-black font-extrabold py-4 rounded-2xl uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
              <Play size={16} fill="black" /> Start Session
            </button>
          ) : (
            <button onClick={() => setTracking(false)} className="bg-red-600 text-white font-extrabold py-4 rounded-2xl uppercase text-xs tracking-widest animate-pulse flex items-center justify-center gap-2">
              <Square size={16} fill="white" /> Stop Session
            </button>
          )}
          <button onClick={() => setManualEntry(!manualEntry)} className="border border-zinc-700 text-zinc-300 font-extrabold py-4 rounded-2xl uppercase text-xs tracking-widest hover:bg-zinc-800 transition-all">
            Manual Log
          </button>
        </div>

        {manualEntry && (
          <div className="mt-6 p-4 bg-black/40 rounded-2xl space-y-4 border border-zinc-800 animate-in slide-in-from-top-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-500 mb-2 block">Distance (KM)</label>
                <input type="number" step="0.01" value={manualKm} onChange={e => setManualKm(e.target.value)} className="w-full bg-black border border-zinc-700 rounded-xl p-3 text-white outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-500 mb-2 block">Duration (Mins)</label>
                <input type="number" value={manualMins} onChange={e => setManualMins(e.target.value)} className="w-full bg-black border border-zinc-700 rounded-xl p-3 text-white outline-none focus:border-orange-500" />
              </div>
            </div>
            <button onClick={() => { updateLog({...currentLog, distanceCompleted: parseFloat(manualKm), timeSpent: parseInt(manualMins)*60}); setManualEntry(false); }} className="w-full bg-orange-500 text-black py-3 rounded-xl font-bold text-xs uppercase tracking-widest">Update Today's Log</button>
          </div>
        )}
      </section>

      {/* DAILY NUTRITION CHECKLIST */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="text-orange-500" size={18} />
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Nutrition Rules</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'noSugar', label: 'No Sugar' },
            { id: 'noFried', label: 'No Fried' },
            { id: 'stopEating9PM', label: '9PM Cutoff' },
            { id: 'proteinMet', label: 'High Protein' }
          ].map(rule => (
            <button 
              key={rule.id}
              onClick={() => toggleDietRule(rule.id as any)}
              className={`p-3 rounded-xl border text-[10px] font-bold uppercase transition-all flex items-center justify-between ${currentLog.dietRules[rule.id as keyof DailyLog['dietRules']] ? 'bg-orange-500 text-black border-orange-500' : 'bg-black border-zinc-800 text-zinc-500'}`}
            >
              {rule.label}
              {currentLog.dietRules[rule.id as keyof DailyLog['dietRules']] && <CheckCircle size={12} />}
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between bg-black rounded-2xl p-4 border border-zinc-800">
           <div className="flex items-center gap-3">
              <Droplets className="text-blue-500" size={20} />
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase">Water Intake</p>
                <p className="text-xl font-oswald font-bold">{currentLog.waterLiters} / 4.0 L</p>
              </div>
           </div>
           <div className="flex gap-2">
              <button onClick={() => addWater(0.25)} className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded-lg text-xs font-bold transition-all">+0.25L</button>
              <button onClick={() => addWater(0.5)} className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded-lg text-xs font-bold transition-all">+0.5L</button>
           </div>
        </div>
      </section>

      {/* WORKOUT PROGRAM SELECTOR */}
      <section className="space-y-4">
        <div className="flex justify-between items-center pl-2">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Training Program</h3>
          <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            <button onClick={() => updateLog({...currentLog, workoutType: 'home'})} className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${currentLog.workoutType === 'home' ? 'bg-white text-black' : 'text-zinc-500'}`}>Home</button>
            <button onClick={() => updateLog({...currentLog, workoutType: 'gym'})} className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${currentLog.workoutType === 'gym' ? 'bg-white text-black' : 'text-zinc-500'}`}>Gym</button>
          </div>
        </div>

        <div className="space-y-3">
          {(currentLog.workoutType === 'home' ? currentPhase.exercises : currentPhase.gymExercises).map((ex) => (
            <div key={ex.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300">
              <div 
                onClick={() => setExpandedTask(expandedTask === ex.id ? null : ex.id)}
                className="p-5 flex items-center gap-4 cursor-pointer hover:bg-zinc-800/50 transition-colors"
              >
                <div onClick={(e) => { e.stopPropagation(); toggleTask(ex.id); }} className={`shrink-0 w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${currentLog.tasks[ex.id] ? 'bg-orange-500 border-orange-500' : 'border-zinc-700'}`}>
                  {currentLog.tasks[ex.id] && <CheckCircle size={20} className="text-black" />}
                </div>
                <div className="flex-1">
                  <h4 className={`font-bold uppercase tracking-tighter ${currentLog.tasks[ex.id] ? 'line-through text-zinc-600' : 'text-zinc-100'}`}>{ex.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase">{getScaledReps(ex)}</p>
                </div>
                {expandedTask === ex.id ? <ChevronUp size={20} className="text-zinc-600" /> : <ChevronDown size={20} className="text-zinc-600" />}
              </div>
              
              {expandedTask === ex.id && (
                <div className="px-5 pb-5 pt-2 border-t border-zinc-800/50 animate-in slide-in-from-top-2">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-orange-500 uppercase mb-1">Target Form</p>
                      <p className="text-xs text-zinc-400 italic">{ex.form || 'Follow standard tempo.'}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Breathing</p>
                        <p className="text-[11px] text-zinc-400">{ex.breathing || 'Exhale on effort.'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-red-500 uppercase mb-1">Common Mistake</p>
                        <p className="text-[11px] text-zinc-400">{ex.mistakes || 'Rushing reps.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SAFETY NOTICE */}
      <div className="bg-red-950/20 border border-red-500/20 p-6 rounded-3xl flex gap-4">
        <AlertCircle className="text-red-500 shrink-0" size={24} />
        <div>
          <h4 className="text-red-500 text-sm font-bold uppercase mb-2">Health & Safety Protocol</h4>
          <p className="text-xs text-zinc-400 leading-relaxed">If you experience sharp joint pain, extreme dizziness, or shortness of breath, stop immediately. Rest is part of the training. Stay hydrated (min 3L today).</p>
        </div>
      </div>

    </div>
  );
};

export default TodayView;
