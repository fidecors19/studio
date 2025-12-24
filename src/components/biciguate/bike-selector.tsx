"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Bike } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";

interface BikeSelectorProps {
    onBikeSelect: (bike: Bike) => void;
    selectedBike: Bike | null;
}

export function BikeSelector({ onBikeSelect, selectedBike }: BikeSelectorProps) {
  const firestore = useFirestore();
  const bikesCollection = useMemoFirebase(
    () => collection(firestore, "bicycles"),
    [firestore]
  );
  const bikesQuery = useMemoFirebase(() => query(bikesCollection, orderBy('name')), [bikesCollection]);

  const { data: bikes, isLoading } = useCollection<Bike>(bikesQuery);

  if (isLoading) {
    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-4 font-headline">Cargando modelos...</h2>
        </div>
    )
  }

  return (
    <div className="py-8 bg-background">
        <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-4 font-headline">Modelos Disponibles</h2>
        </div>
        <Carousel opts={{ loop: false, align: "start" }} className="w-full">
        <CarouselContent className="-ml-2">
            {bikes?.map((bike, index) => {
            const image = PlaceHolderImages.find(
                (img) => img.id === bike.imageId
            );
            return (
                <CarouselItem key={bike.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                    <Card 
                        className={cn(
                            "overflow-hidden transition-all duration-300 w-full",
                            selectedBike?.id === bike.id ? 'border-primary ring-2 ring-primary' : 'border-border',
                            !bike.available && 'opacity-60'
                        )}
                        onClick={() => bike.available && onBikeSelect(bike)}
                    >
                        {image && (
                            <CardContent className="p-0 aspect-[4/3] relative">
                                <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    data-ai-hint={image.imageHint}
                                    fill
                                    className="object-cover"
                                />
                            </CardContent>
                        )}
                    <CardHeader className="p-4">
                        <div className="flex justify-between items-start">
                            <CardTitle className="font-headline text-xl">{bike.name}</CardTitle>
                            <Badge variant={bike.available ? "default" : "destructive"} className={cn(bike.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' )}>
                                {bike.availabilityText ? bike.availabilityText : (bike.available ? "Disponible" : "No disponible")}
                            </Badge>
                        </div>
                        <CardDescription>{bike.description}</CardDescription>
                    </CardHeader>
                    </Card>
                </div>
                </CarouselItem>
            );
            })}
        </CarouselContent>
        </Carousel>
    </div>
  );
}
