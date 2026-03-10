import React, { createContext, useContext, useState, useEffect } from 'react';
import { Gym, Member, Trainer, MembershipPlan, User, Payment, Attendance, WorkoutPlan, DietPlan } from '../types';
import { MOCK_GYMS, MOCK_MEMBERS, MOCK_TRAINERS, MOCK_PLANS, MOCK_USERS, MOCK_PAYMENTS, MOCK_ATTENDANCE, MOCK_WORKOUTS, MOCK_DIET_PLANS } from '../lib/mockData';

interface DataContextType {
  gyms: Gym[];
  members: Member[];
  trainers: Trainer[];
  plans: MembershipPlan[];
  users: User[];
  payments: Payment[];
  attendance: Attendance[];
  workoutPlans: WorkoutPlan[];
  dietPlans: DietPlan[];
  
  // CRUD Operations
  addGym: (gym: Omit<Gym, 'id' | 'createdAt'>) => void;
  updateGym: (id: string, gym: Partial<Gym>) => void;
  deleteGym: (id: string) => void;
  
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  
  addTrainer: (trainer: Omit<Trainer, 'id'>) => void;
  updateTrainer: (id: string, trainer: Partial<Trainer>) => void;
  deleteTrainer: (id: string) => void;

  addPlan: (plan: Omit<MembershipPlan, 'id'>) => void;
  updatePlan: (id: string, plan: Partial<MembershipPlan>) => void;
  deletePlan: (id: string) => void;

  addWorkoutPlan: (plan: Omit<WorkoutPlan, 'id'>) => void;
  updateWorkoutPlan: (id: string, plan: Partial<WorkoutPlan>) => void;
  deleteWorkoutPlan: (id: string) => void;

  addDietPlan: (plan: Omit<DietPlan, 'id'>) => void;
  updateDietPlan: (id: string, plan: Partial<DietPlan>) => void;
  deleteDietPlan: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gyms, setGyms] = useState<Gym[]>(MOCK_GYMS);
  const [members, setMembers] = useState<Member[]>(MOCK_MEMBERS);
  const [trainers, setTrainers] = useState<Trainer[]>(MOCK_TRAINERS);
  const [plans, setPlans] = useState<MembershipPlan[]>(MOCK_PLANS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [attendance, setAttendance] = useState<Attendance[]>(MOCK_ATTENDANCE);
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>(MOCK_WORKOUTS);
  const [dietPlans, setDietPlans] = useState<DietPlan[]>(MOCK_DIET_PLANS);

  // Gym CRUD
  const addGym = (gym: Omit<Gym, 'id' | 'createdAt'>) => {
    const newGym: Gym = {
      ...gym,
      id: `gym_${Date.now()}`,
      createdAt: new Date(),
    };
    setGyms([...gyms, newGym]);
  };

  const updateGym = (id: string, updatedFields: Partial<Gym>) => {
    setGyms(gyms.map(g => g.id === id ? { ...g, ...updatedFields } : g));
  };

  const deleteGym = (id: string) => {
    setGyms(gyms.filter(g => g.id !== id));
  };

  // Member CRUD
  const addMember = (member: Omit<Member, 'id'>) => {
    const newMember: Member = {
      ...member,
      id: `member_${Date.now()}`,
    };
    setMembers([...members, newMember]);
  };

  const updateMember = (id: string, updatedFields: Partial<Member>) => {
    setMembers(members.map(m => m.id === id ? { ...m, ...updatedFields } : m));
  };

  const deleteMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  // Trainer CRUD
  const addTrainer = (trainer: Omit<Trainer, 'id'>) => {
    const newTrainer: Trainer = {
      ...trainer,
      id: `trainer_${Date.now()}`,
    };
    setTrainers([...trainers, newTrainer]);
  };

  const updateTrainer = (id: string, updatedFields: Partial<Trainer>) => {
    setTrainers(trainers.map(t => t.id === id ? { ...t, ...updatedFields } : t));
  };

  const deleteTrainer = (id: string) => {
    setTrainers(trainers.filter(t => t.id !== id));
  };

  // Plan CRUD
  const addPlan = (plan: Omit<MembershipPlan, 'id'>) => {
    const newPlan: MembershipPlan = {
      ...plan,
      id: `plan_${Date.now()}`,
    };
    setPlans([...plans, newPlan]);
  };

  const updatePlan = (id: string, updatedFields: Partial<MembershipPlan>) => {
    setPlans(plans.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deletePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  // Workout Plan CRUD
  const addWorkoutPlan = (plan: Omit<WorkoutPlan, 'id'>) => {
    const newPlan: WorkoutPlan = {
      ...plan,
      id: `work_${Date.now()}`,
    };
    setWorkoutPlans([...workoutPlans, newPlan]);
  };

  const updateWorkoutPlan = (id: string, updatedFields: Partial<WorkoutPlan>) => {
    setWorkoutPlans(workoutPlans.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteWorkoutPlan = (id: string) => {
    setWorkoutPlans(workoutPlans.filter(p => p.id !== id));
  };

  // Diet Plan CRUD
  const addDietPlan = (plan: Omit<DietPlan, 'id'>) => {
    const newPlan: DietPlan = {
      ...plan,
      id: `diet_${Date.now()}`,
    };
    setDietPlans([...dietPlans, newPlan]);
  };

  const updateDietPlan = (id: string, updatedFields: Partial<DietPlan>) => {
    setDietPlans(dietPlans.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteDietPlan = (id: string) => {
    setDietPlans(dietPlans.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider value={{
      gyms, members, trainers, plans, users, payments, attendance, workoutPlans, dietPlans,
      addGym, updateGym, deleteGym,
      addMember, updateMember, deleteMember,
      addTrainer, updateTrainer, deleteTrainer,
      addPlan, updatePlan, deletePlan,
      addWorkoutPlan, updateWorkoutPlan, deleteWorkoutPlan,
      addDietPlan, updateDietPlan, deleteDietPlan
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
