export interface Bike {
  id: string;
  name: string;
  description: string;
  pricePerKm: number;
  imageId: string;
  available: boolean;
}

export interface Rental {
  id: string;
  bikeName: string;
  date: string;
  distance: number;
  cost: number;
}

export const bikes: Bike[] = [
  {
    id: "bike-1",
    name: "Urbana Clásica",
    description: "Perfecta para trayectos cortos en la ciudad.",
    pricePerKm: 0.15,
    imageId: "bike-city",
    available: true,
  },
  {
    id: "bike-2",
    name: "Montañesa Extrema",
    description: "Diseñada para los senderos más exigentes.",
    pricePerKm: 0.25,
    imageId: "bike-mountain",
    available: true,
  },
  {
    id: "bike-3",
    name: "Eléctrica Veloz",
    description: "Llega más lejos con menos esfuerzo.",
    pricePerKm: 0.4,
    imageId: "bike-electric",
    available: false,
  },
  {
    id: "bike-4",
    name: "Playera Relajada",
    description: "Disfruta de un paseo tranquilo por el parque.",
    pricePerKm: 0.12,
    imageId: "bike-cruiser",
    available: true,
  },
];

export const rentalHistory: Rental[] = [
  {
    id: "rental-1",
    bikeName: "Urbana Clásica",
    date: "2024-07-15",
    distance: 5.2,
    cost: 0.78,
  },
  {
    id: "rental-2",
    bikeName: "Eléctrica Veloz",
    date: "2024-07-10",
    distance: 12.5,
    cost: 5.0,
  },
  {
    id: "rental-3",
    bikeName: "Montañesa Extrema",
    date: "2024-06-28",
    distance: 8.0,
    cost: 2.0,
  },
  {
    id: "rental-4",
    bikeName: "Urbana Clásica",
    date: "2024-06-12",
    distance: 3.1,
    cost: 0.47,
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
