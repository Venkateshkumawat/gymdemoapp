export type UserRole = 'SUPER_ADMIN' | 'GYM_ADMIN' | 'TRAINER' | 'MEMBER';

export interface User {
  uid: string;
  email: string;
  role: UserRole;
  gymId?: string; // Tenant ID
  displayName: string;
  photoURL?: string;
  createdAt: any;
}

export interface Gym {
  id: string;
  name: string;
  ownerId: string;
  address: string;
  phone: string;
  email: string;
  logoUrl?: string;
  status: 'active' | 'inactive' | 'pending';
  subscriptionPlanId: string;
  createdAt: any;
}

export interface MembershipPlan {
  id: string;
  gymId: string;
  name: string;
  description: string;
  price: number;
  durationMonths: number;
  features: string[];
}

export interface Member {
  id: string;
  gymId: string;
  userId: string;
  trainerId?: string;
  membershipPlanId: string;
  startDate: any;
  endDate: any;
  status: 'active' | 'expired' | 'pending';
  stats: {
    height: number;
    weight: number;
    bmi: number;
    fitnessGoals: string[];
  };
}

export interface Trainer {
  id: string;
  gymId: string;
  userId: string;
  specialization: string[];
  bio: string;
  experienceYears: number;
}

export interface Attendance {
  id: string;
  gymId: string;
  memberId: string;
  timestamp: any;
  type: 'check-in' | 'check-out';
}

export interface Payment {
  id: string;
  gymId: string;
  memberId: string;
  amount: number;
  date: any;
  status: 'paid' | 'pending' | 'failed';
  invoiceUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  gymId: string;
  name: string;
  description: string;
  exercises: {
    name: string;
    sets: number;
    reps: string;
    notes?: string;
  }[];
  assignedTo?: string[]; // Member IDs
}

export interface DietPlan {
  id: string;
  gymId: string;
  name: string;
  description: string;
  meals: {
    time: string;
    meal: string;
    items: string;
    calories: number;
  }[];
  assignedTo?: string[]; // Member IDs
}
