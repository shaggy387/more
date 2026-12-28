import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getWhatsAppBookingUrl, SOCIAL_CONFIG } from '../config/socialLinks';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './SocialIcons';

export const SocialContactSection: React.FC = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      url: SOCIAL_CONFIG.facebookUrl,
      icon: <FacebookIcon className="w-5 h-5" />,
    },
    {
      name: 'Instagram',
      url: SOCIAL_CONFIG.instagramUrl,
      icon: <InstagramIcon className="w-5 h-5" />,
    },
    {
      name: 'TikTok',
      url: SOCIAL_CONFIG.tiktokUrl,
      icon: <TikTokIcon className="w-5 h-5" />,
    },
  ];

  const whatsappUrl = getWhatsAppBookingUrl();

  return (
    <section
      aria-labelledby="contacto-heading"
      className="rounded-3xl bg-[#101313] border border-[#2DD4BF]/25 p-6 sm:p-7"
    >
      <div className="text-center mb-5">
        <h2
          id="contacto-heading"
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#F4F7F7]"
        >
          Redes sociales y contacto
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#9FB0B0]">
          Conecta con MORE BEAUTY y agenda tu próxima cita.
        </p>
      </div>

      <nav aria-label="Redes sociales y reservas" className="space-y-3">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-link-button group flex items-center justify-between w-full min-h-[54px] px-5 py-3 rounded-2xl bg-[#141818] hover:bg-[#192020] border border-white/10 hover:border-[#2DD4BF]/55 text-[#F4F7F7]"
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span className="text-[#2DD4BF] shrink-0">{item.icon}</span>
              <span className="text-sm font-medium tracking-wide truncate">
                {item.name}
              </span>
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-[#9FB0B0] group-hover:text-[#2DD4BF] transition-colors shrink-0"
              aria-hidden="true"
            />
          </a>
        ))}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-link-button group flex items-center justify-between w-full min-h-[56px] px-5 py-3.5 rounded-2xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#080808] font-semibold shadow-[0_10px_28px_-14px_rgba(45,212,191,0.55)]"
        >
          <span className="flex items-center gap-3.5 min-w-0">
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span className="text-sm tracking-wide truncate">
              WhatsApp para reservas
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </nav>
    </section>
  );
};
