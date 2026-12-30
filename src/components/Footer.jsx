import { Mail, MessageCircle, Phone, Quote, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  ENQUIRY_EMAIL,
  ENQUIRY_WHATSAPP_DISPLAY,
} from '../config/contact';
import { TRIPS } from '../data/tripsData';

export default function Footer({
  onSelectTrip,
  onNavigateSection,
  onOpenCommunity,
}) {
  const footerWhatsappUrl = buildWhatsAppUrl(
    'Hi Safar Unscripted! I want to enquire about a trip.'
  );

  return (
    <footer className="relative bg-[#140E24] text-[#D8D0E8]">
      <div className="heritage-strip" aria-hidden="true" />
      {/* Scenic Mountain Silhouette SVG Wave Divider */}
      <div className="-mt-px w-full overflow-hidden bg-[#140E24]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20"
        >
          <path
            d="M0,110 L0,76 L140,44 L260,72 L410,24 L560,68 L720,16 L880,62 L1040,28 L1200,70 L1340,38 L1440,60 L1440,110 Z"
            fill="#14B8A6"
            fillOpacity="0.22"
          />
          <path
            d="M0,110 L0,88 L190,58 L330,84 L500,42 L670,82 L840,34 L1010,78 L1170,46 L1320,82 L1440,62 L1440,110 Z"
            fill="#140E24"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8">
        {/* Brand Ethos Banner */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 text-center backdrop-blur-xl">
          <div className="heritage-strip" aria-hidden="true" />
          <div className="px-6 py-5 sm:px-10">
            <Quote className="mx-auto h-5 w-5 text-[#FACC15]" aria-hidden="true" />
            <p className="font-display mx-auto mt-2 max-w-3xl text-base font-semibold italic text-[#FFFBF2] sm:text-lg">
              “Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is
              called the present.”
            </p>
            <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              Safar Unscripted • Beyond Destination Into Life
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4">
              <img
                src="/logo.png"
                alt="Safar Unscripted"
                className="h-24 w-24 shrink-0 rounded-full border border-white/20 object-cover sm:h-28 sm:w-28"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-[#FFFBF2]">
                  Safar Unscripted
                </p>
                <p className="text-xs font-medium text-[#F59E0B]">
                  Beyond Destination Into Life
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#D8D0E8]">
              9 curated journeys with verified stays for solo travelers, friends, families &amp; explorers.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#1F1736] px-3.5 py-1.5 text-xs font-semibold text-[#F59E0B]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>9 Verified Escapes</span>
            </div>
          </div>

          {/* All 9 Journeys Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFBF2] uppercase">
              All 9 Curated Destinations
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {TRIPS.map((trip) => (
                <li key={trip.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTrip(trip.id)}
                    className="cursor-pointer text-left text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                  >
                    {trip.title} ({trip.duration})
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-[#FFFBF2]/10 pt-3 text-xs">
              <button
                type="button"
                onClick={() => onNavigateSection('explore-journeys')}
                className="cursor-pointer font-semibold text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
              >
                Explore Journeys
              </button>
              <button
                type="button"
                onClick={() => onOpenCommunity?.()}
                className="cursor-pointer font-semibold text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
              >
                Community Hub
              </button>
            </div>
          </div>

          {/* Contact Us Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFBF2] uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#D8D0E8]">
              <li>
                <a
                  href={`mailto:${ENQUIRY_EMAIL}`}
                  className="inline-flex items-center gap-2 font-medium text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="break-all">{ENQUIRY_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${ENQUIRY_WHATSAPP_DISPLAY.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-medium text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                  <span>{ENQUIRY_WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={footerWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-4 py-2 text-xs font-extrabold text-[#140E24] shadow-md transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#FFFBF2]/15 pt-5 text-xs text-[#D8D0E8] sm:flex-row">
          <p>© {new Date().getFullYear()} Safar Unscripted. Travel collective open to all explorers.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Zero hidden costs • Strict 9-destination catalog</span>
            <a
              href="/privacy.html"
              className="font-semibold text-[#D8D0E8] underline decoration-[#FFFBF2]/25 underline-offset-4 transition-colors hover:text-[#FACC15]"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
