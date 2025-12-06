import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { participants } from '@/data/participants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import TwitchClip from '@/components/TwitchClip';
import { Metadata } from 'next'; // Importar Metadata

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const p = participants.find((participant) => participant.id === id);

  if (!p) {
    return {
      title: 'Entrenador no encontrado',
    };
  }

  return {
    title: `${p.name} | PKT Cup Clips`,
    description: `Mira los mejores clips de ${p.name} en la Pokémon Twitch Cup 4.`,
    openGraph: {
      title: `Clips de ${p.name} - PKT Cup`,
      description: `Galería de mejores momentos de ${p.name} ${p.partner ? `y ${p.partner}` : ''}`,
      images: [p.avatarUrl], // Usa la foto del streamer como vista previa
    },
  };
}

export async function generateStaticParams() {
  return participants.map((p) => ({
    id: p.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ParticipantPage({ params }: PageProps) {
  const { id } = await params;
  const p = participants.find((participant) => participant.id === id);

  if (!p) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white p-4 md:p-8">
      
      {/* BOTÓN VOLVER - ESTILO RETRO SYSTEM */}
      <div className="max-w-7xl mx-auto mb-8">
        <Link href="/" className="inline-block">
          <Button 
            variant="ghost" 
            className="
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
            "
          >
            {/* También forzamos el color del icono para asegurar */}
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:text-white" />
            <span className="group-hover:text-white">Volver al menú</span>
          </Button>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- COLUMNA IZQUIERDA: PERFIL DEL JUGADOR --- */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="relative aspect-video w-full border-4 border-gray-800 bg-black shadow-retro group overflow-hidden">
            <Image
              src={p.avatarUrl}
              alt={p.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay compacto y limpio */}
            <div className="absolute bottom-0 left-0 w-full bg-black/70 backdrop-blur-sm p-2 border-t-2 border-primary/50 flex flex-col justify-center min-h-[50px]">
              <div className="flex items-end justify-between gap-2">
                <h1 className="font-pixel text-lg md:text-xl uppercase text-primary leading-none truncate drop-shadow-sm">
                  {p.name}
                </h1>
                
                {/* Badge de Partner */}
                {p.partner && (
                  <div className="flex items-center text-[10px] font-mono text-white bg-gray-800/80 px-1.5 py-0.5 rounded-sm border border-gray-600">
                    <span className="text-primary mr-1">+</span>
                    {p.partner}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border-2 border-gray-800 p-4 rounded-none">
            <h3 className="font-pixel text-xs text-gray-500 mb-3 border-b border-gray-800 pb-2">STATS</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-mono text-gray-400">CLIPS ENCONTRADOS</span>
              <Badge variant="outline" className="text-primary border-primary font-mono rounded-none">
                {p.clips.length}
              </Badge>
            </div>
          </div>
        </div>

        {/* --- COLUMNA DERECHA: GRID DE CLIPS --- */}
        <div className="lg:col-span-2">

          {/* ESTADO VACÍO (Si no hay clips) */}
          {p.clips.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-800 bg-gray-900/50">
              <div className="text-6xl mb-4 opacity-20">📼</div>
              <p className="font-pixel text-sm text-gray-500 mb-2">NO SE HA ENCONTRADO CONTENIDO</p>
              <p className="font-mono text-xs text-gray-600">Este entrenador aún no tiene clips registrados.</p>
            </div>
          ) : (
            /* GRID DE CLIPS REAL */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {p.clips.map((clip) => (
                <div key={clip.id} className="space-y-2">
                  <TwitchClip clipId={clip.id} />
                  <div className="px-1">
                    {clip.url ? (
                      <a 
                        href={clip.url}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-bold text-sm truncate text-primary hover:underline hover:text-white transition-colors cursor-pointer block"
                        title="Ver en Twitch"
                      >
                        🔗 {clip.title}
                      </a>
                    ) : (
                      <h4 className="font-bold text-sm truncate text-gray-200" title={clip.title}>
                        {clip.title}
                      </h4>
                    )}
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