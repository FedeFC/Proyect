export interface Plan {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  popular: boolean
  category: "muro-libre" | "clases"
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  image?: string
  description?: string
}

export interface ClassSchedule {
  day: string
  time: string
  shift: "morning" | "afternoon"
}

export interface DashboardStats {
  totalRevenue: number
  totalPlans: number
  totalProducts: number
  totalClasses: number
  recentOrders: number
}
