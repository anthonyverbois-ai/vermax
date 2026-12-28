import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import Bulles from "./Bulles";

function InstagramIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function InstagramFeed() {
  const hasWidget = Boolean(BUSINESS.instagram.widgetIframeUrl);

  return (
    <section id="instagram" className="py-16 md:py-20 bg-white border-t border-secondary-dark/30 relative">
      <Bulles variante={5} />
      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="text-center mb-10 max-w-xs sm:max-w-none mx-auto text-balance">
          <h2 className="font-titre text-4xl md:text-5xl font-semibold text-text-dark mb-2">
            Suivez-nous sur Instagram
          </h2>
          <p className="text-text-light">Plongez dans les coulisses de La Pause Laverie !</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 text-center sm:text-left">
          <Image
            src="/images/newlogo.png"
            alt=""
            width={112}
            height={112}
            className="h-28 w-28 object-contain"
          />
          <div>
            <h3 className="font-titre text-3xl font-semibold text-text-dark">
              {BUSINESS.instagram.handle}
            </h3>
            <p className="text-text-light max-w-xs sm:max-w-none text-balance">Laverie libre-service &amp; Blanchisserie, Compiègne</p>
            <a
              href={BUSINESS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm"
            >
              <InstagramIcon size={20} />
              Voir notre compte Instagram
            </a>
          </div>
        </div>

        {/* Affichage optionnel du Widget iFrame uniquement s'il est configuré */}
        {hasWidget && (
          <div className="mt-10 w-full rounded-2xl overflow-hidden shadow-sm border border-secondary-dark/30 bg-white p-2">
            <iframe
              src={BUSINESS.instagram.widgetIframeUrl}
              className="w-full min-h-[450px] border-0 rounded-xl"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title="Feed Instagram La Pause Laverie en direct"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}
