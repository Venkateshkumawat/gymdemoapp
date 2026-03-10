import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Dumbbell, Plus, Play, Clock, MoreVertical, Search, User, Trash2, Edit2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';
import { WorkoutPlan } from '../types';

import { generateWorkoutPlan } from '../services/AIService';
import { Sparkles, Loader2 } from 'lucide-react';

export const Workouts: React.FC = () => {
  const { workoutPlans, members, users, addWorkoutPlan, updateWorkoutPlan, deleteWorkoutPlan } = useData();
  const { user: currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<WorkoutPlan | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const isTrainer = currentUser?.role === 'TRAINER';

  const [formData, setFormData] = useState<Omit<WorkoutPlan, 'id'>>({
    gymId: 'gym_1',
    name: '',
    description: '',
    exercises: [{ name: '', sets: 3, reps: '12' }],
    assignedTo: []
  });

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
      const plan = await generateWorkoutPlan({
        age: 25, // Mock or fetch from user profile if available
        gender: 'Male',
        weight: member.stats.weight,
        goal: member.stats.fitnessGoals?.[0] || 'Fitness',
        experience: 'Intermediate'
      });

      if (plan) {
        setFormData({
          ...formData,
          name: plan.name || formData.name,
          description: plan.description || formData.description,
          exercises: plan.exercises || plan.days?.[0]?.exercises || formData.exercises
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredPlans = workoutPlans.filter(plan => 
    plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plan.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (plan?: WorkoutPlan) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        gymId: plan.gymId,
        name: plan.name,
        description: plan.description,
        exercises: [...plan.exercises],
        assignedTo: plan.assignedTo || []
      });
    } else {
      setEditingPlan(null);
      setFormData({
        gymId: 'gym_1',
        name: '',
        description: '',
        exercises: [{ name: '', sets: 3, reps: '12' }],
        assignedTo: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPlan) {
      updateWorkoutPlan(editingPlan.id, formData);
    } else {
      addWorkoutPlan(formData);
    }
    setIsModalOpen(false);
  };

  const addExercise = () => {
    setFormData({
      ...formData,
      exercises: [...formData.exercises, { name: '', sets: 3, reps: '12' }]
    });
  };

  const removeExercise = (index: number) => {
    const newExercises = formData.exercises.filter((_, i) => i !== index);
    setFormData({ ...formData, exercises: newExercises });
  };

  const updateExercise = (index: number, field: string, value: any) => {
    const newExercises = [...formData.exercises];
    newExercises[index] = { ...newExercises[index], [field]: value };
    setFormData({ ...formData, exercises: newExercises });
  };

  const toggleAssignment = (memberId: string) => {
    const assignedTo = formData.assignedTo || [];
    if (assignedTo.includes(memberId)) {
      setFormData({ ...formData, assignedTo: assignedTo.filter(id => id !== memberId) });
    } else {
      setFormData({ ...formData, assignedTo: [...assignedTo, memberId] });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Workout Routines</h2>
          <p className="text-zinc-500">Create, assign and track member workout plans.</p>
        </div>
        {isTrainer && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all w-full sm:w-auto justify-center"
          >
            <Plus size={20} /> Create Template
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
                placeholder="Search templates..." 
                className="w-full pl-12 pr-4 py-3 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPlans.map((workout) => (
              <div key={workout.id} className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-zinc-900 text-white rounded-2xl group-hover:bg-emerald-500 transition-colors">
                    <Dumbbell size={24} />
                  </div>
                  <div className="flex gap-2">
                    {isTrainer && (
                      <>
                        <button 
                          onClick={() => handleOpenModal(workout)}
                          className="p-2 text-zinc-400 hover:text-emerald-500"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => deleteWorkoutPlan(workout.id)}
                          className="p-2 text-zinc-400 hover:text-red-500"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-1">{workout.name}</h3>
                <p className="text-sm text-zinc-500 mb-6">{workout.description}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-zinc-100">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Clock size={14} />
                    <span className="text-xs font-bold uppercase tracking-widest">45-60 Min</span>
                  </div>
                  <div className="flex -space-x-2">
                    {(workout.assignedTo || []).map((memberId, i) => {
                      const member = members.find(m => m.id === memberId);
                      const user = users.find(u => u.uid === member?.userId);
                      return (
                        <div key={i} className="w-8 h-8 rounded-full bg-primary border-2 border-white flex items-center justify-center text-[10px] font-bold text-black" title={user?.displayName}>
                          {user?.displayName?.[0]}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[40px] border border-zinc-200 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Play size={20} className="text-emerald-500" /> Active Assignments</h3>
            <div className="space-y-4">
              {members.map((member) => {
                const user = users.find(u => u.uid === member.userId);
                const assignedPlan = workoutPlans.find(p => p.assignedTo?.includes(member.id));
                return (
                  <div key={member.id} className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-zinc-400 shadow-sm">
                      <User size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-zinc-900">{user?.displayName}</p>
                      <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">
                        {assignedPlan ? assignedPlan.name : 'No Plan Assigned'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingPlan ? 'Edit Workout Template' : 'Create Workout Template'}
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
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Template Name</label>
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
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 font-medium min-h-[100px]" 
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-zinc-900">Exercises</h4>
              <button type="button" onClick={addExercise} className="text-xs font-bold text-emerald-600 hover:text-emerald-500 flex items-center gap-1">
                <Plus size={14} /> Add Exercise
              </button>
            </div>
            <div className="space-y-3">
              {formData.exercises.map((ex, i) => (
                <div key={i} className="flex gap-3 items-start p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="flex-1 space-y-3">
                    <input 
                      required
                      placeholder="Exercise Name"
                      value={ex.name}
                      onChange={(e) => updateExercise(i, 'name', e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="number"
                        placeholder="Sets"
                        value={ex.sets}
                        onChange={(e) => updateExercise(i, 'sets', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                      />
                      <input 
                        placeholder="Reps"
                        value={ex.reps}
                        onChange={(e) => updateExercise(i, 'reps', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold"
                      />
                    </div>
                  </div>
                  <button type="button" onClick={() => removeExercise(i)} className="p-2 text-zinc-400 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-zinc-900">Assign to Members</h4>
            <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto p-2">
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
            {editingPlan ? 'Update Template' : 'Create Template'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
