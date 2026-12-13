/**
 * Configuración centralizada de enlaces de MORE BEAUTY.
 * Reemplaza las URLs y el número de WhatsApp con los enlaces oficiales reales.
 */
export interface SocialConfig {
  tiktokUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  /**
   * Número de WhatsApp en formato internacional sin "+", espacios ni guiones
   * (ej. "51999999999"). Déjalo vacío para abrir WhatsApp con el mensaje listo.
   */
  whatsappPhone: string;
  whatsappDefaultMessage: string;
}

export const SOCIAL_CONFIG: SocialConfig = {
  tiktokUrl: 'https://www.tiktok.com/@joseluis_cabellos?_r=1&_t=ZS-9CBwx3KgDhc',
  instagramUrl:
    'https://www.instagram.com/morebeauty.jm?avpt=MWZnb3loM3NuMGZsbg==',
  facebookUrl: 'https://www.facebook.com/share/1AC42QNVXa/',
  whatsappPhone: '51938721608',
  whatsappDefaultMessage:
    'Hola MORE BEAUTY, me gustaría reservar un servicio.',
};

export function getWhatsAppBookingUrl(): string {
  const encodedMessage = encodeURIComponent(SOCIAL_CONFIG.whatsappDefaultMessage);
  const cleanPhone = SOCIAL_CONFIG.whatsappPhone.replace(/\D/g, '');
  if (cleanPhone) {
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
}

export interface RaffleParticipantData {
  fullName: string;
  whatsapp: string;
  instagramHandle: string;
}

export function getWhatsAppRaffleUrl(data: RaffleParticipantData): string {
  const message = [
    '¡Hola MORE BEAUTY! Quiero participar en el sorteo.',
    '',
    `Nombre y apellido: ${data.fullName}`,
    `WhatsApp: ${data.whatsapp}`,
    `Instagram: ${data.instagramHandle}`,
    'Acepto las condiciones del sorteo.',
  ].join('\n');

  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = SOCIAL_CONFIG.whatsappPhone.replace(/\D/g, '');
  if (cleanPhone) {
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
}
