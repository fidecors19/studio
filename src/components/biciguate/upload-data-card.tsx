"use client";

import { addDocumentNonBlocking, useFirestore } from "@/firebase";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { initialBikes } from "@/lib/initial-data";
import { collection } from "firebase/firestore";

export function UploadDataCard() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleUpload = async () => {
    if (!firestore) return;

    const bikesCollection = collection(firestore, "bicycles");
    let uploadCount = 0;

    toast({
      title: "Cargando datos...",
      description: "Por favor espera un momento.",
    });

    try {
        for (const bike of initialBikes) {
            // Firestore generates the ID, so we don't send it.
            const { id, ...bikeData } = bike;
            await addDocumentNonBlocking(bikesCollection, bikeData);
            uploadCount++;
        }

        toast({
            title: "¡Éxito!",
            description: `${uploadCount} bicicletas han sido cargadas a la base de datos.`,
        });

    } catch (error) {
        console.error("Error uploading data: ", error);
        toast({
            variant: "destructive",
            title: "Error al cargar",
            description: "No se pudieron cargar los datos de las bicicletas.",
        });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="font-headline">Cargar Datos</CardTitle>
          <CardDescription>
            Este botón es para uso único. Carga los datos iniciales de las
            bicicletas a la base de datos de Firestore. Una vez hecho, se puede
            eliminar este componente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleUpload}>Cargar Bicicletas</Button>
        </CardContent>
      </Card>
    </div>
  );
}
