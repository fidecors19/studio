"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import type { Bike } from "@/lib/data";
import { bikes } from "@/lib/data";
import { BikeSelector } from "@/components/biciguate/bike-selector";
import { QuickActions } from "@/components/biciguate/quick-actions";
import { ActiveRental } from "@/components/biciguate/active-rental";
import { Button } from "@/components/ui/button";
import { Bike as BikeIcon } from "lucide-react";

export default function Home() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const [isRentalActive, setIsRentalActive] = useState(false);
  const [rentalDuration, setRentalDuration] = useState(0);
  const [rentalBikeId, setRentalBikeId] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const rentalActiveParam = searchParams.get('rental_active');
    const bikeIdParam = searchParams.get('bikeId');

    if (rentalActiveParam === 'true' && bikeIdParam) {
      setIsRentalActive(true);
      setRentalDuration(0); // Start timer from 0
      setRentalBikeId(bikeIdParam);
      // Clear query params to avoid re-triggering on refresh
      router.replace('/', undefined);
    }
  }, [searchParams, router]);


  const handleRent = () => {
    if (selectedBike) {
      router.push(`/rental-summary?bikeId=${selectedBike.id}`);
    }
  };

  const handleEndRental = () => {
    setIsRentalActive(false);
    setSelectedBike(null);
    setRentalBikeId(null);
  }

  const activeBike = rentalBikeId ? bikes.find(b => b.id === rentalBikeId) : null;

  return (
    <div className="flex flex-col gap-8">
      <div className="container mx-auto px-4 space-y-8 mt-8">
        {isRentalActive && activeBike ? (
            <ActiveRental onEndRental={handleEndRental} rentedBike={activeBike} />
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
