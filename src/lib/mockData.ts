import { User, Gym, MembershipPlan, Member, Trainer, Attendance, Payment, WorkoutPlan, DietPlan } from '../types';

export const MOCK_USERS: User[] = [
  {
    uid: 'demo_super_admin',
    email: 'superadmin@demo.com',
    role: 'SUPER_ADMIN',
    displayName: 'Super Admin',
    createdAt: new Date(),
  },
  {
    uid: 'demo_gym_admin',
    email: 'admin@jaipurfitness.com',
    role: 'GYM_ADMIN',
    gymId: 'gym_1',
    displayName: 'Jaipur Admin',
    createdAt: new Date(),
  },
  {
    uid: 'demo_trainer',
    email: 'trainer@demo.com',
    role: 'TRAINER',
    gymId: 'gym_1',
    displayName: 'Trainer Mike',
    createdAt: new Date(),
  },
  {
    uid: 'demo_member',
    email: 'member@demo.com',
    role: 'MEMBER',
    gymId: 'gym_1',
    displayName: 'John Doe',
    createdAt: new Date(),
  }
];

export const MOCK_GYMS: Gym[] = [
  {
    id: 'gym_1',
    name: 'Jaipur Fitness Iconic',
    ownerId: 'demo_gym_admin',
    address: 'Vaishali Nagar, Jaipur',
    phone: '+91 9876543210',
    email: 'admin@jaipurfitness.com',
    status: 'active',
    subscriptionPlanId: 'premium',
    createdAt: new Date(),
  },
  {
    id: 'gym_2',
    name: 'Elite Muscle Gym',
    ownerId: 'owner_2',
    address: 'Malviya Nagar, Jaipur',
    phone: '+91 9999988888',
    email: 'contact@elitemuscle.com',
    status: 'pending',
    subscriptionPlanId: 'basic',
    createdAt: new Date(),
  }
];

export const MOCK_PLANS: MembershipPlan[] = [
  {
    id: 'plan_1',
    gymId: 'gym_1',
    name: 'Gold Annual',
    description: 'Full access for 1 year',
    price: 12000,
    durationMonths: 12,
    features: ['Gym Access', 'Yoga', 'Locker'],
  },
  {
    id: 'plan_2',
    gymId: 'gym_1',
    name: 'Silver Monthly',
    description: 'Monthly access',
    price: 1500,
    durationMonths: 1,
    features: ['Gym Access'],
  }
];

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'member_1',
    gymId: 'gym_1',
    userId: 'demo_member',
    trainerId: 'demo_trainer',
    membershipPlanId: 'plan_1',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    status: 'active',
    stats: {
      height: 175,
      weight: 75,
      bmi: 24.5,
      fitnessGoals: ['Weight Loss', 'Muscle Gain'],
    }
  },
  {
    id: 'member_2',
    gymId: 'gym_1',
    userId: 'user_m2',
    trainerId: 'demo_trainer',
    membershipPlanId: 'plan_2',
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'active',
    stats: {
      height: 180,
      weight: 85,
      bmi: 26.2,
      fitnessGoals: ['Strength'],
    }
  }
];

export const MOCK_TRAINERS: Trainer[] = [
  {
    id: 'trainer_1',
    gymId: 'gym_1',
    userId: 'demo_trainer',
    specialization: ['Weight Loss', 'Bodybuilding'],
    bio: 'Certified trainer with 5 years experience.',
    experienceYears: 5,
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay_1',
    gymId: 'gym_1',
    memberId: 'member_1',
    amount: 12000,
    date: new Date(),
    status: 'paid',
  }
];

export const MOCK_ATTENDANCE: Attendance[] = [
  {
    id: 'att_1',
    gymId: 'gym_1',
    memberId: 'member_1',
    timestamp: new Date(),
    type: 'check-in',
  }
];

export const MOCK_WORKOUTS: WorkoutPlan[] = [
  {
    id: 'work_1',
    gymId: 'gym_1',
    name: 'Push Day',
    description: 'Chest, Shoulders, Triceps',
    exercises: [
      { name: 'Bench Press', sets: 4, reps: '10' },
      { name: 'Overhead Press', sets: 3, reps: '12' },
    ],
    assignedTo: ['member_1'],
  }
];

export const MOCK_DIET_PLANS: DietPlan[] = [
  {
    id: 'diet_1',
    gymId: 'gym_1',
    name: 'Standard Weight Loss Plan',
    description: 'High protein, low carb',
    meals: [
      { time: '08:00 AM', meal: 'Breakfast', items: 'Oats with milk, 2 eggs, 1 banana', calories: 450 },
      { time: '01:00 PM', meal: 'Lunch', items: 'Grilled chicken, brown rice, broccoli', calories: 600 },
    ],
    assignedTo: ['member_1'],
  }
];
