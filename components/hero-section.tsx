import { Button } from "@/components/ui/button"
import { Download, Calendar, Bell } from "lucide-react"
import { PhoneMockup } from "./phone-mockup"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/30 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <img
                src="/logo-pagafon.png"
                alt="Pagafon Logo"
                className="h-16 w-16 md:h-20 md:w-20 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
              />
              <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Pagafon
              </h1>
            </div>

            <p className="text-xl leading-relaxed text-foreground/90 md:text-2xl text-pretty">
              Recibe notificaciones inteligentes sobre tus deudas pendientes. Mantén el control de tus pagos de manera
              simple y efectiva.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 text-lg px-8 shadow-lg shadow-primary/50 transition-all hover:shadow-primary/70 hover:scale-105"
                asChild
              >
                <a href="#download">
                  <Download className="mr-2 h-5 w-5" />
                  Descargar APK
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 bg-card/50 hover:bg-primary/10 hover:border-primary text-lg px-8 backdrop-blur-sm transition-all hover:scale-105"
                asChild
              >
                <a href="#features">Ver características</a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-foreground/80 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <Bell className="h-5 w-5 text-primary" />
                <span>Notificaciones inteligentes</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/80 bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
                <Calendar className="h-5 w-5 text-accent" />
                <span>Calendario de pagos</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <PhoneMockup
              imageUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rt2Txx5rdDMpTtJNxdSyNCIpamGkvZ.png"
              alt="Pagafon App"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
