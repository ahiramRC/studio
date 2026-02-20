
"use client";

import { useState } from "react";
import { ShieldAlert, MessageCircle, ChevronDown, Cpu, Terminal, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheatPacks, type Pack } from "@/components/CheatPacks";
import { ChatOverlay } from "@/components/ChatOverlay";

export default function Home() {
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);

  return (
    <div className="animated-bg min-h-screen flex flex-col selection:bg-primary selection:text-black">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 p-2 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-primary glow" />
            </div>
            <span className="text-2xl font-bold text-primary glow tracking-tighter font-headline">Root Cheats</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#" className="text-foreground hover:text-primary transition-colors">Inicio</a>
            <a href="#packs" className="text-foreground/70 hover:text-primary transition-colors">Packs</a>
            <a 
              href="https://wa.me/526123050406" 
              target="_blank" 
              className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-black transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Directo
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-muted/50 px-3 py-1 rounded-full border border-border/50 text-xs font-bold text-primary mb-6">
            <Zap className="w-3 h-3" />
            TEMPORADA 2026 ACTUALIZADA
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-foreground tracking-tighter leading-none font-headline">
            GTA V PC <span className="text-primary glow">CHEATS</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-muted-foreground font-medium">
            Los packs más seguros y potentes del mercado. Entrega rápida, soporte IA 24/7 y atención personalizada vía WhatsApp.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button size="lg" className="px-10 py-7 text-lg font-bold rounded-2xl" asChild>
              <a href="#packs">VER PACKS DISPONIBLES</a>
            </Button>
            <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground bg-black/20 p-4 rounded-xl border border-border/50">
              <Terminal className="w-4 h-4 text-primary" />
              <span>Status: <span className="text-primary font-bold">UNDETECTED</span></span>
            </div>
          </div>
          <div className="mt-20 animate-bounce">
            <ChevronDown className="w-6 h-6 mx-auto text-muted-foreground opacity-50" />
          </div>
        </div>
      </section>

      {/* Feature Pills */}
      <section className="pb-20">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-full border border-border/50">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Bajo Consumo de CPU</span>
          </div>
          <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-full border border-border/50">
            <ShieldAlert className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Anti-Ban 4.0</span>
          </div>
          <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-full border border-border/50">
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Soporte Directo</span>
          </div>
        </div>
      </section>

      {/* Selection Section */}
      <section id="packs" className="py-24 bg-black/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary glow font-headline">SELECCIONA TU PACK</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <CheatPacks onSelect={(pack) => setSelectedPack(pack)} />
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 border-y border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground font-headline">¿Por qué Root Cheats?</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Activación Instantánea</h4>
                  <p className="text-muted-foreground text-sm">Una vez verificado el pago, la activación de tu pack se realiza en minutos directamente con nuestro equipo técnico.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Seguridad Total</h4>
                  <p className="text-muted-foreground text-sm">Nuestros métodos están probados exhaustivamente para garantizar que tu cuenta permanezca segura y sin riesgos.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-muted/30 p-8 rounded-3xl border border-border/50 font-code text-xs text-primary/70 leading-relaxed overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-border/50 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              <span className="ml-2 opacity-50 uppercase tracking-widest text-[10px]">root_cheats_console</span>
            </div>
            [SYSTEM] Initialization started...<br/>
            [MODULE] Injecting anti-ban protocols...<br/>
            [STATUS] <span className="text-green-500">PACK_VIP_ACTIVATED</span><br/>
            [GTA5_PROC] Level sync: 650<br/>
            [GTA5_PROC] Bank sync: 50,000,000.00<br/>
            [GTA5_PROC] Unlocking all content: 100%<br/>
            [SYSTEM] Connection stable. Happy hacking.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <ShieldAlert className="w-8 h-8 text-primary glow" />
            <span className="text-3xl font-bold text-primary glow font-headline">Root Cheats</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
            © 2026 Root Cheats. ID: 1690486718. No estamos afiliados con Rockstar Games ni Take-Two Interactive.
          </p>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://wa.me/526123050406" 
              target="_blank" 
              className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-all"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
        </div>
      </footer>

      {/* Chat Component */}
      {selectedPack && (
        <ChatOverlay 
          pack={selectedPack} 
          onClose={() => setSelectedPack(null)} 
        />
      )}
    </div>
  );
}
