# Firestore Multi-Tenant Database Design

## Collection Structure

Every document (except in the `gyms` and `users` collections) must contain a `gymId` field to ensure data isolation.

### 1. `gyms` (Root Collection)
Stores information about each gym workspace.
```json
{
  "id": "gym_abc123",
  "name": "Jaipur Fitness Iconic - Main Branch",
  "ownerId": "user_admin_1",
  "address": "123 Fitness St, Jaipur",
  "phone": "+91 9876543210",
  "status": "active",
  "subscriptionPlanId": "plan_premium",
  "createdAt": "timestamp"
}
```

### 2. `users` (Root Collection)
Stores user profiles and roles.
```json
{
  "uid": "user_123",
  "email": "member@example.com",
  "role": "MEMBER",
  "gymId": "gym_abc123",
  "displayName": "John Doe",
  "photoURL": "https://...",
  "createdAt": "timestamp"
}
```

### 3. `membershipPlans` (Root Collection)
```json
{
  "gymId": "gym_abc123",
  "name": "Gold Annual",
  "price": 12000,
  "durationMonths": 12,
  "features": ["Gym Access", "Yoga Classes", "Locker"]
}
```

### 4. `members` (Root Collection)
```json
{
  "gymId": "gym_abc123",
  "userId": "user_123",
  "trainerId": "user_trainer_1",
  "membershipPlanId": "plan_gold",
  "startDate": "timestamp",
  "endDate": "timestamp",
  "status": "active",
  "stats": {
    "height": 175,
    "weight": 75,
    "bmi": 24.5,
    "fitnessGoals": ["Weight Loss", "Muscle Gain"]
  }
}
```

---

## Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }
    
    function getUserData() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data;
    }
    
    function isSuperAdmin() {
      return getUserData().role == 'SUPER_ADMIN';
    }
    
    function isGymAdmin(gymId) {
      return getUserData().role == 'GYM_ADMIN' && getUserData().gymId == gymId;
    }

    // Gyms collection
    match /gyms/{gymId} {
      allow read: if isSignedIn();
      allow write: if isSuperAdmin();
    }

    // Users collection
    match /users/{userId} {
      allow read: if isSignedIn() && (request.auth.uid == userId || isSuperAdmin() || getUserData().gymId == resource.data.gymId);
      allow write: if isSuperAdmin() || (isSignedIn() && request.auth.uid == userId);
    }

    // Multi-tenant collections (members, plans, attendance, etc.)
    match /{collectionName}/{docId} {
      allow read, write: if isSuperAdmin();
      allow read, write: if isGymAdmin(resource.data.gymId || request.resource.data.gymId);
      
      // Member specific access
      match /members/{memberId} {
        allow read: if isSignedIn() && getUserData().role == 'MEMBER' && getUserData().uid == resource.data.userId;
      }
    }
  }
}
```

---

## Example Queries

### 1. Fetching members by gym (Gym Admin)
```typescript
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebase";

const q = query(collection(db, "members"), where("gymId", "==", currentGymId));
const querySnapshot = await getDocs(q);
```

### 2. Fetching trainer assigned members
```typescript
const q = query(
  collection(db, "members"), 
  where("gymId", "==", currentGymId),
  where("trainerId", "==", trainerUserId)
);
```

### 3. Retrieving expiring memberships
```typescript
const today = new Date();
const nextWeek = new Date();
nextWeek.setDate(today.getDate() + 7);

const q = query(
  collection(db, "members"),
  where("gymId", "==", currentGymId),
  where("endDate", ">=", today),
  where("endDate", "<=", nextWeek)
);
```
