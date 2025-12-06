'use server'

import { PrismaClient } from '@prisma/client'
import { revalidatePath } from 'next/cache'

const prisma = new PrismaClient()

export async function addClip(formData: FormData) {
  const url = formData.get('url') as string
  const title = formData.get('title') as string
  const participantId = formData.get('participantId') as string

  if (!url || !title || !participantId) return

  // --- LÓGICA DE RECORTE (PARSEO) ---
  // Detectamos si es formato 'twitch.tv/.../clip/' o 'clips.twitch.tv/'
  let twitchId = ''
  
  try {
    if (url.includes('/clip/')) {
      // Caso: https://www.twitch.tv/illojuan/clip/ESTE-ES-EL-ID?filter...
      twitchId = url.split('/clip/')[1].split('?')[0].split('&')[0]
    } else if (url.includes('clips.twitch.tv/')) {
      // Caso: https://clips.twitch.tv/ESTE-ES-EL-ID
      twitchId = url.split('clips.twitch.tv/')[1].split('?')[0].split('&')[0]
    } else {
      // Por si el usuario mete el ID directamente
      twitchId = url.trim()
    }
  } catch (e) {
    console.error("No se pudo extraer el ID de la URL")
    return
  }

  // Guardamos en la Base de Datos
  await prisma.clip.create({
    data: {
      twitchId: twitchId,
      title: title,
      url: url,
      participantId: participantId
    }
  })

  // Refrescamos la pantalla para que salga al instante
  revalidatePath(`/${participantId}`)
}