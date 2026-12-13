import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { getWhatsAppRaffleUrl, SOCIAL_CONFIG } from '../config/socialLinks';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './SocialIcons';

interface StepItem {
  id: 'tiktok' | 'instagram' | 'facebook';
  label: string;
  description: string;
  buttonLabel: string;
  url: string;
  icon: React.ReactNode;
}

interface FormValues {
  fullName: string;
  whatsapp: string;
  instagramHandle: string;
  acceptedTerms: boolean;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  instagramHandle?: string;
  acceptedTerms?: string;
}

interface SubmittedEntry {
  fullName: string;
  whatsapp: string;
  instagramHandle: string;
}

const STORAGE_KEY_ENTRY = 'more_beauty_raffle_entry_v1';

export const RaffleSection: React.FC = () => {
  const [visitedSteps, setVisitedSteps] = useState<Record<string, boolean>>({});
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showTermsDetail, setShowTermsDetail] = useState(false);
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    whatsapp: '',
    instagramHandle: '',
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEntry, setSubmittedEntry] = useState<SubmittedEntry | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_ENTRY);
      if (saved) {
        return JSON.parse(saved) as SubmittedEntry;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFormOpen && !submittedEntry) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [isFormOpen, submittedEntry]);

  const steps: StepItem[] = [
    {
      id: 'tiktok',
      label: 'PASO 1 – TIKTOK',
      description: 'Síguenos en nuestra cuenta oficial de TikTok.',
      buttonLabel: 'SEGUIR EN TIKTOK',
      url: SOCIAL_CONFIG.tiktokUrl,
      icon: <TikTokIcon className="w-5 h-5" />,
    },
    {
      id: 'instagram',
      label: 'PASO 2 – INSTAGRAM',
      description: 'Síguenos en Instagram.',
      buttonLabel: 'SEGUIR EN INSTAGRAM',
      url: SOCIAL_CONFIG.instagramUrl,
      icon: <InstagramIcon className="w-5 h-5" />,
    },
    {
      id: 'facebook',
      label: 'PASO 3 – FACEBOOK',
      description: 'Dale Me gusta y sigue nuestra página de Facebook.',
      buttonLabel: 'SEGUIR EN FACEBOOK',
      url: SOCIAL_CONFIG.facebookUrl,
      icon: <FacebookIcon className="w-5 h-5" />,
    },
  ];

  const handleStepClick = (stepId: StepItem['id']) => {
    setVisitedSteps((prev) => ({ ...prev, [stepId]: true }));
  };

  const validateForm = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = current.fullName.trim();
    const digitsOnly = current.whatsapp.replace(/\D/g, '');
    const trimmedIg = current.instagramHandle.trim().replace(/^@+/, '');

    if (trimmedName.length < 3 || !/\s+/.test(trimmedName)) {
      nextErrors.fullName = 'Ingresa tu nombre y apellido completos.';
    }

    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.whatsapp =
        'Ingresa un número de WhatsApp válido (entre 7 y 15 dígitos).';
    }

    if (trimmedIg.length < 2 || /\s/.test(trimmedIg)) {
      nextErrors.instagramHandle =
        'Ingresa un usuario de Instagram válido (sin espacios).';
    }

    if (!current.acceptedTerms) {
      nextErrors.acceptedTerms =
        'Debes aceptar las condiciones del sorteo para participar.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedIg = `@${values.instagramHandle.trim().replace(/^@+/, '')}`;
    const entry: SubmittedEntry = {
      fullName: values.fullName.trim(),
      whatsapp: values.whatsapp.trim(),
      instagramHandle: formattedIg,
    };

    const whatsappUrl = getWhatsAppRaffleUrl(entry);

    setSubmittedEntry(entry);
    try {
      window.localStorage.setItem(STORAGE_KEY_ENTRY, JSON.stringify(entry));
    } catch {
      // Ignore storage errors
    }

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetParticipation = () => {
    setSubmittedEntry(null);
    setValues({
      fullName: '',
      whatsapp: '',
      instagramHandle: '',
      acceptedTerms: false,
    });
    setErrors({});
    setIsFormOpen(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY_ENTRY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      aria-labelledby="sorteo-heading"
      className="turquoise-glow-card relative rounded-3xl p-6 sm:p-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 bg-[#2DD4BF]/12 blur-3xl rounded-full"
      />

      <div className="relative text-center">
        <h2
          id="sorteo-heading"
          className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F4F7F7] text-balance"
        >
          ✨ ¡PARTICIPA EN NUESTRO SORTEO! ✨
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#C4D0D0] max-w-lg mx-auto">
          Queremos premiar tu preferencia. Sigue estos sencillos pasos y
          participa por increíbles premios de belleza.
        </p>
      </div>

      {/* Pasos para participar */}
      <div className="relative mt-7 space-y-3.5">
        {steps.map((step) => {
          const isVisited = Boolean(visitedSteps[step.id]);
          return (
            <div
              key={step.id}
              className="rounded-2xl bg-[#101313] border border-[#2DD4BF]/22 p-4 sm:p-5 transition-colors hover:border-[#2DD4BF]/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/25 text-[#2DD4BF] flex items-center justify-center shrink-0">
                    {step.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#2DD4BF]">
                        {step.label}
                      </span>
                      {isVisited && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5EEAD4]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Visitado</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[#E4ECEC] leading-snug">
                      {step.description}
                    </p>
                  </div>
                </div>

                <a
                  href={step.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleStepClick(step.id)}
                  className="luxury-link-button inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#151A1A] hover:bg-[#2DD4BF] text-[#F4F7F7] hover:text-[#080808] border border-[#2DD4BF]/45 text-xs font-semibold tracking-[0.08em] whitespace-nowrap shrink-0"
                >
                  <span>{step.buttonLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Botón principal de participación */}
      <div className="relative mt-7">
        {!submittedEntry ? (
          <button
            type="button"
            onClick={() => setIsFormOpen((prev) => !prev)}
            aria-expanded={isFormOpen}
            aria-controls="raffle-form-panel"
            className="luxury-link-button w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#080808] font-semibold text-sm sm:text-base tracking-[0.1em] flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_12px_32px_-12px_rgba(45,212,191,0.5)] whitespace-nowrap"
          >
            <span>¡QUIERO PARTICIPAR!</span>
            {isFormOpen ? (
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        ) : null}

        <AnimatePresence initial={false}>
          {submittedEntry ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="mt-2 rounded-2xl bg-[#0F1414] border border-[#2DD4BF]/55 p-6 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 text-[#2DD4BF] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3.5 font-display text-2xl font-semibold text-[#F4F7F7]">
                ¡Participación confirmada!
              </h3>
              <p className="mt-2 text-sm text-[#CBD6D6] leading-relaxed">
                Gracias,{' '}
                <span className="text-[#F4F7F7] font-medium">
                  {submittedEntry.fullName}
                </span>
                . Se ha preparado tu mensaje con{' '}
                <span className="text-[#2DD4BF] font-medium">
                  {submittedEntry.instagramHandle}
                </span>{' '}
                para enviarlo a nuestro WhatsApp. Si no se abrió
                automáticamente, presiona el botón de abajo.
              </p>
              <a
                href={getWhatsAppRaffleUrl({
                  fullName: submittedEntry.fullName,
                  whatsapp: submittedEntry.whatsapp ?? '',
                  instagramHandle: submittedEntry.instagramHandle,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-link-button mt-5 inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#080808] font-semibold text-sm tracking-[0.06em] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>ENVIAR POR WHATSAPP</span>
              </a>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleResetParticipation}
                  className="inline-flex items-center justify-center min-h-[40px] px-4 py-1.5 text-xs font-medium text-[#2DD4BF] hover:text-[#5EEAD4] underline underline-offset-4 cursor-pointer"
                >
                  Registrar otro participante
                </button>
              </div>
            </motion.div>
          ) : isFormOpen ? (
            <motion.div
              id="raffle-form-panel"
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className="mt-5 rounded-2xl bg-[#0C0F0F] border border-[#2DD4BF]/30 p-5 sm:p-6"
            >
              <div className="mb-4 pb-3 border-b border-white/10">
                <h3 className="font-display text-xl font-semibold text-[#F4F7F7]">
                  Completa tus datos para el sorteo
                </h3>
                <p className="mt-1 text-xs text-[#9FB0B0]">
                  Usaremos estos datos únicamente para contactarte si resultas
                  ganadora.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium tracking-wide text-[#DCE5E5] mb-1.5"
                  >
                    Nombre y apellido
                  </label>
                  <input
                    ref={nameInputRef}
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. María Fernanda López"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#141818] border border-white/15 focus:border-[#2DD4BF] text-sm text-[#F4F7F7] placeholder:text-[#6F7E7E] transition-colors"
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-medium tracking-wide text-[#DCE5E5] mb-1.5"
                  >
                    Número de WhatsApp
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Tu número de WhatsApp"
                    value={values.whatsapp}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, whatsapp: e.target.value }));
                      if (errors.whatsapp) {
                        setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#141818] border border-white/15 focus:border-[#2DD4BF] text-sm text-[#F4F7F7] placeholder:text-[#6F7E7E] tabular-nums transition-colors"
                  />
                  {errors.whatsapp && (
                    <p
                      id="whatsapp-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.whatsapp}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="instagramHandle"
                    className="block text-xs font-medium tracking-wide text-[#DCE5E5] mb-1.5"
                  >
                    Usuario de Instagram
                  </label>
                  <input
                    id="instagramHandle"
                    name="instagramHandle"
                    type="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                    placeholder="Ej. @tu_usuario"
                    value={values.instagramHandle}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        instagramHandle: e.target.value,
                      }));
                      if (errors.instagramHandle) {
                        setErrors((prev) => ({
                          ...prev,
                          instagramHandle: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(errors.instagramHandle)}
                    aria-describedby={
                      errors.instagramHandle ? 'instagram-error' : undefined
                    }
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#141818] border border-white/15 focus:border-[#2DD4BF] text-sm text-[#F4F7F7] placeholder:text-[#6F7E7E] transition-colors"
                  />
                  {errors.instagramHandle && (
                    <p
                      id="instagram-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.instagramHandle}</span>
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="acceptedTerms"
                      name="acceptedTerms"
                      type="checkbox"
                      checked={values.acceptedTerms}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          acceptedTerms: e.target.checked,
                        }));
                        if (errors.acceptedTerms) {
                          setErrors((prev) => ({
                            ...prev,
                            acceptedTerms: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.acceptedTerms)}
                      aria-describedby={
                        errors.acceptedTerms ? 'terms-error' : undefined
                      }
                      className="mt-0.5 w-5 h-5 rounded border-white/25 bg-[#141818] accent-[#2DD4BF] cursor-pointer shrink-0"
                    />
                    <div className="text-xs leading-relaxed text-[#C4D0D0]">
                      <label htmlFor="acceptedTerms" className="cursor-pointer">
                        Acepto las condiciones del sorteo y autorizo que MORE
                        BEAUTY me contacte por WhatsApp o Instagram si resulto
                        ganadora.
                      </label>{' '}
                      <button
                        type="button"
                        onClick={() => setShowTermsDetail((prev) => !prev)}
                        className="text-[#2DD4BF] hover:text-[#5EEAD4] underline underline-offset-2 cursor-pointer"
                      >
                        {showTermsDetail ? 'Ocultar condiciones' : 'Ver condiciones'}
                      </button>
                    </div>
                  </div>

                  {showTermsDetail && (
                    <div className="mt-2.5 rounded-xl bg-[#101515] border border-[#2DD4BF]/22 p-3 text-xs text-[#B3C1C1] leading-relaxed">
                      Para participar es indispensable seguir las cuentas oficiales
                      de MORE BEAUTY en TikTok, Instagram y Facebook, y registrar
                      datos reales de contacto. Se permite un registro por persona.
                    </div>
                  )}

                  {errors.acceptedTerms && (
                    <p
                      id="terms-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.acceptedTerms}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="luxury-link-button w-full min-h-[50px] px-6 py-3 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#080808] font-semibold text-sm tracking-[0.08em] cursor-pointer whitespace-nowrap"
                >
                  ENVIAR PARTICIPACIÓN
                </button>
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
};
