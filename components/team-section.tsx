import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users } from "lucide-react"

const teamMembers = [
  {
    name: "Lezama Vera, Emerson",
    role: "Líder del Proyecto",
    initials: "EL",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oNKCL2N7yCQ0vM7FkuhnhhDxRS47T3.png", // Avatar con lentes
  },
  {
    name: "Valeriano Benites, Juan",
    role: "Desarrollador",
    initials: "JV",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vgGE5hRdZ3fZrIxaaIIu0veS1jTthT.png", // Avatar con lentes redondos azules
  },
  {
    name: "Antón Figueroa, Raúl Santiago",
    role: "Desarrollador",
    initials: "RA",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NGxtqqRf8w58xlxapECRRrwR3fzs8z.png", // Avatar moreno
  },
  {
    name: "Chavez Acevedo, Sebastian",
    role: "Desarrollador",
    initials: "SC",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2OMOOUyA7sGE77eSnJ59LX7xdrV5rX.png", // Avatar con lentes oscuros
  },
]

export function TeamSection() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Users className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance">Nuestro Equipo</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Conoce al equipo detrás de Pagafon, comprometidos en ayudarte a gestionar tus recordatorios de pago.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card key={index} className="border-border/50 transition-all hover:shadow-lg hover:border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-white text-2xl font-bold">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <h3 className="mb-1 text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
