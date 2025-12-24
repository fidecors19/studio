export interface Bike {
  id: string;
  name: string;
  description: string;
  pricePerKm: number;
  imageId: string;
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
    description: "Perfecta para recorrer la ciudad con estilo y comodidad. Ligera y fácil de manejar.",
    pricePerKm: 0.15,
    imageId: "bike-city",
  },
  {
    id: "bike-2",
    name: "Montañesa Extrema",
    description: "Diseñada para los senderos más exigentes. Suspensión robusta y agarre superior.",
    pricePerKm: 0.25,
    imageId: "bike-mountain",
  },
  {
    id: "bike-3",
    name: "Eléctrica Veloz",
    description: "Llega más lejos con menos esfuerzo. Ideal para distancias largas o subir cuestas.",
    pricePerKm: 0.4,
    imageId: "bike-electric",
  },
  {
    id: "bike-4",
    name: "Playera Relajada",
    description: "Disfruta de un paseo tranquilo por el parque o la ciclovía. Máxima comodidad.",
    pricePerKm: 0.12,
    imageId: "bike-cruiser",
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
