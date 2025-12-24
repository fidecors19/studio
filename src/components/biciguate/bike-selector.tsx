"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { bikes, type Bike } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

interface BikeSelectorProps {
    onBikeSelect: (bike: Bike) => void;
    selectedBike: Bike | null;
}

export function BikeSelector({ onBikeSelect, selectedBike }: BikeSelectorProps) {
  return (
    <Card className="shadow-lg">
        <CardHeader>
            <CardTitle className="font-headline">Selecciona una bicicleta</CardTitle>
            <CardDescription>Desliza para ver los modelos disponibles</CardDescription>
        </CardHeader>
        <CardContent>
            <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
                {bikes.map((bike) => {
                const image = PlaceHolderImages.find(
                    (img) => img.id === bike.imageId
                );
                return (
                    <CarouselItem key={bike.id}>
                    <div className="p-1">
                        <Card className={cn(
                            "transition-all duration-300",
                             selectedBike?.id === bike.id ? 'border-primary ring-2 ring-primary' : 'border-border'
                        )}>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">{bike.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                            {image && (
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                data-ai-hint={image.imageHint}
                                width={600}
                                height={400}
                                className="rounded-lg object-cover aspect-video"
                            />
                            )}
                            <p className="text-sm text-muted-foreground text-center">{bike.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center">
                            <p className="font-bold text-lg text-primary">Q{bike.pricePerKm.toFixed(2)}/km</p>
                            <Button
                                variant={selectedBike?.id === bike.id ? "default" : "outline"}
                                onClick={() => onBikeSelect(bike)}
                                className="bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                                {selectedBike?.id === bike.id ? "Seleccionada" : "Seleccionar"}
                            </Button>
                        </CardFooter>
                        </Card>
                    </div>
                    </CarouselItem>
                );
                })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </CardContent>
    </Card>
  );
}
