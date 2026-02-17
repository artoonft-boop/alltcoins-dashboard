import { z } from "zod"

export const ProjectSchema = z.object({
  title: z
    .string()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(100, "El título no puede exceder 100 caracteres"),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(2000, "La descripción no puede exceder 2000 caracteres"),
  goal: z
    .number()
    .min(100, "La meta debe ser de al menos $100")
    .max(1000000, "La meta no puede exceder $1,000,000"),
  category: z
    .string()
    .min(1, "Selecciona una categoría"),
  daysLeft: z
    .number()
    .min(1, "Al menos 1 día")
    .max(365, "Máximo 365 días"),
  imageSearchTerm: z
    .string()
    .min(2, "El término de búsqueda debe tener al menos 2 caracteres")
    .max(100, "El término de búsqueda no puede exceder 100 caracteres"),
})

export const DonationSchema = z.object({
  amount: z
    .number()
    .min(1, "La donación debe ser de al menos $1")
    .max(100000, "La donación no puede exceder $100,000")
    .positive("La cantidad debe ser positiva"),
  message: z
    .string()
    .max(500, "El mensaje no puede exceder 500 caracteres")
    .optional(),
})

export const CommentSchema = z.object({
  text: z
    .string()
    .min(1, "El comentario no puede estar vacío")
    .max(500, "El comentario no puede exceder 500 caracteres"),
})

export const UpdateProjectSchema = z.object({
  title: z
    .string()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(100, "El título no puede exceder 100 caracteres")
    .optional(),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(2000, "La descripción no puede exceder 2000 caracteres")
    .optional(),
  goal: z
    .number()
    .min(100, "La meta debe ser de al menos $100")
    .max(1000000, "La meta no puede exceder $1,000,000")
    .optional(),
})

export type ProjectFormData = z.infer<typeof ProjectSchema>
export type DonationFormData = z.infer<typeof DonationSchema>
export type CommentFormData = z.infer<typeof CommentSchema>
export type UpdateProjectFormData = z.infer<typeof UpdateProjectSchema>
