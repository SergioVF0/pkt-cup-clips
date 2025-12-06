import Image from 'next/image';
import { participants } from '@/data/participants';
import { prisma } from '@/lib/prisma'; 
import ParticipantGrid from '@/components/ParticipantGrid'; // <--- Importamos el componente nuevo

// 1. DEFINIMOS EL TIPO (Para que el linter esté feliz)
interface ClipCount {
  participantId: string;
  _count: {
    _all: number;
  };
}

export default async function Home() {
  
  // 1. CONSULTA BD (Igual que antes)
// 2. USAMOS EL TIPO CORRECTO
  let dbCounts: ClipCount[] = [];

  const result = await prisma.clip.groupBy({
      by: ['participantId'],
      _count: {
        _all: true,
      },
    });

  dbCounts = result as ClipCount[];

  // 2. PREPARAR DATOS PARA EL CLIENTE
  // Creamos un array limpio con solo lo necesario para pintar y filtrar
  const preparedData = participants.map((p) => {
    const staticCount = p.clips.length;
    const dbCountObj = dbCounts.find((c) => c.participantId === p.id);
    const dbCount = dbCountObj ? dbCountObj._count._all : 0;
    
    return {
      id: p.id,
      name: p.name,
      partner: p.partner,
      avatarUrl: p.avatarUrl,
      totalClips: staticCount + dbCount
    };
  });

  return (
    <main className="min-h-screen bg-[#0f0f13] text-white p-4 md:p-8 selection:bg-primary selection:text-black">
      
      {/* HEADER BANNER */}
      <header className="mb-8 flex justify-center pt-6 px-4">
        <div className="relative w-full max-w-4xl transition-transform hover:scale-[1.01] duration-500">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-none blur-md -z-10" />
          <Image
            src="/images/banner.webp"
            alt="Pokémon Twitch Cup 4 Banner"
            width={1000}
            height={500}
            priority
            className="w-full h-auto object-contain border-4 border-gray-800 shadow-retro"
          />
        </div>
      </header>

      {/* AHORA EL GRID ES UN COMPONENTE CLIENTE CON BUSCADOR */}
      <ParticipantGrid initialData={preparedData} />

    </main>
  );
}