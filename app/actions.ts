'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getTwitchClipData } from '@/lib/twitch'

// --- AÑADIR CLIP ---
export async function addClip(formData: FormData) {
  const url = formData.get('url') as string
  const userTitle = formData.get('title') as string // Título del usuario
  const participantId = formData.get('participantId') as string
  const password = formData.get('password') as string

  // 1. SEGURIDAD
  const isCommunity = password === process.env.COMMUNITY_PASSWORD;
  const isAdmin = password === process.env.ADMIN_PASSWORD;

  if (!isCommunity && !isAdmin) {
    return { success: false, message: 'CONTRASEÑA INCORRECTA' }
  }

  if (!url || !userTitle || !participantId) {
    return { success: false, message: 'FALTAN DATOS' }
  }
  // 2. PARSEO URL
  let twitchId = ''
  try {
      twitchId = url.split('/clip/')[1].split('?')[0].split('&')[0]
  } catch (e) {
    return { success: false, message: 'URL DE TWITCH NO VÁLIDA' }
  }

  // 3. ANTI-DUPLICADOS
  const existing = await prisma.clip.findFirst({ where: { twitchId } })
  if (existing) return { success: false, message: '¡ESTE CLIP YA EXISTE!' }

  // 4. CONSULTAR TWITCH (Validar y Foto)
  const twitchData = await getTwitchClipData(twitchId);
  if (!twitchData) {
    return { success: false, message: 'CLIP NO ENCONTRADO EN TWITCH' }
  }

  // 5. GUARDAR
  try {
    await prisma.clip.create({
      data: {
        twitchId: twitchId,
        title: userTitle, // Mantenemos tu título
        url: twitchData.url,     
        thumbnail: twitchData.thumbnail_url, // Foto HD
        participantId: participantId
      }
    })
  } catch (error) {
    return { success: false, message: 'ERROR AL GUARDAR EN BD' }
  }

  revalidatePath(`/${participantId}`)
  return { success: true }
}

// --- BORRAR CLIP ---
export async function deleteClip(clipId: string, password: string) {
  if (password !== process.env.ADMIN_PASSWORD) {
    return { success: false, message: 'ACCESO DENEGADO: SOLO ADMIN' }
  }
  try {
    await prisma.clip.deleteMany({ where: { twitchId: clipId } })
    revalidatePath('/') 
    return { success: true }
  } catch (error) {
    return { success: false, message: 'ERROR AL BORRAR' }
  }
}