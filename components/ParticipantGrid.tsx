'use client'; // <--- IMPORTANTE: Esto habilita la interactividad

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input'; // Asegúrate de tener este componente
import { Swords, User, Video, Search } from 'lucide-react';

// Definimos qué datos necesita este componente para funcionar
interface ParticipantData {
  id: string;
  name: string;
  partner: string | null;
  avatarUrl: string;
  totalClips: number;
}

export default function ParticipantGrid({ initialData }: { initialData: ParticipantData[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Lógica de filtrado en tiempo real
  const filteredParticipants = initialData.filter((p) => {
    const term = searchTerm.toLowerCase();
    // Busca por nombre del streamer O por nombre del compañero
    return (
      p.name.toLowerCase().includes(term) || 
      (p.partner && p.partner.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto pb-20">
      
      {/* --- BUSCADOR RETRO --- */}
      <div className="max-w-md mx-auto mb-12 relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-none blur opacity-25 group-hover:opacity-75 transition duration-200" />
        <div className="relative flex items-center bg-black border-2 border-gray-700 p-2">
          <Search className="text-gray-500 ml-2 w-5 h-5" />
          <Input 
            type="text"
            placeholder="BUSCAR ENTRENADOR..."
            className="border-0 bg-transparent text-white placeholder:text-gray-600 font-pixel text-xs focus-visible:ring-0 focus-visible:ring-offset-0"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {/* Solo aparece si no estás buscando nada, para no molestar */}
      {searchTerm === '' && (
        <div className="flex justify-center mb-12 -mt-2 relative z-10">
          <Link href="/giravoltorb" className="group relative inline-block cursor-pointer">
            
            {/* Tooltip Pixelado */}
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-pixel text-primary bg-black border border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none select-none">
              ¿UNA PARTIDITA?
            </span>

            {/* Voltorb Animado */}
            <div className="relative w-10 h-10 md:w-12 md:h-12 transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 drop-shadow-[0_0_0px_rgba(255,204,0,0)] group-hover:drop-shadow-[0_0_8px_rgba(255,204,0,0.8)] animate-bounce">
              <Image
                src="/images/voltorbv2.png"
                alt="Jugar Giravoltorb"
                fill
                className="object-contain"
                // style={{ imageRendering: 'pixelated' }} // Descomenta si la imagen es pixel art puro
              />
            </div>
          </Link>
        </div>
      )}
      {/* --- GRID DE RESULTADOS --- */}
      {filteredParticipants.length === 0 ? (
        <div className="text-center text-gray-600 font-pixel text-xs py-20">
          NO SE ENCONTRARON ENTRENADORES
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredParticipants.map((p) => (
            <Link key={p.id} href={`/${p.id}`} className="group relative focus:outline-none block">
              
              {/* Efecto Glow */}
              <div className="absolute -inset-0.5 bg-primary/0 group-hover:bg-primary/50 rounded-none transition duration-300 blur opacity-0 group-hover:opacity-100" />
              
              <Card className="relative h-full bg-gray-900 border-4 border-gray-800 rounded-none group-hover:border-primary transition-colors duration-300 shadow-none">
                
                {/* Imagen */}
                <CardContent className="p-0 aspect-video relative overflow-hidden bg-black border-b-4 border-gray-800 group-hover:border-primary transition-colors duration-300">
                  <div className="absolute inset-0 bg-gray-900 z-0 flex items-center justify-center text-gray-700 font-pixel text-xs">NO SIGNAL</div>

                  <Image
                    src={p.avatarUrl}
                    alt={`Entrenador ${p.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover z-10 group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                  
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300 z-20" />
                  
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
                    
                    <div className={`flex items-center gap-1.5 font-mono text-xs ${p.totalClips > 0 ? 'text-primary' : 'text-gray-600'} group-hover:text-black group-hover:bg-primary px-1.5 py-0.5 rounded-sm transition-colors`}>
                      <Video size={14} />
                      <span className="font-bold">{p.totalClips}</span>
                    </div>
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
      )}
    </div>
  );
}