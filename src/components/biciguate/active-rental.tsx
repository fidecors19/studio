"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bike as BikeIcon } from "lucide-react";
import type { Bike } from "@/lib/data";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

interface ActiveRentalProps {
    onEndRental: () => void;
    bikeId: string | null;
}

export function ActiveRental({ onEndRental, bikeId }: ActiveRentalProps) {
  const [duration, setDuration] = useState(0); 
  const [cost, setCost] = useState(0);

  const firestore = useFirestore();
  const bikeRef = useMemoFirebase(() => bikeId ? doc(firestore, "bicycles", bikeId) : null, [firestore, bikeId]);
  const { data: rentedBike, isLoading } = useDoc<Bike>(bikeRef);

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (rentedBike) {
        // (duration in seconds / 3600 seconds/hr) * price_per_hour
        const currentCost = (duration / 3600) * rentedBike.pricePerHour;
        setCost(currentCost);
    }
  }, [duration, rentedBike]);


  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800/50 shadow-lg">
      <CardContent className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-green-100 dark:bg-green-800/30 p-3 rounded-full">
            <BikeIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-lg font-bold text-green-700 dark:text-green-300">Renta Activa</p>
            <p className="text-sm text-muted-foreground">{rentedBike?.name || 'Bicicleta'} en uso</p>
          </div>
        </div>

        <div className="flex justify-between items-end">
            <div>
                <p className="text-sm text-muted-foreground">Duración</p>
                <p className="text-4xl font-bold tracking-tighter">{formatTime(duration)}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-muted-foreground">Costo Actual</p>
                <p className="text-2xl font-bold text-primary">Q{cost.toFixed(2)}</p>
            </div>
        </div>
        
        <Button size="lg" className="w-full bg-red-500 hover:bg-red-600 text-white" onClick={onEndRental}>
            Finalizar Renta
        </Button>
      </CardContent>
    </Card>
  );
}
