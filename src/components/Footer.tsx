import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export default function Footer() {
  const displayNumber = `+${WHATSAPP_NUMBER}`;

  return (
    <footer id="contact" className="border-t border-line bg-[#f3efe6]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <div className="font-serif-brand text-2xl">TCM deco</div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/70">
            Boutique de decoration d&apos;interieur : miroirs, luminaires, vases et meubles
            d&apos;appoint choisis avec soin pour sublimer votre maison.
          </p>
        </div>

        <div className="text-sm">
          <div className="mb-3 font-medium tracking-wide">Navigation</div>
          <ul className="space-y-2 text-foreground/70">
            <li>
              <Link href="/" className="hover:text-foreground">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/produits" className="hover:text-foreground">
                Tous les produits
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-foreground">
                Espace administrateur
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <div className="mb-3 font-medium tracking-wide">Contact</div>
          <ul className="space-y-2 text-foreground/70">
            <li>WhatsApp : {displayNumber}</li>
            <li>Livraison a domicile disponible</li>
            <li>Maroc</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line px-4 py-5 text-center text-xs text-foreground/50 sm:px-8">
        © {new Date().getFullYear()} TCM deco. Tous droits reserves.
      </div>
    </footer>
  );
}
