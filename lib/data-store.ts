import type { Plan, Product, ClassSchedule } from "./types"

// Simulación de base de datos en memoria (en producción usar una DB real)
let plans: Plan[] = [
  {
    id: "1",
    name: "Pase por el Día",
    price: "$15",
    description: "Perfecto para probar",
    features: ["Acceso completo al muro", "Alquiler de equipo incluido", "Válido por 1 día", "Acceso a vestuarios"],
    popular: false,
    category: "muro-libre",
  },
  {
    id: "2",
    name: "Pack de 4 Pases",
    price: "$50",
    description: "Ahorra $10",
    features: [
      "Acceso completo al muro",
      "Alquiler de equipo incluido",
      "4 visitas flexibles",
      "Válido por 2 meses",
      "Acceso a vestuarios",
    ],
    popular: false,
    category: "muro-libre",
  },
  {
    id: "3",
    name: "Pack de 8 Pases",
    price: "$90",
    description: "Ahorra $30",
    features: [
      "Acceso completo al muro",
      "Alquiler de equipo incluido",
      "8 visitas flexibles",
      "Válido por 3 meses",
      "Acceso a vestuarios",
      "10% descuento en tienda",
    ],
    popular: true,
    category: "muro-libre",
  },
  {
    id: "4",
    name: "Ingresos Ilimitados",
    price: "$120",
    description: "Por mes",
    features: [
      "Acceso ilimitado al muro",
      "Alquiler de equipo incluido",
      "Acceso prioritario",
      "Invita a 1 amigo gratis/mes",
      "20% descuento en tienda",
      "Acceso a eventos exclusivos",
    ],
    popular: false,
    category: "muro-libre",
  },
  {
    id: "5",
    name: "Clases de Entrenamiento",
    price: "$80",
    description: "Por mes (8 clases)",
    features: [
      "2 clases semanales",
      "Entrenador certificado",
      "Grupos reducidos (máx 6)",
      "Plan personalizado",
      "Acceso al muro en horarios de clase",
    ],
    popular: false,
    category: "clases",
  },
  {
    id: "6",
    name: "Escuelita para Niños",
    price: "$70",
    description: "Por mes (8 clases)",
    features: [
      "2 clases semanales",
      "Instructores especializados",
      "Grupos por edad (6-14 años)",
      "Enfoque lúdico y seguro",
      "Equipo adaptado incluido",
      "Certificado de progreso",
    ],
    popular: true,
    category: "clases",
  },
  {
    id: "7",
    name: "Clase Individual",
    price: "$35",
    description: "Por sesión (1 hora)",
    features: [
      "Atención personalizada 1 a 1",
      "Horario flexible",
      "Entrenador certificado",
      "Plan adaptado a tus objetivos",
      "Todos los niveles",
    ],
    popular: false,
    category: "clases",
  },
]

let products: Product[] = [
  {
    id: "p1",
    name: "Zapatillas de Escalada Pro",
    price: 120,
    category: "Calzado",
    stock: 15,
    description: "Zapatillas profesionales para escalada deportiva",
  },
  {
    id: "p2",
    name: "Arnés de Seguridad",
    price: 85,
    category: "Seguridad",
    stock: 20,
    description: "Arnés certificado para máxima seguridad",
  },
  {
    id: "p3",
    name: "Magnesio en Polvo 200g",
    price: 12,
    category: "Accesorios",
    stock: 50,
    description: "Magnesio de alta calidad para mejor agarre",
  },
]

let schedules: ClassSchedule[] = [
  { day: "Lunes", time: "10:30", shift: "morning" },
  { day: "Lunes", time: "12:00", shift: "morning" },
  { day: "Lunes", time: "16:00", shift: "afternoon" },
  { day: "Lunes", time: "18:00", shift: "afternoon" },
  { day: "Lunes", time: "20:00", shift: "afternoon" },
]

export const dataStore = {
  // Plans
  getPlans: () => plans,
  getPlan: (id: string) => plans.find((p) => p.id === id),
  addPlan: (plan: Plan) => {
    plans.push(plan)
    return plan
  },
  updatePlan: (id: string, updates: Partial<Plan>) => {
    const index = plans.findIndex((p) => p.id === id)
    if (index !== -1) {
      plans[index] = { ...plans[index], ...updates }
      return plans[index]
    }
    return null
  },
  deletePlan: (id: string) => {
    plans = plans.filter((p) => p.id !== id)
    return true
  },

  // Products
  getProducts: () => products,
  getProduct: (id: string) => products.find((p) => p.id === id),
  addProduct: (product: Product) => {
    products.push(product)
    return product
  },
  updateProduct: (id: string, updates: Partial<Product>) => {
    const index = products.findIndex((p) => p.id === id)
    if (index !== -1) {
      products[index] = { ...products[index], ...updates }
      return products[index]
    }
    return null
  },
  deleteProduct: (id: string) => {
    products = products.filter((p) => p.id !== id)
    return true
  },

  // Schedules
  getSchedules: () => schedules,
  addSchedule: (schedule: ClassSchedule) => {
    schedules.push(schedule)
    return schedule
  },
  deleteSchedule: (day: string, time: string, shift: string) => {
    schedules = schedules.filter((s) => !(s.day === day && s.time === time && s.shift === shift))
    return true
  },
}
