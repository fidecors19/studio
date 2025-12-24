"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const locations = [
  { id: 1, name: "Parque Central", top: "45%", left: "50%" },
  { id: 2, name: "Obelisco", top: "70%", left: "60%" },
  { id: 3, name: "Cayalá", top: "30%", left: "80%" },
  { id: 4, name: "Kaminaljuyú", top: "55%", left: "20%" },
];

export function MapView() {
  const mapImage = PlaceHolderImages.find((img) => img.id === "map-guatemala-city-satellite");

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
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <TooltipProvider>
          {locations.map((loc) => (
            <Tooltip key={loc.id}>
              <TooltipTrigger asChild>
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ top: loc.top, left: loc.left }}
                >
                  <MapPin className="h-8 w-8 text-accent drop-shadow-lg transition-transform hover:scale-125" fill="white" />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{loc.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
