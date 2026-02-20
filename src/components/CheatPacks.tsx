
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
          className={`card-gradient relative overflow-hidden transition-all duration-500 hover:-translate-y-3 group/card ${
            pack.isVIP 
              ? 'border-primary/50 shadow-[0_0_30px_rgba(60,179,113,0.1)]' 
              : 'border-border/50'
          }`}
        >
          {pack.isVIP && (
            <div className="absolute top-4 left-4 z-20">
              <Badge variant="default" className="bg-yellow-500 text-black font-black px-3 py-1 shadow-lg shadow-yellow-500/20">VIP</Badge>
            </div>
          )}
          <div className="absolute top-0 right-0 bg-primary text-black font-black px-5 py-2 rounded-bl-2xl shadow-lg z-20">
            {pack.price}
          </div>
          
          <CardHeader className="pt-14 relative z-10">
            <CardTitle className="text-3xl text-primary font-black tracking-tighter uppercase font-headline">
              {pack.name}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4 relative z-10">
            <ul className="space-y-4">
              {pack.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-lg">
                    {feature.icon}
                  </div>
                  <span className="text-gray-300 font-semibold text-sm">{feature.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          
          <CardFooter className="pt-8 relative z-10">
            <Button 
              onClick={() => onSelect(pack)}
              className={`w-full py-8 text-xl font-black transition-all duration-300 group/btn rounded-2xl border-none shadow-xl ${
                pack.isVIP 
                ? 'bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-400 hover:to-amber-500 text-black shadow-yellow-500/20' 
                : 'bg-gradient-to-r from-primary via-emerald-500 to-primary hover:from-emerald-400 hover:to-emerald-600 text-black shadow-primary/20'
              } hover:scale-[1.03] active:scale-[0.97]`}
            >
              <span className="relative z-10 flex items-center gap-2">
                COMPRAR AHORA
                <ShieldCheck className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity rounded-2xl" />
            </Button>
          </CardFooter>

          {/* Background pattern for visual interest */}
          <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none transform translate-x-1/4 translate-y-1/4">
            <ShieldCheck className="w-48 h-48 text-white" />
          </div>
        </Card>
      ))}
    </div>
  );
}
