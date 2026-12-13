import React, { useState } from 'react';

export const BrandHeader: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="flex flex-col items-center text-center pt-2 pb-6 sm:pb-8">
      <div className="relative mb-5">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-[#2DD4BF]/14 blur-xl pointer-events-none"
        />
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-b from-[#5EEAD4]/80 via-[#2DD4BF]/45 to-[#2DD4BF]/15 shadow-[0_12px_36px_-10px_rgba(45,212,191,0.3)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-black flex items-center justify-center">
            {!logoError ? (
              <img
                src="/assets/more-beauty-logo.png"
                alt="Logotipo original de MORE BEAUTY"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-full h-full object-cover select-none"
              />
            ) : (
              <span className="font-display text-sm tracking-[0.22em] text-white">
                MORE BEAUTY
              </span>
            )}
          </div>
        </div>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-[#F4F7F7] uppercase">
        MORE BEAUTY
      </h1>

      <p className="mt-2.5 text-sm sm:text-base text-[#2DD4BF] font-normal tracking-wide max-w-md text-balance">
        Realza tu belleza, celebra tu estilo.
      </p>

      <div
        aria-hidden="true"
        className="mt-6 w-24 h-px bg-gradient-to-r from-transparent via-[#2DD4BF]/55 to-transparent"
      />
    </header>
  );
};
