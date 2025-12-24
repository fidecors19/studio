import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Rental } from "@/lib/data";

interface HistoryTableProps {
  rentals: Rental[];
}

export function HistoryTable({ rentals }: HistoryTableProps) {
  return (
    <div className="border rounded-lg shadow-lg">
      <Table>
        <TableCaption>
          Una lista de tus alquileres recientes en BiciGuate.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Bicicleta</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead className="text-right">Distancia (km)</TableHead>
            <TableHead className="text-right">Costo (Q)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentals.map((rental) => (
            <TableRow key={rental.id}>
              <TableCell className="font-medium">{rental.bikeName}</TableCell>
              <TableCell>{new Date(rental.date).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">{rental.distance.toFixed(1)}</TableCell>
              <TableCell className="text-right font-mono">
                {rental.cost.toFixed(2)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
