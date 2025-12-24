"use client";

import { useState } from "react";
import type { Bike } from "@/lib/data";
import { BikeSelector } from "@/components/biciguate/bike-selector";
import { MapView } from "@/components/biciguate/map-view";
import { RentalSummary } from "@/components/biciguate/rental-summary";

export default function Home() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 font-headline">
        Encuentra tu bicicleta ideal
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <MapView />
        </div>
        <div className="lg:col-span-2 flex flex-col gap-8">
          <BikeSelector onBikeSelect={setSelectedBike} selectedBike={selectedBike} />
          <RentalSummary selectedBike={selectedBike} />
        </div>
      </div>
    </div>
  );
}
