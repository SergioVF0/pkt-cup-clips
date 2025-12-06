import Link from 'next/link';
import Image from 'next/image';
import { participants } from '@/data/participants';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Swords, User, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f13] text-white p-4 md:p-8 selection:bg-primary selection:text-black">
      
      {/* --- HEADER CON BANNER OFICIAL --- */}
      <header className="mb-12 flex justify-center pt-6 px-4">
        <div className="relative w-full max-w-4xl transition-transform hover:scale-[1.01] duration-500">
          {/* Sombra decorativa detrás */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-none blur-md -z-10" />
          
          <Image
            src="/images/banner.webp" // Asegúrate de haber renombrado la imagen a banner.webp
            alt="Pokémon Twitch Cup 4 Banner"
            width={1000}
            height={500}
            priority // Carga prioritaria para el LCP (Largest Contentful Paint)
            className="w-full h-auto object-contain border-4 border-gray-800 shadow-retro"
          />
        </div>
      </header>

      {/* --- GRID DE PARTICIPANTES --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto pb-20">
        {participants.map((p) => (
          <Link key={p.id} href={`/${p.id}`} className="group relative focus:outline-none block">
            
            {/* Efecto de resplandor exterior al hacer hover */}
            <div 
              className="absolute -inset-0.5 bg-primary/0 group-hover:bg-primary/50 rounded-none transition duration-300 blur opacity-0 group-hover:opacity-100" 
            />
            
            <Card className="relative h-full bg-gray-900 border-4 border-gray-800 rounded-none group-hover:border-primary transition-colors duration-300 shadow-none">
              
              {/* Contenedor de Imagen (16:9 Panorámico) */}
              <CardContent className="p-0 aspect-video relative overflow-hidden bg-black border-b-4 border-gray-800 group-hover:border-primary transition-colors duration-300">
                
                {/* Fallback visual */}
                <div className="absolute inset-0 bg-gray-900 z-0 flex items-center justify-center text-gray-700 font-pixel text-xs">
                  NO SIGNAL
                </div>

                <Image
                  src={p.avatarUrl}
                  alt={`Entrenador ${p.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover z-10 group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
                
                {/* Overlay oscuro */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300 z-20" />
                
                {/* Badge de Equipo */}
                <div className="absolute top-2 right-2 z-30">
                  <Badge variant="secondary" className="rounded-none border border-black font-pixel text-[8px] bg-white text-black">
                    {p.partner ? <Swords size={10} className="mr-1" /> : <User size={10} className="mr-1"/>}
                    {p.partner ? 'DUO' : 'SOLO'}
                  </Badge>
                </div>
              </CardContent>

              {/* Footer */}
              <CardFooter className="flex flex-col items-start p-4 bg-gray-900 transition-colors duration-300">
                <div className="flex justify-between w-full items-center mb-1">
                  <span className="font-pixel text-sm md:text-lg truncate uppercase tracking-tight text-white group-hover:text-primary transition-colors duration-200">
                    {p.name}
                  </span>
                  <Zap size={16} className="text-gray-600 group-hover:text-primary transition-colors duration-200" />
                </div>
                
                {p.partner ? (
                  <div className="w-full text-xs font-mono text-gray-500 group-hover:text-white transition-colors duration-200 border-t border-gray-800 group-hover:border-gray-600 pt-2 mt-1 truncate flex items-center">
                    <span className="text-primary mr-2">+</span>
                    <span className="uppercase tracking-wider">{p.partner}</span>
                  </div>
                ) : (
                  <div className="w-full text-xs font-mono text-gray-600 border-t border-gray-800 pt-2 mt-1">
                     SINGLE PLAYER
                  </div>
                )}
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}