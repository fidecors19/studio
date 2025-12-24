"use client";

import Image from "next/image";
import { Bike } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const locations = [
  { id: 1, name: "Parque Centenario", bikes: 5, top: "48%", left: "45%" },
  { id: 2, name: "Mercado Central", bikes: 8, top: "55%", left: "85%" },
  { id: 3_1, name: "Palacio Nacional", bikes: 3, top: "35%", left: "68%" },
  { id: 4, name: "Portal del Comercio", bikes: 12, top: "68%", left: "58%" },
  { id: 5, name: "Banco G&T", bikes: 2, top: "80%", left: "28%" },
  { id: 6, name: "Restaurante Long Wah", bikes: 4, top: "25%", left: "40%" },
];

export function MapView() {
  const mapImage = PlaceHolderImages.find((img) => img.id === "map-guatemala-city-street");

  return (
    <Card className="overflow-hidden shadow-lg">
      <CardContent className="p-0 relative aspect-video">
        {mapImage && (
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
        <TooltipProvider>
          {locations.map((loc) => (
            <Tooltip key={loc.id}>
              <TooltipTrigger asChild>
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ top: loc.top, left: loc.left }}
                >
                  <div className="relative">
                    <Bike className="h-8 w-8 text-primary drop-shadow-lg transition-transform hover:scale-125" fill="white" strokeWidth={1.5} />
                    <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                      {loc.bikes}
                    </div>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-semibold">{loc.name}</p>
                <p>{loc.bikes} bicicletas disponibles</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}