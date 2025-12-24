import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Map, Wallet, Calendar, ChevronRight } from "lucide-react";

const actions = [
    { 
        href: "/map", 
        label: "Encontrar Bicicleta", 
        description: "Ver bicicletas cercanas en el mapa",
        icon: Map
    },
    { 
        href: "/profile", 
        label: "Mi Billetera", 
        description: "Gestionar saldo y pagos",
        icon: Wallet
    },
    { 
        href: "#", 
        label: "Reservar Ahora", 
        description: "Reservar una bicicleta",
        icon: Calendar
    },
];


export function QuickActions() {
  return (
    <div>
        <h2 className="text-2xl font-bold mb-4 font-headline">Acciones Rápidas</h2>
        <div className="grid gap-4">
            {actions.map((action) => (
                 <Card key={action.label} className="shadow-sm hover:shadow-md transition-shadow">
                    <Link href={action.href}>
                        <CardContent className="p-4 flex items-center">
                            <div className="p-3 bg-primary/10 rounded-lg mr-4">
                                <action.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold">{action.label}</p>
                                <p className="text-sm text-muted-foreground">{action.description}</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </CardContent>
                    </Link>
                 </Card>
            ))}
        </div>
    </div>
  );
}
