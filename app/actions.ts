'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- FUNCIÓN 1: AÑADIR CLIP (Con seguridad + Anti-Duplicados) ---
export async function addClip(formData: FormData) {
  const url = formData.get('url') as string
  const title = formData.get('title') as string
  const participantId = formData.get('participantId') as string
  const password = formData.get('password') as string

  // 1. SEGURIDAD: COMUNIDAD O ADMIN
  const isCommunity = password === process.env.COMMUNITY_PASSWORD;
  const isAdmin = password === process.env.ADMIN_PASSWORD;

  if (!isCommunity && !isAdmin) {
    return { success: false, message: 'CONTRASEÑA INCORRECTA' }
  }

  if (!url || !title || !participantId) {
    return { success: false, message: 'FALTAN DATOS' }
  }

  // 2. PARSEO ROBUSTO DE URL (Soporta todos los formatos)
  let twitchId = ''
  try {
      twitchId = url.split('/clip/')[1].split('?')[0].split('&')[0]
    
  } catch (e) {
    return { success: false, message: 'URL DE TWITCH NO VÁLIDA' }
  }

  // 3. ANTI-DUPLICADOS (La magia nueva)
  // Preguntamos a la BD si este ID ya existe
  const existingClip = await prisma.clip.findFirst({
    where: {
      twitchId: twitchId
    }
  })

  if (existingClip) {
    return { success: false, message: '¡ESTE CLIP YA ESTÁ SUBIDO! Es posible que salga en otro POV' }
  }

  // 4. GUARDAR EN BASE DE DATOS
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

// --- FUNCIÓN 2: BORRAR CLIP (Solo Admin) ---
export async function deleteClip(clipId: string, password: string) {
  // 1. SEGURIDAD: SOLO ADMIN
  if (password !== process.env.ADMIN_PASSWORD) {
    return { success: false, message: 'ACCESO DENEGADO: SOLO ADMIN' }
  }

  try {
    // 2. BORRAR DE LA BASE DE DATOS
    await prisma.clip.deleteMany({
      where: {
        twitchId: clipId
      }
    })
    
    // 3. REFRESCAR TODO (Para que desaparezca de la home también)
    revalidatePath('/') 
    return { success: true }
    
  } catch (error) {
    console.error(error)
    return { success: false, message: 'ERROR AL BORRAR' }
  }
}