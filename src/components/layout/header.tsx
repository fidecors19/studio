"use client";

import Link from "next/link";
import { Bike, PlusCircle, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Bike className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline text-lg">
            BiciGuate
          </span>
        </Link>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="outline" className="rounded-full border-primary/50 text-primary hover:bg-primary/10">
            <Wallet className="h-4 w-4 mr-2" />
            <span className="font-semibold">Q125.50</span>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <PlusCircle className="h-6 w-6" />
            <span className="sr-only">Recargar Saldo</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
