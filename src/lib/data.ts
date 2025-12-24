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

export const bikes: Bike[] = [
  {
    id: "bike-1",
    name: "Urbana Clásica",
    description: "Perfecta para trayectos cortos en la ciudad.",
    pricePerHour: 15,
    imageId: "bike-city",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-2",
    name: "Montañesa Extrema",
    description: "Diseñada para los senderos más exigentes.",
    pricePerHour: 15,
    imageId: "bike-mountain",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-3",
    name: "Eléctrica Veloz",
    description: "Llega más lejos con menos esfuerzo.",
    pricePerHour: 30,
    imageId: "bike-electric",
    available: false,
    type: 'electric',
    availabilityText: 'Próximamente'
  },
  {
    id: "bike-6",
    name: "Aventura Gravel",
    description: "Explora caminos de asfalto y tierra con esta versátil bicicleta.",
    pricePerHour: 20,
    imageId: "bike-gravel",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-7",
    name: "Plegable Compacta",
    description: "La solución perfecta para combinar con transporte público.",
    pricePerHour: 16,
    imageId: "bike-folding",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-8",
    name: "Tándem Dúo",
    description: "Diversión por partida doble. ¡Ideal para paseos en pareja!",
    pricePerHour: 25,
    imageId: "bike-tandem",
    available: false,
    type: 'standard',
  }
];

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
