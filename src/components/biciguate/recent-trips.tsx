import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { rentalHistory } from "@/lib/data";

export function RecentTrips() {
  const recentRentals = rentalHistory.slice(0, 2);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold font-headline">Viajes Recientes</h2>
        <Button variant="link" asChild>
            <Link href="/history">Ver Todo</Link>
        </Button>
      </div>
      <div className="grid gap-4">
        {recentRentals.map((rental) => (
          <Card key={rental.id} className="shadow-sm">
            <CardContent className="p-4 flex justify-between items-center">
                <div>
                    <p className="font-semibold">{rental.bikeName}</p>
                    <p className="text-sm text-muted-foreground">{new Date(rental.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                    <p className="font-mono font-semibold">Q{rental.cost.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">{rental.distance.toFixed(1)} km</p>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
