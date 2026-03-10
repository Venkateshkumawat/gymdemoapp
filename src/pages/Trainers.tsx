import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { UserSquare2, Plus, Star, MoreVertical, Award, Users, Trash2, Edit2, Briefcase, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';
import { Trainer } from '../types';

export const Trainers: React.FC = () => {
  const { trainers, users, addTrainer, updateTrainer, deleteTrainer } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState<Trainer | null>(null);
  
  const [formData, setFormData] = useState({
    gymId: 'gym_1',
    userId: '',
    specialization: [] as string[],
    bio: '',
    experienceYears: 1
  });

  const handleOpenModal = (trainer?: Trainer) => {
    if (trainer) {
      setEditingTrainer(trainer);
      setFormData({
        gymId: trainer.gymId,
        userId: trainer.userId,
        specialization: [...trainer.specialization],
        bio: trainer.bio,
        experienceYears: trainer.experienceYears
      });
    } else {
      setEditingTrainer(null);
      setFormData({
        gymId: 'gym_1',
        userId: users.find(u => u.role === 'TRAINER')?.uid || '',
        specialization: [],
        bio: '',
        experienceYears: 1
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTrainer) {
      updateTrainer(editingTrainer.id, formData);
    } else {
      addTrainer(formData);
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
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Expert <span className="text-primary">Trainers</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Manage your expert trainers and their assignments.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-primary text-black px-6 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-400 transition-all group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Add Trainer
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {trainers.map((trainer, index) => {
            const user = users.find(u => u.uid === trainer.userId);
            return (
              <motion.div 
                key={trainer.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-2xl rounded-full -mr-12 -mt-12" />
                
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary rotate-3 group-hover:rotate-0 transition-transform">
                    <UserSquare2 size={40} />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleOpenModal(trainer)}
                      className="p-3 text-zinc-400 hover:text-primary hover:bg-primary/10 rounded-2xl transition-all"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteTrainer(trainer.id)}
                      className="p-3 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-zinc-900 mb-1 italic">{user?.displayName}</h3>
                <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest mb-6">{trainer.specialization.join(' • ')}</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-zinc-50 p-4 rounded-3xl border border-zinc-100">
                    <div className="flex items-center gap-2 text-zinc-400 mb-2">
                      <Award size={14} className="text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Experience</span>
                    </div>
                    <p className="text-lg font-bold text-zinc-900">{trainer.experienceYears} Years</p>
                  </div>
                  <div className="bg-zinc-50 p-4 rounded-3xl border border-zinc-100">
                    <div className="flex items-center gap-2 text-zinc-400 mb-2">
                      <Users size={14} className="text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Members</span>
                    </div>
                    <p className="text-lg font-bold text-zinc-900">12 Active</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-primary mb-8">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill={i <= 4 ? "currentColor" : "none"} />)}
                  <span className="text-xs font-bold text-zinc-400 ml-2 tracking-widest">4.8/5.0</span>
                </div>

                <button className="w-full py-4 bg-black text-white rounded-2xl font-bold text-sm hover:bg-primary hover:text-black transition-all shadow-lg hover:shadow-primary/20">
                  View Profile
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingTrainer ? 'Edit Trainer' : 'Add New Trainer'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Select User</label>
            <select
              required
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none"
            >
              {users.filter(u => u.role === 'TRAINER').map(u => (
                <option key={u.uid} value={u.uid}>{u.displayName} ({u.email})</option>
              ))}
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Specializations (comma separated)</label>
            <input
              type="text"
              required
              value={formData.specialization.join(', ')}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value.split(',').map(s => s.trim()) })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
              placeholder="e.g. Weight Loss, Bodybuilding"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Experience Years</label>
            <input
              type="number"
              required
              value={formData.experienceYears}
              onChange={(e) => setFormData({ ...formData, experienceYears: Number(e.target.value) })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Bio</label>
            <textarea
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium min-h-[100px]"
              placeholder="Tell us about the trainer..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-primary hover:text-black transition-all shadow-xl hover:shadow-primary/20 mt-4"
          >
            {editingTrainer ? 'Update Trainer' : 'Add Trainer'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
