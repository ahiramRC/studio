"use client";

import { Banknote, TrendingUp, Wrench, Car, Unlock, ShieldCheck, Cpu } from "lucide-react";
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
    id: "bypass",
    name: "Bypass Cleaner kernel",
    price: "$129 MXN",
    features: [
      { icon: <ShieldCheck className="w-5 h-5 text-primary" />, text: "Retirar reportes" },
      { icon: <ShieldCheck className="w-5 h-5 text-primary" />, text: "Ingresos sospechosos" },
      { icon: <Cpu className="w-5 h-5 text-primary" />, text: ".exe sencillo y eficaz" },
    ],
  },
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 container mx-auto px-4">
      {packs.map((pack) => (
        <Card 
          key={pack.id} 
          className={`card-gradient relative overflow-hidden transition-all duration-500 hover:-translate-y-2 group/card border-none flex flex-col ${
            pack.isVIP 
              ? 'ring-1 ring-primary/30 shadow-[0_0_40px_rgba(60,179,113,0.1)]' 
              : 'ring-1 ring-white/5'
          }`}
        >
          {pack.isVIP && (
            <div className="absolute top-4 left-4 z-20">
              <Badge variant="default" className="bg-yellow-500 text-black font-black px-3 py-1 shadow-lg shadow-yellow-500/20">VIP</Badge>
            </div>
          )}
          <div className="absolute top-0 right-0 bg-primary text-black font-black px-4 py-1.5 rounded-bl-xl shadow-lg z-20 text-[10px]">
            {pack.price}
          </div>
          
          <CardHeader className="pt-14 pb-4 relative z-10 px-6">
            <CardTitle className="text-lg text-primary font-black tracking-tighter uppercase font-headline">
              {pack.name}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4 relative z-10 flex-1 px-6">
            <ul className="space-y-3">
              {pack.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-lg shrink-0">
                    {feature.icon}
                  </div>
                  <span className="text-gray-300 font-medium text-xs">{feature.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          
          <CardFooter className="pt-4 pb-6 px-6 relative z-10">
            <Button 
              onClick={() => onSelect(pack)}
              className={`w-full h-10 text-[10px] font-black transition-all duration-300 group/btn rounded-xl border-none shadow-xl ${
                pack.isVIP 
                ? 'bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-400 hover:to-amber-500 text-black shadow-yellow-500/10' 
                : 'bg-gradient-to-r from-primary via-emerald-500 to-primary hover:from-emerald-400 hover:to-emerald-600 text-black shadow-primary/10'
              } hover:scale-[1.02] active:scale-[0.98]`}
            >
              <span className="relative z-10 flex items-center gap-2">
                COMPRAR AHORA
                <ShieldCheck className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity rounded-xl" />
            </Button>
          </CardFooter>

          {/* Pattern decorativo sutil */}
          <div className="absolute -bottom-4 -right-4 opacity-[0.02] pointer-events-none transform rotate-12">
            <ShieldCheck className="w-32 h-32 text-white" />
          </div>
        </Card>
      ))}
    </div>
  );
}
