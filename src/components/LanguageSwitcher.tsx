/// src/components/LanguageSwitcher.tsx
'use client';
import { usePathname } from 'next/navigation'; // Убрали useRouter
import { languages, Locale } from '@/lib/i18n';
import { useState } from 'react';

export default function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname(); // Оставляем только usePathname
  const [isOpen, setIsOpen] = useState(false);

  const changeLanguage = (lang: Locale) => {
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
    const newPath = pathname.replace(`/${currentLang}`, `/${lang}`);
    // Используем window.location.href вместо router.push
    window.location.href = newPath;
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#00C2C2]/10 backdrop-blur-md border border-[#00C2C2]/30 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-[#00C2C2]/20 transition"
      >
        {languages[currentLang]}
        <svg
          className={`w-4 h-4 transition ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute bottom-14 right-0 bg-[#1a1a1a] border border-[#333] rounded-lg shadow-xl p-2 min-w-[180px] max-h-64 overflow-y-auto">
          {Object.entries(languages).map(([code, name]) => (
            <button
              key={code}
              onClick={() => changeLanguage(code as Locale)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition ${
                code === currentLang
                  ? 'bg-[#00C2C2]/20 text-[#00C2C2] font-medium'
                  : 'text-[#cccccc] hover:bg-white/5'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
