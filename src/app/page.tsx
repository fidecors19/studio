"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import type { Bike } from "@/lib/data";
import { BikeSelector } from "@/components/biciguate/bike-selector";
import { QuickActions } from "@/components/biciguate/quick-actions";
import { ActiveRental } from "@/components/biciguate/active-rental";
import { Button } from "@/components/ui/button";
import { Bike as BikeIcon } from "lucide-react";

export default function Home() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const [isRentalActive, setIsRentalActive] = useState(false);
  const router = useRouter();

  const handleRent = () => {
    if (selectedBike) {
      router.push('/rental-summary');
    }
  };

  const handleEndRental = () => {
    setIsRentalActive(false);
    setSelectedBike(null);
  }
  
  // This function would be called after confirming on the summary page
  const activateRental = () => {
    setIsRentalActive(true);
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
          className="rounded-full h-16 w-32 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground text-lg flex items-center justify-center"
          onClick={handleRent}
          disabled={!selectedBike || isRentalActive}
        >
            <BikeIcon className="mr-2 h-6 w-6" />
            Rentar
        </Button>
      </div>
    </div>
  );
}
