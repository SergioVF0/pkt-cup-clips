'use client'

import { deleteClip } from '@/app/actions'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function DeleteButton({ clipId }: { clipId: string }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    // Pedimos la contraseña con una alerta nativa del navegador
    const password = window.prompt("⚠️ WAIT A MINUTE ⚠️\nNoppers: Introduce la contraseña.")

    if (!password) return // Si cancela, no hacemos nada

    setIsDeleting(true)
    
    const result = await deleteClip(clipId, password)

    if (!result.success) {
      alert(result.message) // Mostramos error si la contraseña está mal
    }
    
    setIsDeleting(false)
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-500/10 transition-colors rounded-sm"
      title="Borrar Clip (Solo Admin)"
    >
      {isDeleting ? (
        <span className="animate-spin">⏳</span>
      ) : (
        <Trash2 size={14} />
      )}
    </button>
  )
}