import { MapView } from "@/components/biciguate/map-view";

export default function MapPage() {
  return (
    <div className="container mx-auto py-8 px-4">
        <h1 className="text-4xl font-bold text-center mb-8 font-headline">
            Mapa de Estaciones
        </h1>
        <div className="h-[60vh] lg:h-[70vh]">
             <MapView />
        </div>
    </div>
  );
}
