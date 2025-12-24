"use client";

import { useState } from "react";
import Link from "next/link";
import type { Bike } from "@/lib/data";
import { BikeSelector } from "@/components/biciguate/bike-selector";
import { QuickActions } from "@/components/biciguate/quick-actions";
import { ActiveRental } from "@/components/biciguate/active-rental";
import { Button } from "@/components/ui/button";
import { Bike as BikeIcon } from "lucide-react";

export default function Home() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const [isRentalActive, setIsRentalActive] = useState(false);

  // This will be used in a future step to pass to the rental summary
  const handleRent = () => {
    if (selectedBike) {
      // For now, just activate the mock rental card
      setIsRentalActive(true);
    }
  };

  const handleEndRental = () => {
    setIsRentalActive(false);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="container mx-auto px-4 space-y-8 mt-8">
        {isRentalActive ? (
            <ActiveRental onEndRental={handleEndRental} />
        ) : (
            <QuickActions />
        )}
      </div>

      <BikeSelector onBikeSelect={setSelectedBike} selectedBike={selectedBike} />
      
      <div className="fixed bottom-24 right-6">
        <Button 
          size="lg" 
          className="rounded-full h-16 w-32 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground text-lg"
          onClick={handleRent}
          disabled={!selectedBike || isRentalActive}
        >
          <Link href="/rental-summary">
            <BikeIcon className="mr-2 h-6 w-6" />
            Rentar
          </Link>
        </Button>
      </div>
    </div>
  );
}
