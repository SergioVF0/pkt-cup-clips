import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getTwitchClipData } from '@/lib/twitch';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get('password') !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Acceso Denegado' }, { status: 401 });
  }

  const clipsToFix = await prisma.clip.findMany({
    where: { OR: [{ thumbnail: null }, { thumbnail: '' }] }
  });

  const results = [];
  for (const clip of clipsToFix) {
    const twitchData = await getTwitchClipData(clip.twitchId);
    if (twitchData) {
      await prisma.clip.update({
        where: { id: clip.id },
        data: { thumbnail: twitchData.thumbnail_url }
      });
      results.push(`✅ ${clip.title}`);
    } else {
      results.push(`❌ No encontrado: ${clip.title}`);
    }
  }

  return NextResponse.json({ message: 'Proceso terminado', detalles: results });
}