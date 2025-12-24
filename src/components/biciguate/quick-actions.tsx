import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Map, Wallet, Calendar, ChevronRight, Bike } from "lucide-react";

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
        href: "/history", 
        label: "Historial de Viajes", 
        description: "Ver tus rentas pasadas",
        icon: Calendar
    },
];

export function QuickActions() {
  return (
    <div>
        <Card className="shadow-sm hover:shadow-md transition-shadow bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800/50 mb-6">
             <CardContent className="p-4 flex items-center">
                <div className="p-3 bg-blue-100 dark:bg-blue-800/30 rounded-lg mr-4">
                    <Bike className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                    <p className="font-semibold text-lg text-blue-800 dark:text-blue-200">Bicicletas Cercanas</p>
                    <p className="text-sm text-blue-600 dark:text-blue-300">A 250m de tu ubicación</p>
                    <div className="flex items-baseline mt-1">
                        <span className="text-4xl font-bold text-blue-800 dark:text-blue-200">12</span>
                        <span className="ml-2 text-sm text-blue-700 dark:text-blue-300">Disponibles</span>
                    </div>
                </div>
                <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link href="/map">
                        Ver Mapa <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                </Button>
            </CardContent>
        </Card>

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
