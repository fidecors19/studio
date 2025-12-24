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
    description: "Ideal para paseos por la ciudad y recorridos ligeros.",
    pricePerHour: 15.00,
    imageId: "bike-city",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-2",
    name: "Montañesa Extrema",
    description: "Conquista cualquier sendero con esta robusta bicicleta de montaña.",
    pricePerHour: 20.00,
    imageId: "bike-mountain",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-3",
    name: "Eléctrica Veloz",
    description: "Llega más lejos con menos esfuerzo gracias a su asistencia eléctrica.",
    pricePerHour: 30.00,
    imageId: "bike-electric",
    available: false,
    availabilityText: "Próximamente",
    type: 'electric',
  },
  {
    id: "bike-4",
    name: "Aventurera Gravel",
    description: "Versátil para carretera y caminos de tierra.",
    pricePerHour: 22.00,
    imageId: "bike-gravel",
    available: true,
    type: 'standard',
  },
  {
    id: "bike-5",
    name: "Plegable Compacta",
    description: "Perfecta para llevar en transporte público o guardar en espacios reducidos.",
    pricePerHour: 18.00,
    imageId: "bike-folding",
    available: true,
    type: 'standard',
  },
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
