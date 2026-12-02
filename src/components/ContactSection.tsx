import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  MAPS_URL,
  PRIMARY_PHONE_HREF,
  WHATSAPP_BASE_URL,
} from '../data/samtechData';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold text-[#60aaff]">
              Get in touch
            </p>
            <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-white">
              We are ready to hear from you.
            </h2>
            <p className="mt-3 text-base text-[#9aa9bd]">
              Contact Samtech for repairs, accessories, training, and
              professional enquiries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#1685ff] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0868d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={PRIMARY_PHONE_HREF}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-[#eaf2ff] transition-colors duration-150 hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Samtech</span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-[#eaf2ff] transition-colors duration-150 hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Find our location</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
