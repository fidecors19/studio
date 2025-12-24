"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Banknote,
  Building,
  Info,
  Timer,
  Wallet,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Bike } from "@/lib/data";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";


const rentalOptions = [
  { value: 30, label: "30 minutos" },
  { value: 60, label: "1 hora" },
  { value: 120, label: "2 horas" },
  { value: 180, label: "3 horas" },
];

interface RentalSummaryProps {
    bikeId: string | null;
}

export function RentalSummary({ bikeId }: RentalSummaryProps) {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("industrial");
  const [duration, setDuration] = useState(60); // Default to 1 hour (60 minutes)

  const firestore = useFirestore();
  const bikeRef = useMemoFirebase(() => bikeId ? doc(firestore, "bicycles", bikeId) : null, [firestore, bikeId]);
  const { data: selectedBike, isLoading } = useDoc<Bike>(bikeRef);


  const pricePerHour = selectedBike?.pricePerHour || 0;
  const tarifaBase = (pricePerHour / 60) * duration;
  const impuestos = tarifaBase * 0.12;
  const total = tarifaBase + impuestos;
  const saldoBilletera = 35.5;

  const handleConfirm = () => {
    if (!bikeId) return;
    router.push(`/?rental_active=true&duration=${duration}&bikeId=${bikeId}`);
  };

  const handleCancel = () => {
    router.back();
  }

  if (isLoading || !selectedBike) {
    return <div className="container mx-auto py-8 px-4">Cargando resumen...</div>
  }

  return (
    <div className="max-w-md mx-auto bg-gray-50 dark:bg-gray-900">
      <div className="flex items-center justify-between p-4 border-b">
        <Button variant="ghost" size="icon" onClick={handleCancel}>
          <X className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-semibold">Confirmar Reserva</h1>
        <div className="w-10"></div>
      </div>

      <div className="p-4 space-y-6">

        <Card>
            <CardHeader>
                <CardTitle>Duración del Alquiler</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <Timer className="h-6 w-6 text-primary" />
                    <Select
                        value={duration.toString()}
                        onValueChange={(value) => setDuration(Number(value))}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar duración" />
                        </SelectTrigger>
                        <SelectContent>
                            {rentalOptions.map(option => (
                                <SelectItem key={option.value} value={option.value.toString()}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>


        <Card>
          <CardHeader>
            <CardTitle>Desglose de Tarifa</CardTitle>
            <CardDescription>Bicicleta: {selectedBike.name}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span>Tarifa Base ({duration} min)</span>
              <span>Q {tarifaBase.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Impuestos (IVA 12%)</span>
              <span>Q {impuestos.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total</span>
              <span className="text-primary">Q {total.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-b-lg">
            <div className="flex items-center gap-3 text-sm text-blue-800 dark:text-blue-300">
              <Info className="h-5 w-5" />
              <span>
                El cargo final se basará en la duración real del alquiler.
              </span>
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Método de Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="space-y-4"
            >
              <Label
                htmlFor="industrial"
                className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer ${
                  paymentMethod === "industrial"
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
              >
                <RadioGroupItem value="industrial" id="industrial" />
                <Building className="h-6 w-6" />
                <div>
                  <p className="font-semibold">Banco Industrial</p>
                  <p className="text-sm text-muted-foreground">
                    Cuenta **** 4532
                  </p>
                </div>
              </Label>
              <Label
                htmlFor="gyt"
                className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer ${
                  paymentMethod === "gyt"
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
              >
                <RadioGroupItem value="gyt" id="gyt" />
                <Building className="h-6 w-6" />
                <div>
                  <p className="font-semibold">Banco G&T Continental</p>
                  <p className="text-sm text-muted-foreground">
                    Cuenta **** 7891
                  </p>
                </div>
              </Label>
              <Label
                htmlFor="bikeshare"
                className={`flex flex-col p-4 border rounded-lg cursor-pointer ${
                  paymentMethod === "bikeshare"
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
              >
                <div className="flex items-center gap-4 w-full">
                  <RadioGroupItem value="bikeshare" id="bikeshare" />
                  <Banknote className="h-6 w-6" />
                  <div className="flex-1">
                    <p className="font-semibold">Billetera BikeShare</p>
                    <p className="text-sm text-muted-foreground">
                      Saldo disponible: Q {saldoBilletera.toFixed(2)}
                    </p>
                  </div>
                </div>
                {total > saldoBilletera && (
                  <div className="flex items-center justify-between mt-3 pl-10">
                    <div className="flex items-center gap-2 text-yellow-600">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="text-sm font-semibold">
                        Saldo insuficiente
                      </span>
                    </div>
                    <Button variant="link" className="h-auto p-0">
                      Recargar
                    </Button>
                  </div>
                )}
              </Label>
            </RadioGroup>
          </CardContent>
        </Card>
      </div>

      <div className="p-4 space-y-2 sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t">
        <Button
          className="w-full"
          disabled={(total > saldoBilletera && paymentMethod === 'bikeshare') || isLoading}
          onClick={handleConfirm}
        >
          {isLoading ? 'Cargando...' : 'Confirmar y Reservar'}
        </Button>
        <Button variant="outline" className="w-full" onClick={handleCancel}>
          Cancelar
        </Button>
      </div>
    </div>
  );
}
