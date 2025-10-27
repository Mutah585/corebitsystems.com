'use client'
import { useEffect, useRef, useState } from 'react'

export default function StaticBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    const playVideo = async () => {
      if (videoRef.current && !isMobile) {
        try {
          await videoRef.current.play()
        } catch (error) {
          setTimeout(() => {
            videoRef.current?.play().catch(e => console.log('Video play failed:', e))
          }, 1000)
        }
      }
    }

    playVideo()

    return () => {
      window.removeEventListener('resize', checkMobile)
    }
  }, [isMobile])

  return (
    <div className="fixed inset-0 -z-10" style={{ zIndex: -1 }}>
      {/* Видео БЕЗ параллакса */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover hidden md:block"
      >
        <source src="/videos/background.mp4" type="video/mp4" />
      </video>
      
      {/* Изображение для мобильных БЕЗ параллакса */}
      <div 
        className="block md:hidden fixed inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="fixed inset-0 bg-black/40 md:bg-black/50"></div>
    </div>
  )
}