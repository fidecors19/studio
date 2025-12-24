import { Suspense } from "react";
import HomePageContent from "@/components/biciguate/home-page-content";

export default function Home() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
