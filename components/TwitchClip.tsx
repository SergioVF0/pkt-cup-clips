'use client'; 

import { useState, useRef } from 'react';
import { Play } from 'lucide-react';

interface TwitchClipProps {
  clipId: string;
  thumbnail?: string | null; // Aceptamos miniatura
}

export default function TwitchClip({ clipId, thumbnail }: TwitchClipProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  
  const urlLegacy = `https://clips-media-assets2.twitch.tv/AT-cm%7C${clipId}-preview-480x272.jpg`;
  const urlModern = `https://clips-media-assets2.twitch.tv/${clipId}-preview-480x272.jpg`;
  
  // Si hay thumbnail de BD lo usamos, si no, fallback al legacy
  const initialImg = thumbnail || urlLegacy;

  const [imgSrc, setImgSrc] = useState(initialImg);
  const retried = useRef(false);

  const embedUrl = `https://clips.twitch.tv/embed?clip=${clipId}&parent=localhost&parent=pkt-cup.com&parent=pkm-tc-clips.com&autoplay=true`;

  return (
    <div 
      className={`
        relative w-full aspect-video 
        bg-black border-2 shadow-retro overflow-hidden
        transition-colors duration-300
        ${isPlaying ? 'border-primary' : 'border-gray-700 hover:border-white cursor-pointer group'}
      `}
      onClick={() => !isPlaying && setIsPlaying(true)}
    >
      {isPlaying ? (
        <iframe
          src={embedUrl}
          className="absolute inset-0 w-full h-full z-10"
          allowFullScreen
          allow="autoplay"
        ></iframe>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={imgSrc}
            alt="Clip Thumbnail"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300 z-0" 
            onError={(e) => {
              if (!thumbnail && !retried.current) {
                retried.current = true;
                setImgSrc(urlModern);
              } else {
                e.currentTarget.style.display = 'none';
              }
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="bg-primary text-black p-4 rounded-full transform group-hover:scale-110 transition-transform duration-200 shadow-lg border-2 border-black">
              <Play fill="currentColor" size={32} />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-[10px] font-pixel text-white border border-gray-600 pointer-events-none z-20">
            LOAD CLIP
          </div>
        </>
      )}
    </div>
  );
}