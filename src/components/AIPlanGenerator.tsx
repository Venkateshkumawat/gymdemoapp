import React, { useState } from 'react';
import { Bot, Sparkles, Loader2, Check, ArrowRight, Save, RefreshCw } from 'lucide-react';
import { generateWorkoutPlan, generateDietPlan } from '../services/AIService';
import { motion, AnimatePresence } from 'motion/react';

interface AIPlanGeneratorProps {
  type: 'workout' | 'diet';
  member: any;
  onSave: (plan: any) => void;
}

export const AIPlanGenerator: React.FC<AIPlanGeneratorProps> = ({ type, member, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const plan = type === 'workout' 
        ? await generateWorkoutPlan(member) 
        : await generateDietPlan(member);
      
      if (plan) {
        setGeneratedPlan(plan);
      } else {
        setError("Failed to generate plan. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[40px] border border-zinc-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-black p-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-black shadow-lg shadow-primary/20 rotate-3">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white italic uppercase tracking-tight">AI {type === 'workout' ? 'Workout' : 'Diet'} Generator</h3>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1">Powered by Jaipur Fitness Iconic AI</p>
          </div>
        </div>
        {!generatedPlan && (
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-3 bg-primary text-black font-bold rounded-2xl hover:bg-primary-400 transition-all flex items-center gap-2 shadow-lg shadow-primary/10 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {loading ? 'Generating...' : 'Generate Plan'}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-8">
        <AnimatePresence mode="wait">
          {!generatedPlan ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-zinc-300" size={40} />
              </div>
              <h4 className="text-lg font-bold text-zinc-900 mb-2">Ready to generate a personalized plan?</h4>
              <p className="text-zinc-500 max-w-sm mx-auto text-sm font-medium">
                Our AI will analyze {member.displayName}'s goals and profile to create a custom {type} plan.
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="plan"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-2xl font-bold text-zinc-900 italic uppercase tracking-tight">{generatedPlan.name}</h4>
                  <p className="text-zinc-500 font-medium mt-1">{generatedPlan.description}</p>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={handleGenerate}
                    className="p-3 bg-zinc-50 text-zinc-500 rounded-2xl hover:bg-zinc-100 transition-all"
                  >
                    <RefreshCw size={20} />
                  </button>
                  <button 
                    onClick={() => onSave(generatedPlan)}
                    className="px-6 py-3 bg-black text-white font-bold rounded-2xl hover:bg-primary hover:text-black transition-all flex items-center gap-2"
                  >
                    <Save size={20} /> Assign Plan
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {generatedPlan.days?.slice(0, 4).map((day: any, i: number) => (
                  <div key={i} className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{day.day}</span>
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{day.focus || 'General'}</span>
                    </div>
                    <div className="space-y-3">
                      {(day.exercises || day.meals)?.slice(0, 3).map((item: any, j: number) => (
                        <div key={j} className="flex items-center justify-between">
                          <p className="text-sm font-bold text-zinc-900">{item.name || item.time}</p>
                          <p className="text-xs text-zinc-500 font-bold">{item.sets || item.items}</p>
                        </div>
                      ))}
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest text-center pt-2 border-t border-zinc-200">
                        + More details in full plan
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-500 rounded-2xl text-sm font-bold flex items-center gap-2">
            <Bot size={18} /> {error}
          </div>
        )}
      </div>
    </div>
  );
};
