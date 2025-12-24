
import React from 'react';
import { DIET_TIPS } from '../constants';
import { BookOpen, HelpCircle, Info } from 'lucide-react';

const TipsView: React.FC = () => {
  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-oswald font-bold text-orange-500 uppercase italic">Coach's Knowledge</h2>

       <div className="space-y-4">
        {DIET_TIPS.map((tip, idx) => (
          <div key={idx} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <BookOpen size={60} />
            </div>
            <h3 className="text-lg font-oswald text-zinc-100 uppercase mb-2">{tip.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{tip.text}</p>
          </div>
        ))}
       </div>

       <section className="bg-orange-500 text-black p-6 rounded-2xl mt-8">
          <div className="flex items-center gap-3 mb-3">
            <HelpCircle size={24} />
            <h3 className="text-lg font-oswald font-bold uppercase">Why Consistency Matters</h3>
          </div>
          <p className="text-sm font-semibold italic">"The workout you didn't want to do is the one that transforms you the most."</p>
          <div className="mt-4 pt-4 border-t border-black/10">
            <p className="text-[10px] uppercase font-bold">Pro Tip:</p>
            <p className="text-xs">Checking your tasks every single day—even if you miss a workout—is the key to staying on the program for 60 full days.</p>
          </div>
       </section>

       <div className="flex items-center justify-center py-10 opacity-20">
          <Info size={16} className="mr-2" />
          <span className="text-[10px] uppercase font-bold tracking-widest">Version 1.0.2 • Made for Athletes</span>
       </div>
    </div>
  );
};

export default TipsView;
