
import React, { useMemo } from 'react';
import { AppState } from '../types';
import { AreaChart, Area, XAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Trophy, Clock, Timer, CheckSquare, Droplet } from 'lucide-react';

interface ProgressViewProps {
  state: AppState;
}

const formatDuration = (totalSeconds: number) => {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};

const ProgressView: React.FC<ProgressViewProps> = ({ state }) => {
  const chartData = useMemo(() => {
    return state.logs.map(log => ({
      day: log.date.split('-').slice(2).join('/'),
      dist: log.distanceCompleted,
      water: log.waterLiters,
      weight: log.weight || state.profile?.weight || 0
    }));
  }, [state.logs, state.profile]);

  const totalDist = state.logs.reduce((acc, log) => acc + (log.distanceCompleted || 0), 0);
  const totalSeconds = state.logs.reduce((acc, log) => acc + (log.timeSpent || 0), 0);
  const totalWater = state.logs.reduce((acc, log) => acc + (log.waterLiters || 0), 0);
  
  const completionPercent = useMemo(() => {
    if (state.logs.length === 0) return 0;
    const totalPossibleTasks = state.logs.length * 5; // Simplified average tasks per day
    const completedTasks = state.logs.reduce((acc, log) => acc + Object.values(log.tasks).filter(v => v).length, 0);
    return Math.min(100, Math.floor((completedTasks / totalPossibleTasks) * 100));
  }, [state.logs]);

  const currentWeight = state.logs.length > 0 && state.logs[state.logs.length - 1].weight 
    ? state.logs[state.logs.length - 1].weight 
    : state.profile?.weight || 0;
  
  const weightChange = state.profile?.weight ? (currentWeight - state.profile.weight).toFixed(1) : 0;

  const getBadges = () => {
    const badges = [];
    if (totalDist >= 10) badges.push({ name: 'Scout', dist: 10, icon: '🏃' });
    if (totalDist >= 25) badges.push({ name: 'Warrior', dist: 25, icon: '⚔️' });
    if (totalDist >= 50) badges.push({ name: 'Spartan', dist: 50, icon: '🏛️' });
    if (totalDist >= 100) badges.push({ name: 'Immortal', dist: 100, icon: '🔥' });
    return badges;
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      <h2 className="text-3xl font-oswald font-bold text-orange-500 uppercase italic tracking-tighter">Performance Stats</h2>

      {/* Summary Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-2">Completion</p>
          <div className="flex items-center gap-2">
            <CheckSquare className="text-orange-500" size={18} />
            <span className="text-2xl font-oswald font-bold">{completionPercent}%</span>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-2">Total Hydration</p>
          <div className="flex items-center gap-2">
            <Droplet className="text-blue-500" size={18} />
            <span className="text-2xl font-oswald font-bold">{totalWater.toFixed(1)}L</span>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-2">Total Distance</p>
          <div className="flex items-center gap-2">
            <Trophy className="text-orange-500" size={18} />
            <span className="text-2xl font-oswald font-bold">{totalDist.toFixed(1)} KM</span>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-2">Weight Delta</p>
          <div className="flex items-center gap-2">
            {Number(weightChange) <= 0 ? <TrendingDown className="text-green-500" size={18} /> : <TrendingUp className="text-red-500" size={18} />}
            <span className="text-2xl font-oswald font-bold">{weightChange} KG</span>
          </div>
        </div>
      </div>

      {/* Distance Area Chart */}
      <section className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
        <h3 className="text-xs font-bold text-zinc-500 uppercase mb-6 tracking-widest">Training Volume Trend</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorDist" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="day" hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                itemStyle={{ color: '#f97316' }}
              />
              <Area type="monotone" dataKey="dist" stroke="#f97316" fillOpacity={1} fill="url(#colorDist)" strokeWidth={4} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Badges Display */}
      <section>
        <h3 className="text-xs font-bold text-zinc-500 uppercase mb-4 tracking-widest pl-2">Hall of Fame</h3>
        <div className="grid grid-cols-4 gap-3">
          {getBadges().map((badge, idx) => (
            <div key={idx} className="bg-orange-500 text-black flex flex-col items-center justify-center p-4 rounded-2xl aspect-square shadow-xl shadow-orange-500/10 active:scale-95 transition-transform">
              <span className="text-2xl mb-1">{badge.icon}</span>
              <span className="text-[8px] font-extrabold uppercase tracking-tighter text-center leading-none">{badge.name}</span>
            </div>
          ))}
          {getBadges().length === 0 && (
             <div className="col-span-4 bg-zinc-900/50 border border-dashed border-zinc-800 p-10 rounded-3xl text-center text-zinc-600 text-xs italic">
                Consistency builds the legacy. Keep moving.
             </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProgressView;
