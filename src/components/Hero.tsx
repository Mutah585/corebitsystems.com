// src/components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Фон картинка */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Оверлей */}
      <div className="absolute inset-0 bg-[#0a0a0a]/70 z-10" />

      {/* Контент */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center h-full 
                      justify-start pt-24 md:justify-center md:pt-0">
        {/* Главный заголовок */}
        <h1 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-black mb-6 uppercase tracking-wider leading-tight">
          <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
            We build what your clients use
          </span>
        </h1>

        {/* Подзаголовок */}
        <p className="text-base sm:text-lg md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-snug">
          <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
            Websites and mobile apps for real businesses.
          </span>
        </p>
      </div>

      {/* Scroll индикатор */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <div className="text-[#00C2C2] text-3xl font-bold animate-bounce">↓</div>
        <span className="text-[#cccccc] text-xs mt-4 animate-pulse">Scroll</span>
      </div>
    </section>
  )
}