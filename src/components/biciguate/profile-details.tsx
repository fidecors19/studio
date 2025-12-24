'use client';

import {
  CreditCard,
  Mail,
  PlusCircle,
  User,
  Wallet,
  Upload,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useUser, useFirestore } from '@/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { Bike } from '@/lib/data';

// Dummy data, replace with Firestore data
const paymentMethods = [
  { id: 'pm-1', type: 'Visa', last4: '4242', default: true },
  { id: 'pm-2', type: 'Mastercard', last4: '5555', default: false },
  { id: 'pm-3', type: 'Saldo App', last4: 'Q50.00', default: false },
];

const bikesToSeed: Omit<Bike, 'id'>[] = [
  {
    name: 'Urbana Clásica',
    description: 'Ideal para paseos por la ciudad con estilo y comodidad.',
    pricePerHour: 15.0,
    imageId: 'bike-city',
    available: true,
    type: 'standard',
  },
  {
    name: 'Montañesa Extrema',
    description: 'Conquista cualquier terreno con esta bicicleta de montaña.',
    pricePerHour: 20.0,
    imageId: 'bike-mountain',
    available: true,
    type: 'standard',
  },
  {
    name: 'Eléctrica Veloz',
    description: 'Llega más lejos sin esfuerzo. Asistencia eléctrica.',
    pricePerHour: 30.0,
    imageId: 'bike-electric',
    available: false,
    type: 'electric',
    availabilityText: 'Próximamente',
  },
  {
    name: 'Gravel Adventura',
    description: 'Versátil para asfalto y caminos de tierra.',
    pricePerHour: 22.0,
    imageId: 'bike-gravel',
    available: true,
    type: 'standard',
  },
  {
    name: 'Plegable Compacta',
    description: 'Perfecta para combinar con transporte público.',
    pricePerHour: 18.0,
    imageId: 'bike-folding',
    available: true,
    type: 'standard',
  },
  {
    name: 'Tándem Dúo',
    description: 'La aventura es mejor de a dos. ¡Ideal para parejas!',
    pricePerHour: 35.0,
    imageId: 'bike-tandem',
    available: false,
    availabilityText: 'No disponible',
    type: 'standard',
  },
];

export function ProfileDetails() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSeedDatabase = async () => {
    if (!firestore) return;

    const bikesCollection = collection(firestore, 'bicycles');
    let bikesSeeded = 0;

    try {
      for (const bike of bikesToSeed) {
        // Use bike name to create a URL-friendly ID
        const bikeId = bike.name.toLowerCase().replace(/\s+/g, '-');
        const bikeRef = doc(bikesCollection, bikeId);
        await setDoc(bikeRef, bike);
        bikesSeeded++;
      }
      toast({
        title: '¡Base de Datos Cargada!',
        description: `Se agregaron ${bikesSeeded} bicicletas a Firestore.`,
      });
    } catch (error: any) {
      console.error('Error seeding database:', error);
      toast({
        variant: 'destructive',
        title: 'Error al cargar datos',
        description:
          error.message || 'Ocurrió un error al guardar las bicicletas.',
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card className="shadow-lg">
          <CardHeader className="items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarFallback>
                <User className="h-12 w-12 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline text-2xl">
              {user?.displayName || 'Usuario Anónimo'}
            </CardTitle>
            <CardDescription>
              {user ? `Miembro desde ${new Date().toLocaleDateString()}` : 'Inicia sesión para ver tu perfil'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Separator />
            <div className="space-y-4 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4" />
                <span>{user?.displayName || 'Usuario Anónimo'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>{user?.email || 'No disponible'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-lg mt-4">
          <CardHeader>
            <CardTitle>Cargar Datos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Haz clic aquí para cargar los datos iniciales de las bicicletas en
              la base de datos.
            </p>
            <Button className="w-full" onClick={handleSeedDatabase}>
              <Upload className="mr-2 h-4 w-4" />
              Cargar Bicicletas
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">
              Métodos de Pago y Saldo
            </CardTitle>
            <CardDescription>
              Administra tus tarjetas y saldo de la aplicación.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-semibold">
                  Tarjetas Vinculadas
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  {paymentMethods
                    .filter((pm) => pm.type !== 'Saldo App')
                    .map((method) => (
                      <div
                        key={method.id}
                        className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <CreditCard className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">
                              {method.type} terminada en {method.last4}
                            </p>
                            {method.default && (
                              <p className="text-xs text-primary">
                                Predeterminada
                              </p>
                            )}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Editar
                        </Button>
                      </div>
                    ))}
                  <Button variant="outline" className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Agregar Nueva Tarjeta
                  </Button>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="font-semibold">
                  Saldo BiciGuate
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10">
                    <div className="flex items-center gap-4">
                      <Wallet className="h-8 w-8 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Saldo actual
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          {
                            paymentMethods.find(
                              (pm) => pm.type === 'Saldo App'
                            )?.last4
                          }
                        </p>
                      </div>
                    </div>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                      Recargar
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
