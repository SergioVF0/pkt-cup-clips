import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { participants } from '@/data/participants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clapperboard, ExternalLink } from 'lucide-react'; // <--- Iconos nuevos
import TwitchClip from '@/components/TwitchClip';
import { Metadata } from 'next';
import { Clip } from '@prisma/client'; 

import AddClipButton from '@/components/AddClipButton';
import DeleteButton from '@/components/DeleteButton';
import { prisma } from '@/lib/prisma';

// ... (Generate Metadata y StaticParams IGUAL) ...
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const p = participants.find((participant) => participant.id === id);
  if (!p) return { title: 'Entrenador no encontrado' };
  return {
    title: `${p.name} | PKT Cup Clips`,
    description: `Mira los mejores clips de ${p.name}.`,
    openGraph: { images: [p.avatarUrl] },
  };
}

export async function generateStaticParams() {
  return participants.map((p) => ({ id: p.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ParticipantPage({ params }: PageProps) {
  const { id } = await params;
  const p = participants.find((participant) => participant.id === id);

  if (!p) return notFound();

  let dbClips: Clip[] = []; 
  try {
    dbClips = await prisma.clip.findMany({
      where: { participantId: id },
      orderBy: { createdAt: 'desc' }
    });
  } catch (e) {
    console.log("BD aún no disponible o vacía");
  }

  const allClips = [
    ...dbClips.map(c => ({
      id: c.twitchId,
      title: c.title,
      url: c.url,
      thumbnail: c.thumbnail,
      views: 0
    })),
    ...p.clips
  ];

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white p-4 md:p-8">
      
      {/* HEADER + BOTÓN VOLVER */}
      <div className="max-w-7xl mx-auto mb-8">
        <Link href="/" className="inline-block">
          <Button variant="ghost" className="
              relative font-pixel text-xs 
              bg-black text-white 
              border-2 border-white/30 hover:border-primary
              rounded-none 
              px-6 py-6 

              transition-all duration-300 
              hover:scale-105
              
              hover:bg-primary
              hover:text-white 
              
              group
            ">
              <ArrowLeft className="mr-2 h-4 w-4 " /> 
            <span >VOLVER AL MENU</span>
          </Button>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMNA IZQUIERDA (Perfil + VODS) */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* FOTO PERFIL */}
          <div className="relative aspect-video w-full border-4 border-gray-800 bg-black shadow-retro group overflow-hidden">
            <Image src={p.avatarUrl} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute bottom-0 left-0 w-full bg-black/70 backdrop-blur-sm p-2 border-t-2 border-primary/50 flex flex-col justify-center min-h-[50px]">
              <div className="flex items-end justify-between gap-2">
                <h1 className="font-pixel text-lg md:text-xl uppercase text-primary leading-none truncate">{p.name}</h1>
                {p.partner && (
                  <div className="flex items-center text-[10px] font-mono text-white bg-gray-800/80 px-1.5 py-0.5 rounded-sm border border-gray-600">
                    <span className="text-primary mr-1">+</span>{p.partner}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="bg-gray-900 border-2 border-gray-800 p-4 rounded-none">
             <div className="flex justify-between items-center mb-2">
              <span className="font-pixel text-xs text-gray-500">CLIPS TOTALES</span>
              <Badge variant="outline" className="text-primary border-primary font-mono rounded-none">{allClips.length}</Badge>
            </div>
          </div>

          {/* --- NUEVA SECCIÓN: MOMENTOS CLAVE (VODS) --- */}
          {p.vods && p.vods.length > 0 && (
            <div className="bg-black border-2 border-gray-800 p-4 shadow-retro">
              <div className="flex items-center gap-2 mb-4 text-primary border-b border-gray-800 pb-2">
              <Clapperboard size={16} />
              <h3 className="font-pixel text-xs">VODS</h3>
              </div>
              
              <ul className="space-y-3">
                {p.vods.map((vod, index) => (
                  <li key={index}>
                    <a 
                      href={vod.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between text-xs font-mono text-gray-400 hover:text-white bg-gray-900/50 p-2 border border-gray-800 hover:border-primary transition-all hover:translate-x-1"
                    >
                      <span className="truncate pr-2">{vod.title}</span>
                      <ExternalLink size={12} className="opacity-50 group-hover:opacity-100 text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* COLUMNA DERECHA (Clips + Acciones) */}
        <div className="lg:col-span-2">
          <AddClipButton participantId={p.id} />

          {allClips.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-800 bg-gray-900/50">
               <p className="font-pixel text-sm text-gray-500">Este entrenador aún no tiene clips registrados.</p>
               <p className="text-xs text-gray-600 mt-2 font-mono">Sé el primero en añadir uno.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allClips.map((clip, index) => (
                <div key={`${clip.id}-${index}`} className="space-y-2 group">
                  <TwitchClip clipId={clip.id} thumbnail={clip.thumbnail} />
                  <div className="px-1 flex justify-between items-start gap-3">
                    <div className="flex-grow overflow-hidden">
                      {clip.url ? (
                        <a href={clip.url} target="_blank" className="font-bold text-sm truncate text-primary hover:underline block" title={clip.title}>
                          🔗 {clip.title}
                        </a>
                      ) : (
                        <h4 className="font-bold text-sm truncate text-gray-200" title={clip.title}>{clip.title}</h4>
                      )}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <DeleteButton clipId={clip.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}