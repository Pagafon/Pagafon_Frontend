import { Bell, Calendar, Smartphone, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Bell,
    title: "Notificaciones de Deudas",
    description: "Recibe alertas y recordatorios sobre tus deudas pendientes directamente en tu dispositivo.",
  },
  {
    icon: Calendar,
    title: "Calendario de Fechas",
    description: "Inserta y visualiza las fechas de vencimiento de tus pagos en un calendario simple.",
  },
  {
    icon: Smartphone,
    title: "Interfaz Intuitiva",
    description: "Diseño simple y moderno que hace la gestión de recordatorios más fácil que nunca.",
  },
  {
    icon: Users,
    title: "Fácil de Usar",
    description: "Aplicación ligera y práctica para mantener tus recordatorios de pago organizados.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance">
            Funcionalidades de Pagafon
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Pagafon te ayuda a recordar tus fechas de pago importantes con notificaciones simples y efectivas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 transition-all hover:shadow-lg hover:border-primary/20">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
