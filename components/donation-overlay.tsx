"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import confetti from "canvas-confetti"
import { DonationSchema, type DonationFormData } from "@/lib/schemas"
import { useProjects } from "@/contexts/projects-context"
import { toast } from "sonner"

interface DonationOverlayProps {
  isOpen: boolean
  onClose: () => void
  projectTitle: string
  projectId: string | number
}

export function DonationOverlay({ isOpen, onClose, projectTitle, projectId }: DonationOverlayProps) {
  const [step, setStep] = useState(1)
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [paymentMethod, setPaymentMethod] = useState<"check" | "credit" | null>(null)
  const { addDonation } = useProjects()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<DonationFormData>({
    resolver: zodResolver(DonationSchema),
  })

  const amount = watch("amount")

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const handlePreviousStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const onSubmit = async (data: DonationFormData) => {
    if (!paymentMethod) {
      toast.error("Por favor selecciona un método de pago")
      return
    }

    try {
      // Add donation to project
      addDonation(projectId, data.amount)

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })

      toast.success(`¡Gracias por tu donación de $${data.amount}!`)

      // Reset form
      reset()
      setStep(1)
      setIsAnonymous(true)
      setPaymentMethod(null)
      onClose()
    } catch (error) {
      console.error("Error processing donation:", error)
      toast.error("Error al procesar la donación")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Apoya {projectTitle}</DialogTitle>
          <DialogDescription>Elige tu cantidad de donación y método de pago para apoyar este proyecto.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Cantidad de Donación</Label>
                <Input
                  id="amount"
                  placeholder="Ingresa cantidad"
                  type="number"
                  min="1"
                  step="0.01"
                  {...register("amount", { valueAsNumber: true })}
                />
                {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Mensaje (Opcional)</Label>
                <Textarea
                  id="message"
                  placeholder="Dejá un mensaje con tu donación"
                  {...register("message")}
                />
                {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
              </div>
              <Button onClick={handleNextStep} className="w-full" type="button">
                Siguiente
              </Button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Tipo de Donación</Label>
                <div className="flex space-x-4">
                  <Button
                    type="button"
                    variant={isAnonymous ? "default" : "outline"}
                    onClick={() => setIsAnonymous(true)}
                    className="flex-1"
                  >
                    Anónimo
                  </Button>
                  <Button
                    type="button"
                    variant={!isAnonymous ? "default" : "outline"}
                    onClick={() => setIsAnonymous(false)}
                    className="flex-1"
                  >
                    Con Nombre
                  </Button>
                </div>
              </div>
              <div className="flex justify-between">
                <Button onClick={handlePreviousStep} variant="outline" type="button">
                  Atrás
                </Button>
                <Button onClick={handleNextStep} type="button">
                  Siguiente
                </Button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Selecciona Método de Pago</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    type="button"
                    variant={paymentMethod === "check" ? "default" : "outline"}
                    className="flex items-center justify-center p-4 h-16"
                    onClick={() => setPaymentMethod("check")}
                  >
                    Transferencia
                  </Button>
                  <Button
                    type="button"
                    variant={paymentMethod === "credit" ? "default" : "outline"}
                    className="flex items-center justify-center p-4 h-16"
                    onClick={() => setPaymentMethod("credit")}
                  >
                    Tarjeta de Crédito
                  </Button>
                </div>
              </div>
              <div className="flex justify-between">
                <Button onClick={handlePreviousStep} variant="outline" type="button">
                  Atrás
                </Button>
                <Button type="submit" disabled={!paymentMethod}>
                  Donar ${amount || 0}
                </Button>
              </div>
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
