// src/components/About.tsx
import Image from "next/image"

export default function About() {
  return (
    <section 
      className="bg-[#0a0a0a] text-[#ededed] py-20 px-6 min-h-screen"
      itemScope 
      itemType="https://schema.org/Organization"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 h-full">
        
        {/* Текстовая часть */}
        <div className="md:w-1/2">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6" 
            itemProp="name"
          >
            WHO WE ARE
          </h2>
          <p 
            className="text-[#cccccc] text-base sm:text-lg leading-relaxed" 
            itemProp="description"
          >
            Corebit Systems is an international IT company specializing in building, supporting, 
            and administering websites and applications. We ensure stability, security, and 
            continuous growth of digital solutions for businesses worldwide. Our mission is to 
            be a trusted technology partner, helping companies expand, scale, and succeed in 
            global markets.
          </p>
        </div>

        {/* Фото команды */}
        <div className="md:w-1/2">
          <Image 
            src="/team-photo.jpg" 
            alt="Corebit Systems Team" 
            width={800} 
            height={600} 
            className="w-full h-64 md:h-full object-cover rounded-lg"
            itemProp="image"
          />
        </div>
      </div>
    </section>
  )
}