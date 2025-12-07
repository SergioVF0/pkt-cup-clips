'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

interface TwitchClipProps {
  clipId: string;
}

export default function TwitchClip({ clipId }: TwitchClipProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // TU URL EXACTA (No la hemos tocado)
  const embedUrl = `https://clips.twitch.tv/embed?clip=${clipId}&parent=localhost&parent=pkt-cup.com&parent=pkm-tc-clips.com&autoplay=true`;

  return (
    <div 
      className={`
        relative w-full aspect-video 
        bg-black border-2 shadow-retro overflow-hidden
        transition-colors duration-300
        /* Cambiamos el color del borde dependiendo del estado */
        ${isPlaying ? 'border-primary' : 'border-gray-700 hover:border-white cursor-pointer group'}
      `}
      onClick={() => !isPlaying && setIsPlaying(true)}
    >
      
      {isPlaying ? (
        /* --- MODO REPRODUCTOR (Iframe absoluto para no cambiar el tamaño) --- */
        <iframe
          src={embedUrl}
          className="absolute inset-0 w-full h-full"
          allowFullScreen
          allow="autoplay"
        ></iframe>
      ) : (
        /* --- MODO PORTADA (Tu código original de imagen) --- */
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={`https://clips-media-assets2.twitch.tv/AT-cm%7C${clipId}-preview-480x272.jpg`}
            alt="Clip Thumbnail"
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          {/* Botón de Play Gigante */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-primary/90 text-black p-4 rounded-full transform group-hover:scale-110 transition-transform duration-200 shadow-lg">
              <Play fill="currentColor" size={32} />
            </div>
          </div>

          {/* Etiqueta "CLICK TO LOAD" */}
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-[10px] font-pixel text-white border border-gray-600 pointer-events-none">
            LOAD CLIP
          </div>
        </>
      )}
    </div>
  );
}