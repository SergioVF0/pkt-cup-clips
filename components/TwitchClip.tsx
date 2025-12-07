'use client'; // Necesario porque usa estado (useState)

import { useState } from 'react';
import { Play } from 'lucide-react';

interface TwitchClipProps {
  clipId: string;
}

export default function TwitchClip({ clipId }: TwitchClipProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // URL de la miniatura oficial de Twitch
  // Nota: A veces Twitch cambia el formato, pero este suele ser el estándar
  // Si falla, se podría usar una imagen genérica, pero probemos así.
  // Un truco mejor: Twitch Embed usa la imagen como poster automáticamente si no hacemos autoplay,
  // pero para control total manual hacemos esto:
  
  const embedUrl = `https://clips.twitch.tv/embed?clip=${clipId}&parent=localhost&parent=pkt-cup.com&parent=pkm-tc-clips.com&autoplay=true`;

  if (isPlaying) {
    return (
      <div className="aspect-video w-full h-full bg-black border-2 border-primary shadow-retro">
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allowFullScreen
          allow="autoplay"
        ></iframe>
      </div>
    );
  }

  return (
    <div 
      className="group relative aspect-video w-full bg-gray-900 border-2 border-gray-700 hover:border-white cursor-pointer transition-all duration-300 shadow-md hover:shadow-retro overflow-hidden"
      onClick={() => setIsPlaying(true)}
    >
      {/* 1. Intentamos cargar la miniatura. 
          Truco: Usamos la URL de assets de Twitch. Si no carga, mostramos fondo negro. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={`https://clips-media-assets2.twitch.tv/AT-cm%7C${clipId}-preview-480x272.jpg`}
        alt="Clip Thumbnail"
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        onError={(e) => {
          // Si falla la imagen, ponemos un color solido
          e.currentTarget.style.display = 'none';
        }}
      />

      {/* 2. Botón de Play Gigante */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-primary/90 text-black p-4 rounded-full transform group-hover:scale-110 transition-transform duration-200 shadow-lg">
          <Play fill="currentColor" size={32} />
        </div>
      </div>

      {/* 3. Etiqueta "CLICK TO LOAD" */}
      <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-[10px] font-pixel text-white border border-gray-600">
        LOAD CLIP
      </div>
    </div>
  );
}