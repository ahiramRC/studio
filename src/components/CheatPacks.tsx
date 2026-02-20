
"use client";

import { Banknote, TrendingUp, Wrench, Car, Unlock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type Pack = {
  id: string;
  name: string;
  price: string;
  features: {
    icon: React.ReactNode;
    text: string;
  }[];
  isVIP?: boolean;
};

const packs: Pack[] = [
  {
    id: "basico",
    name: "Pack Básico",
    price: "$180 MXN",
    features: [
      { icon: <Banknote className="w-5 h-5 text-primary" />, text: "10 millones de GTA$" },
      { icon: <TrendingUp className="w-5 h-5 text-primary" />, text: "50 niveles" },
      { icon: <Wrench className="w-5 h-5 text-primary" />, text: "2 carros modificados" },
    ],
  },
  {
    id: "avanzado",
    name: "Pack Avanzado",
    price: "$240 MXN",
    features: [
      { icon: <Banknote className="w-5 h-5 text-primary" />, text: "25 millones de GTA$" },
      { icon: <TrendingUp className="w-5 h-5 text-primary" />, text: "Incremento de niveles" },
      { icon: <Car className="w-5 h-5 text-primary" />, text: "4 carros a elección" },
    ],
  },
  {
    id: "vip",
    name: "Pack VIP",
    price: "$820 MXN",
    isVIP: true,
    features: [
      { icon: <Banknote className="w-5 h-5 text-primary" />, text: "50 millones de GTA$" },
      { icon: <TrendingUp className="w-5 h-5 text-primary" />, text: "650 niveles" },
      { icon: <Unlock className="w-5 h-5 text-primary" />, text: "Todo desbloqueado" },
    ],
  },
];

interface CheatPacksProps {
  onSelect: (pack: Pack) => void;
}

export function CheatPacks({ onSelect }: CheatPacksProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto px-4">
      {packs.map((pack) => (
        <Card 
          key={pack.id} 
          className={`card-gradient relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(60,179,113,0.15)] ${pack.isVIP ? 'border-primary/50' : 'border-border/50'}`}
        >
          {pack.isVIP && (
            <div className="absolute top-4 left-4">
              <Badge variant="default" className="bg-yellow-500 text-black font-bold px-3">VIP</Badge>
            </div>
          )}
          <div className="absolute top-0 right-0 bg-primary text-black font-bold px-4 py-1.5 rounded-bl-xl">
            {pack.price}
          </div>
          <CardHeader className="pt-12">
            <CardTitle className="text-2xl text-primary font-bold">{pack.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-4">
              {pack.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  {feature.icon}
                  <span className="text-gray-300 font-medium">{feature.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter className="pt-6">
            <Button 
              onClick={() => onSelect(pack)}
              className="w-full py-6 text-lg font-bold transition-all duration-300 group"
            >
              COMPRAR AHORA
              <ShieldCheck className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
