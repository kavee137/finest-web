import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { dealershipConfig } from '../../config/dealership';
import { DEMO_VEHICLES } from '../../data/demoVehicles';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../hooks/useTheme';
import type { ContactFormData } from '../../types/vehicle';
import { buildWhatsAppUrl } from '../../utils/formatters';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  selectedVehicleLabel: string;
}

export function ContactSection({ selectedVehicleLabel }: ContactSectionProps) {
  const { theme } = useTheme();
  const { prefersReducedMotion } = useDeviceCapabilities();
  const sectionRef = useRef<HTMLElement>(null);
  const [lastSelectedLabel, setLastSelectedLabel] = useState(selectedVehicleLabel);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    vehicleOfInterest: selectedVehicleLabel || 'General Showroom Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (selectedVehicleLabel && selectedVehicleLabel !== lastSelectedLabel) {
    setLastSelectedLabel(selectedVehicleLabel);
    setFormData((prev) => ({
      ...prev,
      vehicleOfInterest: selectedVehicleLabel,
    }));
    setSubmitted(false);
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete your name, email address, and inquiry message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const whatsappQuickUrl = buildWhatsAppUrl(
    `Hello Finest Motor Trading, I would like to schedule a consultation regarding: ${formData.vehicleOfInterest}.`,
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-black/10 bg-[#eceae4] py-24 lg:py-32 dark:border-white/10 dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#9A7437] dark:bg-[#C9A86A]" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
              Private Concierge
            </span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#111214] uppercase sm:text-5xl lg:text-6xl dark:text-white">
            BEGIN THE <span className="text-metallic">CONVERSATION.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Arrange a private viewing or request full specification dossiers from our Colombo gallery team.
          </p>
        </div>

        <div className="contact-grid mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left: Inquiry Form */}
          <div className="contact-reveal metallic-border rounded-3xl bg-white p-6 sm:p-10 lg:col-span-7 dark:bg-[#080808]">
            {submitted ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#9A7437]/50 bg-[#9A7437]/15 text-[#9A7437] dark:border-[#C9A86A]/50 dark:bg-[#C9A86A]/15 dark:text-[#E5CFA3]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#111214] dark:text-white">
                  Inquiry Prepared
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Thank you, <span className="font-medium text-[#111214] dark:text-white">{formData.name}</span>. Your showcase inquiry for{' '}
                  <span className="font-medium text-[#9A7437] dark:text-[#E5CFA3]">{formData.vehicleOfInterest}</span> has been captured in this frontend demo.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <MagneticButton
                    variant="primary"
                    href={whatsappQuickUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, message: '' }));
                    }}
                    className="rounded-full border border-black/15 px-6 py-3 text-xs tracking-[0.2em] text-zinc-700 uppercase transition hover:border-black/40 hover:text-black dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/40 dark:hover:text-white"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#111214] placeholder-zinc-400 transition focus:border-[#9A7437] focus:outline-none dark:border-white/12 dark:bg-[#111111] dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#C9A86A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#111214] placeholder-zinc-400 transition focus:border-[#9A7437] focus:outline-none dark:border-white/12 dark:bg-[#111111] dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#C9A86A]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+94 XX XXX XXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#111214] placeholder-zinc-400 transition focus:border-[#9A7437] focus:outline-none dark:border-white/12 dark:bg-[#111111] dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#C9A86A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400"
                    >
                      Vehicle of Interest
                    </label>
                    <select
                      id="contact-vehicle"
                      value={formData.vehicleOfInterest}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          vehicleOfInterest: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#111214] transition focus:border-[#9A7437] focus:outline-none dark:border-white/12 dark:bg-[#111111] dark:text-white dark:focus:border-[#C9A86A]"
                    >
                      <option value="General Showroom Inquiry">
                        General Showroom Inquiry
                      </option>
                      {DEMO_VEHICLES.map((v) => {
                        const label = `${v.year} ${v.brand} ${v.model}`;
                        return (
                          <option key={v.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Preferred viewing date, bespoke requirements, or questions..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-black/12 bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#111214] placeholder-zinc-400 transition focus:border-[#9A7437] focus:outline-none dark:border-white/12 dark:bg-[#111111] dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#C9A86A]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-amber-600 dark:text-amber-400" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <MagneticButton type="submit" variant="primary">
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Inquiry</span>
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    href={whatsappQuickUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#9A7437] dark:text-[#C9A86A]" />
                    <span>WhatsApp Concierge</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Right: Showroom Location & Map */}
          <div className="contact-reveal flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="metallic-border rounded-3xl bg-white p-6 sm:p-8 dark:bg-[#080808]">
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                Showroom Coordinates
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#111214] dark:text-white">
                {dealershipConfig.showroom.label}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-zinc-700 dark:text-zinc-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7437] dark:text-[#C9A86A]" />
                  <div>
                    <p>{dealershipConfig.showroom.addressLine1}</p>
                    <p className="text-zinc-500">
                      {dealershipConfig.showroom.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7437] dark:text-[#C9A86A]" />
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {dealershipConfig.showroom.hours}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#9A7437] dark:text-[#C9A86A]" />
                  <a
                    href={dealershipConfig.contact.phoneHref}
                    className="transition-colors hover:text-[#9A7437] dark:hover:text-[#E5CFA3]"
                  >
                    {dealershipConfig.contact.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#9A7437] dark:text-[#C9A86A]" />
                  <a
                    href={`mailto:${dealershipConfig.contact.email}`}
                    className="transition-colors hover:text-[#9A7437] dark:hover:text-[#E5CFA3]"
                  >
                    {dealershipConfig.contact.email}
                  </a>
                </div>
              </div>

              {/* Configurable Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-black/10 pt-5 dark:border-white/10">
                {dealershipConfig.socials.map((soc) => {
                  const isExternal = soc.href.startsWith('http');
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/12 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-zinc-600 uppercase transition hover:border-[#9A7437] hover:text-black dark:border-white/12 dark:text-zinc-400 dark:hover:border-[#C9A86A]/60 dark:hover:text-white"
                    >
                      <span>{soc.label}</span>
                      {isExternal && <ExternalLink className="h-2.5 w-2.5" />}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#080808]">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-3 dark:border-white/10">
                <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase dark:text-zinc-400">
                  Kohuwala, Colombo · Map Preview
                </span>
                <a
                  href={dealershipConfig.showroom.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] text-[#9A7437] uppercase hover:underline dark:text-[#C9A86A]"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="Finest Motor Trading Colombo Showroom Map"
                src={dealershipConfig.showroom.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-56 w-full border-0 ${
                  theme === 'dark'
                    ? 'grayscale contrast-125 invert-[0.9] hue-rotate-180'
                    : ''
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
