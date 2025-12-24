"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, History, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const navLinks = [
  { href: "/", label: "Inicio", icon: Home, notification: 1 },
  { href: "/map", label: "Mapa", icon: Map, notification: 12 },
  { href: "/history", label: "Historial", icon: History },
  { href: "/profile", label: "Perfil", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-card border-t">
      <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
        {navLinks.map((link) => {
          const isActive = (pathname === "/" && link.href === "/") || (pathname !== "/" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex flex-col items-center justify-center px-5 hover:bg-gray-50 dark:hover:bg-gray-800 group"
            >
              <div className="relative">
                <link.icon
                  className={cn(
                    "w-6 h-6 mb-1 text-gray-500 dark:text-gray-400 group-hover:text-primary dark:group-hover:text-primary",
                    isActive && "text-primary"
                  )}
                />
                {link.notification && (
                    <Badge className="absolute -top-2 -right-3 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white rounded-full text-xs">
                        {link.notification}
                    </Badge>
                )}
              </div>
              <span
                className={cn(
                  "text-sm text-gray-500 dark:text-gray-400 group-hover:text-primary dark:group-hover:text-primary",
                  isActive && "text-primary"
                )}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
