import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Apple, Plus, Coffee, Utensils, Moon, Info, ChevronRight, Trash2, Edit2, CheckCircle2, Search, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';
import { DietPlan } from '../types';
import { generateDietPlan } from '../services/AIService';

export const DietPlans: React.FC = () => {
  const { dietPlans, members, users, addDietPlan, updateDietPlan, deleteDietPlan } = useData();
  const { user: currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<DietPlan | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const isTrainer = currentUser?.role === 'TRAINER';

  const [formData, setFormData] = useState<Omit<DietPlan, 'id'>>({
    gymId: 'gym_1',
    name: '',
    description: '',
    meals: [{ time: '08:00 AM', meal: 'Breakfast', items: '', calories: 0 }],
    assignedTo: []
  });

  const filteredPlans = dietPlans.filter(plan => 
    plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plan.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAIGenerate = async () => {
    if (formData.assignedTo.length === 0) {
      alert('Please select at least one member to generate a personalized plan.');
      return;
    }

    const memberId = formData.assignedTo[0];
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    setIsGenerating(true);
    try {
      const plan = await generateDietPlan({
        age: 25,
        gender: 'Male',
        weight: member.stats.weight,
        goal: member.stats.fitnessGoals?.[0] || 'Fitness',
        dietaryPreference: 'High Protein'
      });

      if (plan) {
        setFormData({
          ...formData,
          name: plan.name || formData.name,
          description: plan.description || formData.description,
          meals: plan.meals || plan.days?.[0]?.meals || formData.meals
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenModal = (plan?: DietPlan) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        gymId: plan.gymId,
        name: plan.name,
        description: plan.description,
        meals: [...plan.meals],
        assignedTo: plan.assignedTo || []
      });
    } else {
      setEditingPlan(null);
      setFormData({
        gymId: 'gym_1',
        name: '',
        description: '',
        meals: [{ time: '08:00 AM', meal: 'Breakfast', items: '', calories: 0 }],
        assignedTo: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPlan) {
      updateDietPlan(editingPlan.id, formData);
    } else {
      addDietPlan(formData);
    }
    setIsModalOpen(false);
  };

  const addMeal = () => {
    setFormData({
      ...formData,
      meals: [...formData.meals, { time: '12:00 PM', meal: 'New Meal', items: '', calories: 0 }]
    });
  };

  const removeMeal = (index: number) => {
    const newMeals = formData.meals.filter((_, i) => i !== index);
    setFormData({ ...formData, meals: newMeals });
  };

  const updateMeal = (index: number, field: string, value: any) => {
    const newMeals = [...formData.meals];
    newMeals[index] = { ...newMeals[index], [field]: value };
    setFormData({ ...formData, meals: newMeals });
  };

  const toggleAssignment = (memberId: string) => {
    const assignedTo = formData.assignedTo || [];
    if (assignedTo.includes(memberId)) {
      setFormData({ ...formData, assignedTo: assignedTo.filter(id => id !== memberId) });
    } else {
      setFormData({ ...formData, assignedTo: [...assignedTo, memberId] });
    }
  };

  const activePlan = filteredPlans[0] || null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Diet & Nutrition</h2>
          <p className="text-zinc-500">Personalized meal plans and nutritional guidance.</p>
        </div>
        {isTrainer && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all w-full sm:w-auto justify-center"
          >
            <Plus size={20} /> Create Diet Plan
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search diet plans..." 
                className="w-full pl-12 pr-4 py-3 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20" 
              />
            </div>
          </div>

          {activePlan ? (
            <div className="bg-white p-8 rounded-[40px] border border-zinc-200 shadow-sm relative group">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900">{activePlan.name}</h3>
                  <p className="text-sm text-zinc-500 mt-1">{activePlan.description}</p>
                </div>
                <div className="flex gap-2">
                  {isTrainer && (
                    <>
                      <button onClick={() => handleOpenModal(activePlan)} className="p-2 text-zinc-400 hover:text-emerald-500"><Edit2 size={18} /></button>
                      <button onClick={() => deleteDietPlan(activePlan.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={18} /></button>
                    </>
                  )}
                  <span className="px-4 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-widest">Active</span>
                </div>
              </div>

              <div className="space-y-6">
                {activePlan.meals.map((m, i) => (
                  <div key={i} className="flex gap-6 group/meal">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-400 group-hover/meal:bg-emerald-50 group-hover/meal:text-emerald-500 transition-colors shadow-sm">
                        {m.meal.toLowerCase().includes('breakfast') ? <Coffee size={20} /> : <Utensils size={20} />}
                      </div>
                      {i !== activePlan.meals.length - 1 && <div className="w-0.5 h-full bg-zinc-100 my-2" />}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-zinc-900">{m.meal}</h4>
                        <span className="text-xs font-mono text-zinc-400">{m.time}</span>
                      </div>
                      <p className="text-zinc-500 text-sm leading-relaxed mb-3">{m.items}</p>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-zinc-100 text-zinc-500 rounded text-[10px] font-bold uppercase tracking-widest">{m.calories} kcal</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-[40px] border border-zinc-200 text-center">
              <Apple size={48} className="mx-auto text-zinc-200 mb-4" />
              <p className="text-zinc-500 font-bold">No diet plans found.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 p-8 rounded-[40px] text-white shadow-xl shadow-zinc-900/20">
            <h3 className="text-lg font-bold mb-6">Daily Nutrition Goal</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">
                  <span>Protein</span>
                  <span className="text-white">145g / 180g</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[80%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">
                  <span>Carbs</span>
                  <span className="text-white">120g / 200g</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[60%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">
                  <span>Fats</span>
                  <span className="text-white">45g / 60g</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[75%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-4 flex items-center gap-2"><Info size={18} className="text-emerald-500" /> Pro Tips</h3>
            <div className="space-y-4">
              <div className="flex gap-3 text-sm text-zinc-500 leading-relaxed">
                <ChevronRight size={16} className="text-emerald-500 shrink-0 mt-1" />
                <p>Drink at least 4 liters of water daily to stay hydrated during workouts.</p>
              </div>
              <div className="flex gap-3 text-sm text-zinc-500 leading-relaxed">
                <ChevronRight size={16} className="text-emerald-500 shrink-0 mt-1" />
                <p>Avoid processed sugars and late-night heavy meals for better results.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingPlan ? 'Edit Diet Plan' : 'Create Diet Plan'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAIGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl font-bold text-xs hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={14} /> : <Sparkles size={14} />}
              AI Magic Generate
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Plan Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 font-medium" 
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Description</label>
              <textarea 
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 font-medium min-h-[80px]" 
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-zinc-900">Meals</h4>
              <button type="button" onClick={addMeal} className="text-xs font-bold text-emerald-600 hover:text-emerald-500 flex items-center gap-1">
                <Plus size={14} /> Add Meal
              </button>
            </div>
            <div className="space-y-3">
              {formData.meals.map((meal, i) => (
                <div key={i} className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 space-y-3">
                  <div className="flex gap-3">
                    <input 
                      required
                      placeholder="Meal Name (e.g. Breakfast)"
                      value={meal.meal}
                      onChange={(e) => updateMeal(i, 'meal', e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                    />
                    <input 
                      placeholder="Time"
                      value={meal.time}
                      onChange={(e) => updateMeal(i, 'time', e.target.value)}
                      className="w-32 px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                    />
                    <button type="button" onClick={() => removeMeal(i)} className="p-2 text-zinc-400 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <input 
                      required
                      placeholder="Items (e.g. 2 eggs, oats)"
                      value={meal.items}
                      onChange={(e) => updateMeal(i, 'items', e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                    />
                    <input 
                      type="number"
                      placeholder="Calories"
                      value={meal.calories}
                      onChange={(e) => updateMeal(i, 'calories', Number(e.target.value))}
                      className="w-32 px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-zinc-900">Assign to Members</h4>
            <div className="grid grid-cols-2 gap-2 max-h-[150px] overflow-y-auto p-2">
              {members.map(member => {
                const user = users.find(u => u.uid === member.userId);
                const isAssigned = formData.assignedTo?.includes(member.id);
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => toggleAssignment(member.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isAssigned ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-zinc-100 text-zinc-600'
                    }`}
                  >
                    <span className="text-xs font-bold">{user?.displayName}</span>
                    {isAssigned && <CheckCircle2 size={14} />}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-emerald-500 hover:text-black transition-all shadow-xl hover:shadow-emerald-500/20 mt-4"
          >
            {editingPlan ? 'Update Plan' : 'Create Plan'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
