export interface Project {
  id: number | string
  title: string
  description: string
  goal: number
  raised: number
  daysLeft: number
  category: string
  imageSearchTerm: string
  imageUrl?: string
  imageCredit?: string
  backers?: number
}
