import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Plus, CheckCircle2, Edit2, Trash2, Tag, ListPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';
import { MembershipPlan } from '../types';

export const Plans: React.FC = () => {
  const { plans, addPlan, updatePlan, deletePlan } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);
  
  const [formData, setFormData] = useState({
    gymId: 'gym_1',
    name: '',
    description: '',
    price: 0,
    durationMonths: 1,
    features: [] as string[]
  });

  const handleOpenModal = (plan?: MembershipPlan) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        gymId: plan.gymId,
        name: plan.name,
        description: plan.description,
        price: plan.price,
        durationMonths: plan.durationMonths,
        features: [...plan.features]
      });
    } else {
      setEditingPlan(null);
      setFormData({
        gymId: 'gym_1',
        name: '',
        description: '',
        price: 0,
        durationMonths: 1,
        features: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPlan) {
      updatePlan(editingPlan.id, formData);
    } else {
      addPlan(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-end mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Membership <span className="text-primary">Plans</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Create and manage subscription packages for your members.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-primary text-black px-6 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-400 transition-all group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Create Plan
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {plans.map((plan, index) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-[40px] border border-zinc-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group"
            >
              <div className="p-10 bg-zinc-50/50 border-b border-zinc-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16" />
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary rotate-3 group-hover:rotate-0 transition-transform">
                    <Tag size={28} />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleOpenModal(plan)}
                      className="p-2.5 text-zinc-400 hover:text-primary bg-white rounded-xl border border-zinc-100 shadow-sm transition-all"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deletePlan(plan.id)}
                      className="p-2.5 text-zinc-400 hover:text-red-500 bg-white rounded-xl border border-zinc-100 shadow-sm transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 relative z-10 italic">{plan.name}</h3>
                <p className="text-zinc-400 text-sm font-medium mt-2 relative z-10">{plan.description}</p>
              </div>

              <div className="p-10 flex-1">
                <div className="mb-10">
                  <span className="text-5xl font-bold text-zinc-900 italic">₹{plan.price}</span>
                  <span className="text-zinc-400 font-bold uppercase tracking-widest text-xs ml-2">/ {plan.durationMonths} Months</span>
                </div>

                <ul className="space-y-5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-zinc-600">
                      <div className="w-6 h-6 bg-emerald-50 rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-emerald-500" size={14} />
                      </div>
                      <span className="text-sm font-bold">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 pt-0">
                <button className="w-full py-4 bg-black text-white rounded-2xl font-bold hover:bg-primary hover:text-black transition-all shadow-lg hover:shadow-primary/20">
                  Assign to Members
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingPlan ? 'Edit Plan' : 'Create New Plan'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Plan Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
              placeholder="e.g. Gold Annual"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Description</label>
            <input
              type="text"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
              placeholder="e.g. Full access for 1 year"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Price (₹)</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Duration (Months)</label>
              <input
                type="number"
                required
                value={formData.durationMonths}
                onChange={(e) => setFormData({ ...formData, durationMonths: Number(e.target.value) })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Features (comma separated)</label>
            <div className="relative">
              <ListPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input
                type="text"
                value={formData.features.join(', ')}
                onChange={(e) => setFormData({ ...formData, features: e.target.value.split(',').map(f => f.trim()).filter(f => f !== '') })}
                className="w-full pl-12 pr-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
                placeholder="e.g. Gym Access, Yoga, Locker"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-primary hover:text-black transition-all shadow-xl hover:shadow-primary/20 mt-4"
          >
            {editingPlan ? 'Update Plan' : 'Create Membership Plan'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
