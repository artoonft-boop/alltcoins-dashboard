"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImageSearch } from "@/components/image-search"
import Image from "next/image"
import confetti from "canvas-confetti"
import { X } from "lucide-react"
import { useProjects } from "@/contexts/projects-context"
import { ProjectSchema, type ProjectFormData } from "@/lib/schemas"
import { toast } from "sonner"

interface StartProjectOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const categories = ["Educación", "Comunidad", "Tecnología", "Medio Ambiente", "Artes y Cultura", "Bienestar"]

export function StartProjectOverlay({ isOpen, onClose }: StartProjectOverlayProps) {
  const [imageUrl, setImageUrl] = useState("")
  const [imageCredit, setImageCredit] = useState("")
  const [step, setStep] = useState(1)

  const { addProject } = useProjects()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(ProjectSchema),
  })

  const handleSelectImage = (url: string, credit: string) => {
    setImageUrl(url)
    setImageCredit(credit)
  }

  const handleRemoveImage = () => {
    setImageUrl("")
    setImageCredit("")
  }

  const handleNextStep = () => {
    if (step < 2) setStep(step + 1)
  }

  const handlePreviousStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const onSubmit = async (data: ProjectFormData) => {
    if (!imageUrl) {
      toast.error("Por favor selecciona una imagen para tu proyecto")
      return
    }

    try {
      const newProject = {
        id: `user-${Date.now()}`,
        ...data,
        raised: 0,
        goal: data.goal,
        imageUrl,
        imageCredit,
        daysLeft: 30,
        backers: 0,
      }

      addProject(newProject)

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })

      toast.success("¡Proyecto creado exitosamente!")

      reset()
      setImageUrl("")
      setImageCredit("")
      setStep(1)
      onClose()
    } catch (error) {
      console.error("Error creating project:", error)
      toast.error("Error al crear el proyecto")
    }
  }

  const daysLeft = watch("daysLeft")

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Crea un Nuevo Proyecto</DialogTitle>
          <DialogDescription>Completa los detalles abajo para crear tu proyecto de crowdfunding.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título del Proyecto</Label>
                <Input
                  id="title"
                  placeholder="Ingresa el título"
                  {...register("title")}
                />
                {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Ingresa la descripción del proyecto"
                  {...register("description")}
                />
                {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal">Meta de Financiamiento ($)</Label>
                <Input
                  id="goal"
                  placeholder="Ingresa la meta"
                  type="number"
                  min="100"
                  step="100"
                  {...register("goal", { valueAsNumber: true })}
                />
                {errors.goal && <p className="text-sm text-destructive">{errors.goal.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoría</Label>
                <Select onValueChange={(value) => register("category").onChange({ target: { value } })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="daysLeft">Duración (días)</Label>
                <Input
                  id="daysLeft"
                  type="number"
                  min="1"
                  max="365"
                  {...register("daysLeft", { valueAsNumber: true })}
                />
                {errors.daysLeft && <p className="text-sm text-destructive">{errors.daysLeft.message}</p>}
              </div>
              <Button onClick={handleNextStep} className="w-full" type="button">
                Siguiente: Selecciona una Imagen
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                {imageUrl ? (
                  <div className="relative rounded-md overflow-hidden aspect-video">
                    <Image src={imageUrl || "/placeholder.svg"} alt="Project" fill className="object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 h-8 w-8 rounded-full"
                      onClick={handleRemoveImage}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2">
                      {imageCredit}
                    </div>
                  </div>
                ) : (
                  <ImageSearch onSelectImage={handleSelectImage} />
                )}
              </div>

              <div className="flex justify-between">
                <Button onClick={handlePreviousStep} variant="outline" type="button">
                  Atrás
                </Button>
                <Button type="submit" disabled={!imageUrl}>
                  Crear Proyecto
                </Button>
              </div>
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
