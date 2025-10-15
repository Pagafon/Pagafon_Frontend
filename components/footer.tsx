export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo-pagafon.png" alt="Pagafon" className="h-10 w-10" />
              <span className="text-xl font-bold">Pagafon</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tu asistente inteligente para gestionar deudas y mantener tus pagos al día.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Producto</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#features" className="hover:text-primary transition-colors">
                  Características
                </a>
              </li>
              <li>
                <a href="#download" className="hover:text-primary transition-colors">
                  Descargar
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-primary transition-colors">
                  Equipo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Soporte</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Centro de ayuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Términos de uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Licencia
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Pagafon. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
