// src/components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Фон изображение */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',  // положи изображение в /public/hero-bg.jpg (космос как в шаблоне)
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Оверлей для затемнения */}
      <div className="absolute inset-0 bg-[#0a0a0a]/80 z-10" />

      <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-[#ededed] mb-4 uppercase tracking-wider">
          Elevate your vision. Ignite tomorrow&apos;s innovation.
        </h1>
        <p className="text-xl text-[#cccccc] mb-12 max-w-2xl mx-auto">
          Crafting Digital Excellence for a Future Beyond Imagination.
        </p>
        <button className="bg-[#00C2C2] text-[#0a0a0a] font-semibold px-8 py-4 rounded-md hover:bg-[#00C2C2]/80 transition uppercase tracking-wide">
          Get a Free Quote
        </button>
      </div>

      {/* Скролл вниз */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <span className="text-[#ededed] text-sm">Scroll</span>
      </div>
    </section>
  )
}