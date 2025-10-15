import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Smartphone, CheckCircle2, Shield } from "lucide-react"
import { PhoneMockup } from "./phone-mockup"

export function DownloadSection() {
  return (
    <section id="download" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/10 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Descarga Pagafon ahora
            </h2>
            <p className="text-lg text-foreground/80 text-pretty">
              Comienza a gestionar tus deudas de manera inteligente. Descarga la aplicación e instálala en tu
              dispositivo Android.
            </p>
          </div>

          <Card className="overflow-hidden border-primary/30 bg-card/80 backdrop-blur-xl shadow-2xl shadow-primary/20">
            <CardContent className="p-8 md:p-12">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 px-4 py-2 text-sm text-primary font-medium">
                    <Smartphone className="h-4 w-4" />
                    <span>Versión 1.0.0</span>
                  </div>

                  <h3 className="text-2xl font-bold md:text-3xl">Instalación rápida y sencilla</h3>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">Compatible con Android 6.0 o superior</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">Tamaño de descarga: ~15 MB</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">Instalación sin conexión a internet</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">Aplicación segura y confiable</span>
                    </li>
                  </ul>

                  <a href="/Pagafon.apk" download>
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 text-lg sm:w-auto shadow-lg shadow-primary/50 transition-all hover:shadow-primary/70 hover:scale-105"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Descargar Pagafon.apk
                    </Button>
                  </a>
                </div>

                <div className="relative flex justify-center scale-90 lg:scale-100">
                  <PhoneMockup
                    imageUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rt2Txx5rdDMpTtJNxdSyNCIpamGkvZ.png"
                    alt="Pagafon en Android"
                  />
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-6 backdrop-blur-sm">
                <h4 className="mb-3 font-semibold flex items-center gap-2 text-primary">
                  <Download className="h-5 w-5" />
                  Instrucciones de instalación:
                </h4>
                <ol className="space-y-2 text-sm text-foreground/80">
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">1.</span>
                    <span>Descarga el archivo Pagafon.apk en tu dispositivo Android</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">2.</span>
                    <span>Habilita la instalación de aplicaciones de fuentes desconocidas en Configuración</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">3.</span>
                    <span>Abre el archivo descargado y sigue las instrucciones en pantalla</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">4.</span>
                    <span>Listo! Abre Pagafon y comienza a gestionar tus pagos</span>
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
