import VoltorbGame from '@/components/VoltorbGame';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Giravoltorb | PKT Cup Minigame",
  description: "Juega al clásico Giravoltorb mientras esperas.",
};

export default function MinigamePage() {
  return (
    <main className="min-h-screen bg-[#0f0f13] text-white p-4 flex flex-col items-center justify-center selection:bg-primary selection:text-black">
      
      <div className="text-center mb-8 space-y-2">
        <h1 className="text-3xl md:text-5xl font-pixel text-primary uppercase tracking-widest drop-shadow-[0_4px_0_rgba(255,204,0,0.5)]">
          GIRAVOLTORB
        </h1>
        <p className="font-mono text-xs text-gray-400 tracking-widest">
          Tu entretenimiento mientras ves shiny hunting
        </p>
      </div>

      <VoltorbGame />

    </main>
  );
}