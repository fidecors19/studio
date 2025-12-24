export interface Bike {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  imageId: string;
  available: boolean;
  type: 'standard' | 'electric';
  availabilityText?: string;
}

export interface Rental {
  id: string;
  bikeName: string;
  date: string;
  duration: number; // Duration in minutes
  cost: number;
}

// This data is now managed in Firestore. 
// You can remove this array or keep it for reference.
export const bikes: Bike[] = [];

export const rentalHistory: Rental[] = [
  {
    id: "rental-1",
    bikeName: "Urbana Clásica",
    date: "2024-07-15",
    duration: 30, // 30 minutes
    cost: 7.50,
  },
  {
    id: "rental-2",
    bikeName: "Eléctrica Veloz",
    date: "2024-07-10",
    duration: 60, // 1 hour
    cost: 30.0,
  },
  {
    id: "rental-3",
    bikeName: "Montañesa Extrema",
    date: "2024-06-28",
    duration: 90, // 1.5 hours
    cost: 22.5,
  },
  {
    id: "rental-4",
    bikeName: "Urbana Clásica",
    date: "2024-06-12",
    duration: 45,
    cost: 11.25,
  },
];

export const user = {
    name: 'Ana García',
    email: 'ana.garcia@example.com',
    memberSince: '2023-01-15',
    avatarId: 'user-avatar-1'
}

export const paymentMethods = [
    { id: 'pm-1', type: 'Visa', last4: '4242', default: true },
    { id: 'pm-2', type: 'Mastercard', last4: '5555', default: false },
    { id: 'pm-3', type: 'Saldo App', last4: 'Q50.00', default: false }
]
