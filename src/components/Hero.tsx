import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

// Le nom est déjà sur l'enseigne de la photo et dans le logo : le titre dit ce qu'est le lieu,
// et les horaires et l'adresse sont lisibles sans faire défiler la page.
export default function Hero() {
  return (
    <section className="relative z-10 flex items-end min-h-[78svh] md:min-h-[80vh]">
      <Image
        src="/images/main.jpg"
        alt="Devanture de La Pause Laverie à Compiègne"
        fill
        priority
        className="object-cover object-[42%_0%] md:object-[50%_12%]"
        sizes="100vw"
      />

      {/* Voile vert : dense sous le texte, absent sur l'enseigne et, sur ordinateur, sur la vitrine */}
      <div className="absolute inset-0 bg-linear-to-t from-primary-dark from-35% via-primary-dark/85 via-55% to-transparent to-80% lg:mask-r-from-52% lg:mask-r-to-88%" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-56 pb-10 md:pb-14 text-white">
        <h1 className="font-titre text-5xl md:text-6xl font-semibold leading-none text-balance max-w-2xl">
          <span className="sr-only">{BUSINESS.name} : </span>
          {BUSINESS.tagline}
        </h1>

        <ul className="mt-5 space-y-2 text-lg md:text-xl">
          <li className="flex items-center gap-3">
            <Clock size={22} className="shrink-0" aria-hidden="true" />
            <span>
              Ouvert <strong className="font-semibold">{BUSINESS.hours}</strong>
            </span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin size={22} className="shrink-0" aria-hidden="true" />
            <a href="#contact" className="underline underline-offset-4 decoration-white/50 hover:decoration-white">
              {BUSINESS.address.street}
            </a>
          </li>
        </ul>

        <a
          href="#tarifs"
          className="mt-7 inline-block bg-white hover:bg-secondary text-primary-dark font-semibold px-8 py-3 rounded-xl transition-colors shadow-sm"
        >
          Voir nos tarifs
        </a>
      </div>
    </section>
  );
}
