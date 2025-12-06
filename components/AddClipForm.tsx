'use client'

import { useState } from 'react'
import { addClip } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Save, X } from 'lucide-react'

export default function AddClipButton({ participantId }: { participantId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)}
        className="w-full border-2 border-dashed border-gray-700 bg-transparent hover:bg-gray-900 text-gray-400 hover:text-white font-pixel text-xs py-8 mb-6"
      >
        <Plus className="mr-2 h-4 w-4" /> AÑADIR CLIP DE LA COMUNIDAD
      </Button>
    )
  }

  return (
    <div className="bg-gray-900 border-2 border-primary p-4 mb-6 animate-in fade-in zoom-in duration-200">
      <form action={async (formData) => {
        setIsSaving(true)
        await addClip(formData) // Llamamos a la lógica del Paso 1
        setIsSaving(false)
        setIsOpen(false)
      }} className="space-y-3">
        
        {/* Input oculto para saber a quién pertenece el clip */}
        <input type="hidden" name="participantId" value={participantId} />
        
        <div>
          <label className="text-[10px] font-mono text-gray-400">TÍTULO DEL CLIP</label>
          <Input name="title" placeholder="Ej: Momentazo..." className="bg-black border-gray-700 text-white font-sans" required />
        </div>
        
        <div>
          <label className="text-[10px] font-mono text-gray-400">URL (LINK) DE TWITCH</label>
          <Input name="url" placeholder="Pega aquí el enlace..." className="bg-black border-gray-700 text-white font-sans" required />
        </div>

        <div className="flex gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="flex-1 text-xs">
            <X className="w-4 h-4 mr-2" /> CANCELAR
          </Button>
          <Button type="submit" disabled={isSaving} className="flex-1 bg-primary text-black hover:bg-white text-xs font-bold">
            <Save className="w-4 h-4 mr-2" /> {isSaving ? 'GUARDANDO...' : 'GUARDAR CLIP'}
          </Button>
        </div>
      </form>
    </div>
  )
}