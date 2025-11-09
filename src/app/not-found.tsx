// src/app/not-found.tsx
import Link from 'next/link';
import NotFound404Icon from '@/components/icons/NotFoundIcon';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0F0F0F] text-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl text-center space-y-8">

        {/* Иконка 404 */}
        <div className="animate-bounce">
          <NotFound404Icon className="mx-auto w-32 h-32 text-[#00C2C2] drop-shadow-xl" />
        </div>

        

        {/* Подпись */}
        <p className="text-[#cccccc] text-lg sm:text-xl leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        {/* Кнопка */}
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] 
                     text-black font-bold px-8 py-4 rounded-lg 
                     hover:shadow-2xl hover:shadow-[#00C2C2]/40 
                     transition-all duration-300 transform hover:scale-105 
                     uppercase tracking-widest text-sm"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}