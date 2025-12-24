"use client";

import { useState, useMemo } from "react";
import { Bike, DollarSign, Map } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Bike as BikeType } from "@/lib/data";

interface RentalSummaryProps {
  selectedBike: BikeType | null;
}

export function RentalSummary({ selectedBike }: RentalSummaryProps) {
  const [distance, setDistance] = useState<number>(5);
  const { toast } = useToast();

  const totalCost = useMemo(() => {
    if (!selectedBike) return 0;
    return distance * selectedBike.pricePerKm;
  }, [selectedBike, distance]);

  const handleRent = () => {
    if (!selectedBike) {
      toast({
        title: "Error",
        description: "Por favor, selecciona una bicicleta primero.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "¡Alquiler Exitoso!",
      description: `Has alquilado la ${selectedBike.name} por ${distance} km. Costo total: Q${totalCost.toFixed(2)}.`,
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Resumen de Alquiler</CardTitle>
        <CardDescription>Calcula el costo de tu viaje.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {selectedBike ? (
          <div className="flex items-center gap-4 p-4 rounded-lg bg-muted">
            <Bike className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold">{selectedBike.name}</p>
              <p className="text-sm text-muted-foreground">Q{selectedBike.pricePerKm.toFixed(2)} por kilómetro</p>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-4">
            Selecciona una bicicleta para empezar
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="distance">Distancia estimada (km)</Label>
          <div className="flex items-center gap-2">
            <Map className="h-5 w-5 text-muted-foreground" />
            <Input
              id="distance"
              type="number"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              min="1"
              disabled={!selectedBike}
            />
          </div>
        </div>
        <div className="space-y-2">
            <p className="text-sm font-medium">Costo Total Estimado</p>
             <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <p className="text-2xl font-bold text-primary">
                    Q{totalCost.toFixed(2)}
                </p>
             </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={!selectedBike}
          onClick={handleRent}
        >
          Alquilar Ahora
        </Button>
      </CardFooter>
    </Card>
  );
}
