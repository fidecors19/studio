"use client";

import { useState } from "react";
import Link from "next/link";
import type { Bike } from "@/lib/data";
import { BikeSelector } from "@/components/biciguate/bike-selector";
import { QuickActions } from "@/components/biciguate/quick-actions";
import { RecentTrips } from "@/components/biciguate/recent-trips";
import { Button } from "@/components/ui/button";
import { Bike as BikeIcon } from "lucide-react";

export default function Home() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <BikeSelector onBikeSelect={setSelectedBike} selectedBike={selectedBike} />
      <div className="container mx-auto px-4 space-y-8">
        <QuickActions />
        <RecentTrips />
      </div>
      <div className="fixed bottom-24 right-6">
        <Button size="lg" className="rounded-full h-16 w-32 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground text-lg as-child">
          <Link href="/rental-summary">
            <BikeIcon className="mr-2 h-6 w-6" />
            Rentar
          </Link>
        </Button>
      </div>
    </div>
  );
}
