"use client";
import { RentalSummary } from "@/components/biciguate/rental-summary";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function RentalSummaryContent() {
  const searchParams = useSearchParams();
  const bikeId = searchParams.get("bikeId");

  return <RentalSummary bikeId={bikeId} />;
}

export default function RentalSummaryPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <Suspense fallback={<div>Cargando...</div>}>
        <RentalSummaryContent />
      </Suspense>
    </div>
  );
}
