'use client'

import { useState } from 'react'
import { addClip } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Save, X, Lock, AlertCircle } from 'lucide-react' // <--- AÑADIDO AlertCircle

export default function AddClipButton({ participantId }: { participantId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('') // <--- ESTADO PARA EL ERROR

  if (!isOpen) {
    return (
      <Button 
        onClick={() => {
          setIsOpen(true)
          setErrorMessage('') // Limpiamos errores al abrir
        }}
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
        setErrorMessage('') // Limpiamos error anterior
        
        // Llamamos a la server action y esperamos la respuesta
        const result = await addClip(formData)
        
        setIsSaving(false)

        // Comprobamos la respuesta del servidor
        if (result?.success) {
          setIsOpen(false) // Si todo bien, cerramos
        } else {
          // Si falló (contraseña mal), mostramos el mensaje y NO cerramos
          setErrorMessage(result?.message || 'Error desconocido')
        }
      }} className="space-y-3">
        
        <input type="hidden" name="participantId" value={participantId} />
        
        <div>
          <label className="text-[10px] font-mono text-gray-400">TÍTULO DEL CLIP</label>
          <Input 
            name="title" 
            placeholder="Ej: Nah, eres increible..." 
            className="bg-black border-gray-700 text-white font-sans focus:border-white" 
            required 
            onChange={() => setErrorMessage('')} // Borrar error si el usuario escribe
          />
        </div>
        
        <div>
          <label className="text-[10px] font-mono text-gray-400">URL (LINK) DE TWITCH</label>
          <Input 
            name="url" 
            placeholder="Ej: https://www.twitch.tv/peereira7/clip/ImpartialNaiveBottlePoooound-putZRxTQZl0pCeBp" 
            className="bg-black border-gray-700 text-white font-sans focus:border-white" 
            required 
            onChange={() => setErrorMessage('')}
          />
        </div>

        <div>
          <label className="text-[10px] font-mono text-primary flex items-center gap-1">
            <Lock size={10} /> CONTRASEÑA (Solo pueden añadir los mods/editores de los canales)
          </label>
          <Input 
            name="password" 
            type="password" 
            placeholder="Introduce la clave secreta..." 
            className={`bg-gray-800 border-gray-700 text-white font-sans focus:border-primary ${errorMessage ? 'border-red-500 animate-pulse' : ''}`} 
            required 
            onChange={() => setErrorMessage('')}
          />
        </div>

        {/* --- AQUÍ MOSTRAMOS EL MENSAJE DE ERROR --- */}
        {errorMessage && (
          <div className="flex items-center gap-2 text-red-500 text-[10px] font-mono bg-red-950/30 p-2 border border-red-900">
            <AlertCircle size={12} />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="flex-1 bg-primary text-white hover:bg-white hover:text-black text-xs">
            <X className="w-4 h-4 mr-2" /> CANCELAR
          </Button>
          <Button type="submit" disabled={isSaving} className="flex-1 bg-primary text-white hover:bg-white hover:text-black text-xs">
            <Save className="w-4 h-4 mr-2" /> {isSaving ? 'VALIDANDO...' : 'GUARDAR CLIP'}
          </Button>
        </div>
      </form>
    </div>
  )
}