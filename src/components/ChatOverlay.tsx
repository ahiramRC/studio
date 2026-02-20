
"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, MessageCircle, Bot, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { aiSupportAssistant } from "@/ai/flows/ai-support-assistant";
import { type Pack } from "./CheatPacks";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
}

interface ChatOverlayProps {
  pack: Pack | null;
  onClose: () => void;
}

export function ChatOverlay({ pack, onClose }: ChatOverlayProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `¡Hola! Soy el soporte de **Root Cheats**. 🚀`,
    },
    {
      id: "2",
      role: "assistant",
      content: `Para completar tu compra del **${pack?.name}**, por favor contáctame por **WhatsApp**. Ahí te daré los datos de pago y activaremos tu pack inmediatamente.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const WHATSAPP_NUMBER = "526123050406";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Vengo%20de%20tu%20web%20Root%20Cheats.%20Me%20interesa%20el%20${pack?.name.replace(' ', '%20')}`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  async function handleSendMessage() {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await aiSupportAssistant({ question: input });
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: result.answer,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Lo siento, tuve un problema al procesar tu pregunta. Por favor contáctanos directamente por WhatsApp para ayudarte mejor.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  if (!pack) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-xl bg-card rounded-2xl border border-border overflow-hidden flex flex-col shadow-2xl h-[650px] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent p-5 flex justify-between items-center text-black">
          <div>
            <h3 className="font-bold text-xl">{pack.name}</h3>
            <p className="text-sm font-medium opacity-80">Precio: {pack.price}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-black/10 text-black">
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Chat Body */}
        <ScrollArea className="flex-1 p-6 custom-scrollbar">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "assistant" ? "bg-primary text-black" : "bg-accent text-white"}`}>
                  {msg.role === "assistant" ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "assistant" 
                    ? "bg-muted/50 text-foreground rounded-tl-none border border-border/50" 
                    : "bg-primary text-black rounded-tr-none font-medium"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-none border border-border/50">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Action Area */}
        <div className="p-6 bg-muted/20 border-t border-border space-y-4">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-5 h-5" />
            CONTACTAR POR WHATSAPP
          </a>

          <div className="flex gap-2">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Hazme una pregunta sobre el pack..."
              className="bg-muted/50 border-border/50 h-12"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              size="icon" 
              className="h-12 w-12 shrink-0"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-semibold opacity-50">
            Root Cheats Support Assistant
          </p>
        </div>
      </div>
    </div>
  );
}
