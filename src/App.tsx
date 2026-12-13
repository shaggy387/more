/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrandHeader } from './components/BrandHeader';
import { RaffleSection } from './components/RaffleSection';
import { SocialContactSection } from './components/SocialContactSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F4F7F7] overflow-x-hidden">
      {/* Iluminación ambiental sutil en turquesa */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.13)_0%,rgba(8,8,8,0)_70%)]"
      />

      <main className="relative z-10 mx-auto w-full max-w-[560px] lg:max-w-[1020px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <BrandHeader />

        <div className="mt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            <RaffleSection />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-8">
            <SocialContactSection />
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-xs tracking-[0.14em] text-[#839191] uppercase">
            MORE BEAUTY · Realza tu belleza, celebra tu estilo
          </p>
        </footer>
      </main>
    </div>
  );
}
