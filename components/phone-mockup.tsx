interface PhoneMockupProps {
  imageUrl: string
  alt: string
}

export function PhoneMockup({ imageUrl, alt }: PhoneMockupProps) {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 blur-[120px] animate-pulse" />

      <div className="relative z-10">
        {/* Bezel del teléfono */}
        <div className="relative mx-auto w-[280px] md:w-[320px] rounded-[3rem] bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-3 shadow-2xl ring-1 ring-white/10">
          {/* Notch superior */}
          <div className="absolute left-1/2 top-3 z-20 h-6 w-32 -translate-x-1/2 rounded-full bg-black" />

          {/* Cámara */}
          <div className="absolute left-1/2 top-5 z-30 h-2 w-2 -translate-x-1/2 rounded-full bg-zinc-800 ring-2 ring-zinc-700" />

          {/* Pantalla */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-black">
            <img
              src={imageUrl || "/placeholder.svg"}
              alt={alt}
              className="h-[560px] w-full object-cover md:h-[640px]"
            />
          </div>

          {/* Botón de encendido */}
          <div className="absolute -right-1 top-32 h-16 w-1 rounded-l-full bg-zinc-700" />

          {/* Botones de volumen */}
          <div className="absolute -left-1 top-28 h-12 w-1 rounded-r-full bg-zinc-700" />
          <div className="absolute -left-1 top-44 h-12 w-1 rounded-r-full bg-zinc-700" />
        </div>
      </div>
    </div>
  )
}
