import { HistoryTable } from "@/components/biciguate/history-table";
import { rentalHistory } from "@/lib/data";

export default function HistoryPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 font-headline">
        Historial de Alquileres
      </h1>
      <div className="max-w-4xl mx-auto">
        <HistoryTable rentals={rentalHistory} />
      </div>
    </div>
  );
}
