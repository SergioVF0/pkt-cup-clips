'use server'

// IMPORTANTE: Importamos desde 'lib' para evitar el error de "exporting objects"
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- FUNCIÓN 1: AÑADIR CLIP ---
export async function addClip(formData: FormData) {
  const url = formData.get('url') as string
  const title = formData.get('title') as string
  const participantId = formData.get('participantId') as string
  const password = formData.get('password') as string

  const isCommunity = password === process.env.COMMUNITY_PASSWORD;
  const isAdmin = password === process.env.ADMIN_PASSWORD;

  // 1. VERIFICACIÓN DE SEGURIDAD
  if (!isCommunity && !isAdmin) {
    return { success: false, message: 'CONTRASEÑA INCORRECTA' }
  }

  if (!url || !title || !participantId) {
    return { success: false, message: 'FALTAN DATOS' }
  }

  // --- LÓGICA DE RECORTE DE URL ---
  let twitchId = ''
  try {
    if (url.includes('/clip/')) {
      twitchId = url.split('/clip/')[1].split('?')[0].split('&')[0]
    } else if (url.includes('clips.twitch.tv/')) {
      twitchId = url.split('clips.twitch.tv/')[1].split('?')[0].split('&')[0]
    } else {
      twitchId = url.trim()
    }
  } catch (e) {
    return { success: false, message: 'URL DE TWITCH NO VÁLIDA' }
  }

  // 2. GUARDAR EN BASE DE DATOS
  try {
    await prisma.clip.create({
      data: {
        twitchId: twitchId,
        title: title,
        url: url,
        participantId: participantId
      }
    })
  } catch (error) {
    return { success: false, message: 'ERROR AL GUARDAR EN BD' }
  }

  // Refrescamos la página del participante
  revalidatePath(`/${participantId}`)
  
  return { success: true }
}

// --- FUNCIÓN 2: BORRAR CLIP ---
export async function deleteClip(clipId: string, password: string) {
  // 1. VERIFICACIÓN DE SEGURIDAD
  if (password !== process.env.ADMIN_PASSWORD) {
    return { success: false, message: 'ACCESO DENEGADO: SOLO ADMIN' }
  }

  try {
    // 2. BORRAR DE LA BASE DE DATOS
    // Usamos deleteMany porque estamos borrando por 'twitchId' (que es lo que tenemos en el frontend)
    // y deleteMany es más seguro si el campo no está marcado como @unique en el schema.
    await prisma.clip.deleteMany({
      where: {
        twitchId: clipId
      }
    })
    
    // 3. REFRESCAR TODO
    revalidatePath('/') 
    return { success: true }
    
  } catch (error) {
    console.error(error)
    return { success: false, message: 'ERROR AL BORRAR' }
  }
}