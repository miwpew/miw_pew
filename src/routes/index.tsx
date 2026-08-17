import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "../components/Reveal";
import { WhatsAppIcon, InstagramIcon, MapPinIcon } from "../components/icons";

const WA = "https://wa.me/212665625504";
const MAPS = "https://share.google/SJJfwj3wkZeTxFypA";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Miw+Pew+Coffee+Shop,+El+Jadida,+Maroc&hl=fr&z=15&output=embed";
const INSTA =
  "https://www.instagram.com/miw_pew_coffee_shop?igsh=MTF0aHhuMDJkNWlqdw==";

const TITLE =
  "Miw Pew Café | Coffee Shop, Jus, Cocktails & Mojitos à El Jadida";
const DESC =
  "Miw Pew Café à El Jadida : café, jus frais et naturels, cocktails sans alcool, mojitos, smoothies, milkshakes, thés et boissons fraîches dans une ambiance conviviale et artistique.";
const LOGO_URL = "/images/miw-pew-logo.png";
const HERO_IMAGE = "/images/mojito-kiwi.jpeg";
const AMBIANCE_IMAGE = "/images/cocktail-orange.jpeg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow" },
      {
        name: "keywords",
        content:
          "Miw Pew Café, Miw Pew Coffee Shop, café El Jadida, coffee shop El Jadida, jus frais El Jadida, cocktail sans alcool El Jadida, mojito El Jadida, smoothie El Jadida, milkshake El Jadida, café Maroc, boissons fraîches El Jadida",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "restaurant.restaurant" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "fr_MA" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          name: "Miw Pew Café",
          description: DESC,
          image: HERO_IMAGE,
          url: "/",
          telephone: "+212665625504",
          servesCuisine: [
            "Café",
            "Jus frais",
            "Cocktails sans alcool",
            "Mojitos",
            "Smoothies",
            "Milkshakes",
            "Thé",
          ],
          sameAs: [INSTA],
          address: {
            "@type": "PostalAddress",
            addressLocality: "El Jadida",
            addressCountry: "MA",
          },
        }),
      },
    ],
  }),
});

const NAV = [
  { label: "Accueil", href: "#accueil" },
  { label: "Notre Café", href: "#notre-cafe" },
  { label: "Boissons", href: "#boissons" },
  { label: "Galerie", href: "#galerie" },
  { label: "Localisation", href: "#localisation" },
  { label: "Contact", href: "#contact" },
];

type MenuItem = { name: string; price?: string; detail?: string };
type MenuCategory = { title: string; items: MenuItem[] };

const MENU: MenuCategory[] = [
  {
    title: "Nos cafés",
    items: [
      { name: "Espresso Solo", price: "8.00" },
      { name: "Espresso Double", price: "10.00" },
      { name: "Café Américain", price: "8.00" },
      { name: "Café Crème", price: "7.00" },
      { name: "Chocolat", price: "7.00" },
      { name: "Chocolat Double", price: "8.00" },
      { name: "Cappuccino Italien", price: "10.00" },
      { name: "Cappuccino avec Crème Chantilly", price: "12.00" },
      { name: "Moka Viennois", price: "13.00" },
      { name: "Cappuccino Caramel", price: "10.00" },
      { name: "Verveine (eau ou lait)", price: "6.00" },
      { name: "Thé : eau", price: "10.00" },
      { name: "Infusion (Lipton, English, Citron)", price: "10.00" },
      { name: "Nano Banana", price: "9.00" },
    ],
  },
  {
    title: "Nos cafés glacés",
    items: [
      { name: "Frappuccino Chocolat", price: "11.00" },
      { name: "Frappuccino Caramel", price: "11.00" },
      { name: "Frappuccino Nutella", price: "13.00" },
      { name: "Frappuccino Oréo", price: "13.00" },
      { name: "Frappuccino M&Ms (avec Chantilly)", price: "15.00" },
    ],
  },
  {
    title: "Nos mojitos Miw Pew",
    items: [
      { name: "Mojito Citron", price: "15.00" },
      { name: "Mojito Fraise", price: "18.00" },
      { name: "Mojito Pêche", price: "18.00" },
      { name: "Mojito Red Bull", price: "25.00" },
      { name: "Mojito Black Red", price: "27.00" },
    ],
  },
  {
    title: "Nos jus de fruits (saison)",
    items: [
      { name: "Jus d'Orange", price: "13.00" },
      { name: "Jus de Citron", price: "11.00" },
      { name: "Jus de Pomme", price: "10.00" },
      { name: "Jus de Banane", price: "10.00" },
      { name: "Jus de Mangue", price: "15.00" },
      { name: "Jus d'Avocat", price: "13.00" },
      { name: "Jus de Fraise", price: "15.00" },
      { name: "Cocktail de Fruits jus d'Ananas", price: "18.00" },
      { name: "Jus de Pêche", price: "16.00" },
      { name: "Jus d'Orange Avocat", price: "17.00" },
      { name: "Jus fruits secs", price: "20.00" },
    ],
  },
  {
    title: "Nos cocktails",
    items: [
      { name: "Fleurs d'Amour", price: "23.00", detail: "Fraise, mangue, Ariana" },
      { name: "Virgin Colada", price: "23.00", detail: "Lait de coco, ananas" },
      {
        name: "Bora Bora",
        price: "25.00",
        detail: "Ananas, fruit de la passion, citron, grenadine",
      },
      { name: "Cocktail Malibo", price: "25.00", detail: "Ananas, grenadine" },
      {
        name: "Za3Za3",
        price: "28.00",
        detail: "Cigar, avocat, fruits secs, Oreo, banane, chocolat",
      },
    ],
  },
  {
    title: "Nos smoothies",
    items: [
      {
        name: "Mango Tango (saison)",
        price: "27.00",
        detail: "Mangue, orange, pomme, banane",
      },
      {
        name: "Lazy Kiwi (saison)",
        price: "27.00",
        detail: "Kiwi, orange, pomme, banane",
      },
      {
        name: "Fresa Tropical (saison)",
        price: "27.00",
        detail: "Fraise, mangue, orange",
      },
    ],
  },
  {
    title: "Nos boissons glacées",
    items: [
      { name: "Iced Americano" },
      { name: "Iced Spanish Latte" },
      { name: "Ice Latte" },
      { name: "Ice Cappuccino" },
      { name: "Ice Mocha" },
      { name: "Ice Honey Black Coffee" },
      { name: "Ice Matcha" },
      { name: "Ice Tea" },
      { name: "Ice Chocolate" },
      { name: "Ice Lemon Tea" },
      { name: "Ice Caramel Latte" },
      { name: "Ice Vanilla Latte" },
    ],
  },
];


const WHY = [
  {
    emoji: "☕",
    title: "Café & boissons chaudes",
    text: "Des cafés préparés pour vos pauses gourmandes.",
  },
  {
    emoji: "🍹",
    title: "Cocktails & mojitos",
    text: "Des boissons fraîches, colorées et rafraîchissantes.",
  },
  {
    emoji: "🍓",
    title: "Jus & smoothies",
    text: "Des jus frais, naturels et smoothies fruités.",
  },
  {
    emoji: "🤝",
    title: "Ambiance conviviale",
    text: "Un espace idéal pour se retrouver entre amis ou en famille.",
  },
];

const GALLERY = [
  {
    src: "/images/cocktail-bleu.jpeg",
    alt: "Cocktail bleu au kiwi du Miw Pew Café",
    title: "Cocktail bleu kiwi",
  },
  {
    src: "/images/mojito-kiwi.jpeg",
    alt: "Mojito bleu kiwi du Miw Pew Café",
    title: "Mojito kiwi",
  },
  {
    src: "/images/cocktail-orange.jpeg",
    alt: "Cocktail orange fruité du Miw Pew Café",
    title: "Cocktail orange",
  },
  {
    src: "/images/smoothie-fruits-rouges.jpeg",
    alt: "Smoothie aux fruits rouges du Miw Pew Café",
    title: "Smoothie fruits rouges",
  },
  {
    src: "/images/boisson-soleil.jpeg",
    alt: "Boisson fruitée aux agrumes du Miw Pew Café",
    title: "Boisson soleil",
  },
  {
    src: "/images/milkshake-caramel.jpeg",
    alt: "Milkshake caramel du Miw Pew Café",
    title: "Milkshake caramel",
  },
  {
    src: "/images/smoothie-mangue.jpeg",
    alt: "Smoothie mangue du Miw Pew Café",
    title: "Smoothie mangue",
  },
  {
    src: "/images/cocktail-citron.jpeg",
    alt: "Cocktail citron du Miw Pew Café",
    title: "Cocktail citron",
  },
];


function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <img
      src={LOGO_URL}
      width={96}
      height={96}
      alt="Logo Miw Pew Café — coffee shop à El Jadida"
      className={`${className} rounded-full object-cover ring-1 ring-gold/50`}
    />
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null,
  );
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: "previous" | "next") => {
    galleryRef.current?.scrollBy({
      left: direction === "next" ? 360 : -360,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-sand">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/25 bg-ink/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:py-4">
          <a href="#accueil" className="flex min-w-0 items-center gap-3">
            <Logo className="h-11 w-11 shrink-0" />
            <span className="truncate font-display text-xl tracking-wide text-cream sm:text-2xl">
              Miw Pew <span className="text-gold">Café</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="relative text-sm text-cream/85 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:text-gold hover:after:w-full"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-wa px-4 py-2 text-sm"
              aria-label="Contacter Miw Pew Café sur WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-outline hidden px-4 py-2 text-sm md:inline-flex"
            >
              <MapPinIcon className="h-4 w-4" />
              Nous trouver
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 text-gold lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            className="border-t border-gold/20 bg-ink/97 px-4 pb-6 pt-2 backdrop-blur-md lg:hidden"
            aria-label="Navigation mobile"
          >
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-gold/10 py-3 font-display text-lg text-cream hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-outline mt-4 w-full"
            >
              <MapPinIcon className="h-4 w-4" /> Nous trouver
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="accueil" className="relative flex min-h-screen items-center overflow-hidden">
        <img
          src={HERO_IMAGE}
          width={1200}
          height={1600}
          alt="Cocktail frais coloré servi au coffee shop Miw Pew Café à El Jadida"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink" />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 48%, var(--gold) 49%, transparent 50%), linear-gradient(65deg, transparent 68%, var(--gold) 69%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:pt-40">
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-4">
              <Logo className="h-16 w-16 sm:h-20 sm:w-20" />
              <div>
                <p className="font-display text-lg tracking-[0.35em] text-gold uppercase">
                  Miw Pew Café
                </p>
                <p className="text-xs tracking-widest text-cream/70 uppercase">
                  Coffee shop · El Jadida, Maroc
                </p>
              </div>
            </div>
            <div className="gold-line mt-6 w-40" />
            <h1 className="mt-6 font-display text-4xl leading-tight text-sand sm:text-5xl lg:text-6xl">
              Votre pause café, jus &amp; cocktails à{" "}
              <span className="text-gold">El Jadida</span>
            </h1>
            <p className="mt-4 text-base text-cream/90 sm:text-lg">
              Jus frais • Cocktails • Mojitos • Smoothies • Milkshakes • Café • Thé
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-sand/75 sm:text-base">
              Bienvenue chez Miw Pew Café, votre coffee shop convivial à El Jadida.
              Découvrez nos boissons fraîches, jus naturels, cocktails sans alcool,
              mojitos, smoothies, milkshakes et cafés dans une ambiance artistique
              et chaleureuse.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-wa w-full sm:w-auto"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-outline w-full sm:w-auto"
              >
                <MapPinIcon /> Voir sur Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="notre-cafe" className="bg-charcoal py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal className="art-frame overflow-hidden rounded-sm">
            <img
              src={AMBIANCE_IMAGE}
              width={900}
              height={1200}
              loading="lazy"
              alt="Café Miw Pew Café El Jadida servi devant la décoration artistique du coffee shop"
              className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105 lg:h-[540px]"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              Bienvenue
            </p>
            <h2 className="mt-3 font-display text-3xl text-sand sm:text-4xl">
              Bienvenue chez Miw Pew Café
            </h2>
            <div className="gold-line mt-5 w-28" />
            <p className="mt-6 leading-relaxed text-sand/80">
              Miw Pew Café vous accueille dans une ambiance conviviale, chaleureuse
              et artistique à El Jadida. Venez déguster un café, un jus frais, un jus
              naturel, un cocktail sans alcool, un mojito, un smoothie, un milkshake
              ou une boisson fraîche.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {[
                "Café",
                "Jus frais",
                "Jus naturels",
                "Cocktails",
                "Mojitos",
                "Smoothies",
                "Milkshakes",
                "Thé",
                "Boissons fraîches",
                "Pause café",
                "Petit-déjeuner",
                "Sortie entre amis",
                "Moment de détente",
              ].map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-gold/35 px-3 py-1 text-xs text-cream/85 transition-colors hover:border-gold hover:text-gold"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* BOISSONS — VRAI MENU */}
      <section id="boissons" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">La carte</p>
            <h2 className="mt-3 font-display text-3xl text-sand sm:text-4xl">
              Nos boissons
            </h2>
            <div className="gold-line mx-auto mt-5 w-40" />
            <p className="mx-auto mt-5 max-w-2xl text-sm text-sand/70">
              Le vrai menu de Miw Pew Café : cafés, cafés glacés, mojitos, jus de fruits
              de saison, cocktails sans alcool et smoothies préparés à El Jadida.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {MENU.map((cat, i) => (
              <Reveal
                key={cat.title}
                as="article"
                delay={(i % 2) * 90}
                className="group glass-card rounded-sm p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 sm:p-8"
              >
                <h3 className="font-display text-2xl text-cream group-hover:text-gold">
                  {cat.title}
                </h3>
                <div className="gold-line mt-3 w-16 transition-all duration-500 group-hover:w-full" />
                <ul className="mt-5 space-y-3">
                  {cat.items.map((it) => (
                    <li key={it.name}>
                      <div className="flex items-baseline gap-3">
                        <span className="text-sm text-sand/90">{it.name}</span>
                        <span className="min-w-0 flex-1 border-b border-dotted border-gold/30" />
                        {it.price && (
                          <span className="shrink-0 text-sm font-medium text-gold">
                            {it.price} dh
                          </span>
                        )}
                      </div>
                      {it.detail && (
                        <p className="mt-1 text-xs text-sand/55">{it.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* SIGNATURE */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">Premium</p>
            <h2 className="mt-3 font-display text-3xl text-sand sm:text-4xl">
              Les créations Miw Pew
            </h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Mojito Miw Pew",
                text: "Mojito frais et pétillant, kiwi et glaçons, en dégradé bleu — de Mojito Citron à Mojito Black Red.",
                img: "/images/mojito-kiwi.jpeg",
                alt: "Mojito bleu sans alcool au kiwi, Miw Pew Café El Jadida",
              },
              {
                name: "Smoothie Fresa Tropical",
                text: "Fraise, mangue et orange, servi avec kiwi et orange frais : un smoothie de saison à El Jadida.",
                img: "/images/smoothie-mangue.jpeg",
                alt: "Smoothie fruité Fresa Tropical Miw Pew Café El Jadida",
              },
              {
                name: "Jus fruits rouges",
                text: "Jus frais aux fruits rouges et mûres, servi glacé à emporter dans notre coffee shop.",
                img: "/images/smoothie-fruits-rouges.jpeg",
                alt: "Jus frais aux fruits rouges Miw Pew Café El Jadida",
              },
              {
                name: "Cocktail étagé",
                text: "Cocktail de fruits maison en couches mangue et fruits rouges, citron frais sur le verre.",
                img: "/images/boisson-soleil.jpeg",
                alt: "Cocktail de fruits étagé sans alcool Miw Pew Café El Jadida",
              },
              {
                name: "Frappuccino Caramel",
                text: "Café glacé onctueux, sauce caramel généreuse et chantilly — un café gourmand à emporter.",
                img: "/images/milkshake-caramel.jpeg",
                alt: "Frappuccino caramel et milkshake gourmand Miw Pew Café El Jadida",
              },
              {
                name: "Café Signature",
                text: "Un café intense en verre, mousse dorée et notes caramélisées, servi façon coffee shop.",
                img: "/images/espresso.jpeg",
                alt: "Café Miw Pew Café El Jadida servi en verre",
              },
            ].map((d, i) => (
              <Reveal
                key={d.name}
                as="article"
                delay={i * 80}
                className="group glass-card overflow-hidden rounded-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/70"
              >
                <div className="overflow-hidden">
                  <img
                    src={d.img}
                    width={800}
                    height={600}
                    loading="lazy"
                    alt={d.alt}
                    className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-cream group-hover:text-gold">
                    {d.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand/75">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* GALERIE */}
      <section id="galerie" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">Galerie</p>
            <h2 className="mt-3 font-display text-3xl text-sand sm:text-4xl">
              L'univers Miw Pew en images
            </h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </Reveal>

          <Reveal className="relative mt-12">
            <div
              ref={galleryRef}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 pr-4 [scrollbar-width:thin] [scrollbar-color:var(--gold)_transparent]"
              aria-label="Carrousel des créations Miw Pew Café"
            >
              {GALLERY.map((g) => (
                <article
                  key={g.src}
                  className="group relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-gold/30 bg-charcoal shadow-2xl sm:w-[330px]"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ src: g.src, alt: g.alt })}
                    className="block w-full cursor-zoom-in text-left"
                    aria-label={`Agrandir l'image : ${g.alt}`}
                  >
                    <img
                      src={g.src}
                      width={900}
                      height={1200}
                      loading="lazy"
                      alt={g.alt}
                      className="h-[430px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/65 to-transparent px-5 pb-5 pt-16">
                      <p className="font-display text-2xl text-cream">{g.title}</p>
                      <p className="mt-1 text-xs tracking-[0.18em] text-gold uppercase">
                        Miw Pew Café
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => scrollGallery("previous")}
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink"
                aria-label="Photo précédente"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => scrollGallery("next")}
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink"
                aria-label="Photo suivante"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AMBIANCE */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <img
          src={AMBIANCE_IMAGE}
          width={1600}
          height={1000}
          loading="lazy"
          alt="Ambiance conviviale et artistique du café Miw Pew à El Jadida"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/85" />
        <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl leading-snug text-sand sm:text-4xl lg:text-5xl">
            Plus qu'un café, un moment à partager.
          </h2>
          <div className="gold-line mx-auto mt-6 w-32" />
          <p className="mt-6 leading-relaxed text-cream/85">
            Chez Miw Pew Café, chaque boisson est préparée pour accompagner vos
            moments de détente. Entre amis, en famille ou simplement pour une pause
            café, profitez d'une ambiance chaleureuse, artistique et conviviale.
          </p>
        </Reveal>
      </section>

      {/* POURQUOI */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-sand sm:text-4xl">
              Pourquoi choisir Miw Pew Café à El Jadida ?
            </h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal
                key={w.title}
                as="article"
                delay={i * 90}
                className="glass-card rounded-sm p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="text-3xl" aria-hidden="true">
                  {w.emoji}
                </div>
                <h3 className="mt-4 font-display text-xl text-cream">{w.title}</h3>
                <p className="mt-3 text-sm text-sand/75">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCALISATION */}
      <section id="localisation" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-sand sm:text-4xl">
              Où nous trouver ?
            </h2>
            <p className="mt-3 text-cream/80">Miw Pew Café — El Jadida, Maroc</p>
            <div className="gold-line mx-auto mt-5 w-40" />
          </Reveal>
          <Reveal delay={100} className="mt-10 overflow-hidden rounded-2xl border border-gold/40">
            <iframe
              title="Carte Google Maps du coffee shop Miw Pew Café à El Jadida"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[440px]"
            />
          </Reveal>
          <Reveal delay={160} className="mt-8 text-center">
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-primary"
            >
              <MapPinIcon /> Itinéraire Google Maps
            </a>
          </Reveal>
        </div>
      </section>

      {/* CTA CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-charcoal py-24">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(120deg, transparent 49%, var(--gold) 50%, transparent 51%)",
          }}
        />
        <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl text-sand sm:text-4xl lg:text-5xl">
            Une envie de café, jus ou cocktail ?
          </h2>
          <p className="mt-5 text-cream/85">
            Passez chez Miw Pew Café et profitez d'un moment gourmand dans une
            ambiance unique.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-wa w-full sm:w-auto"
            >
              <WhatsAppIcon /> Commander / Contacter sur WhatsApp
            </a>
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-outline w-full sm:w-auto"
            >
              <MapPinIcon /> Voir notre emplacement
            </a>
            <a
              href={INSTA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-primary w-full sm:w-auto"
            >
              <InstagramIcon /> Instagram
            </a>
          </div>
        </Reveal>
      </section>

      {/* INSTAGRAM */}
      <section className="py-20">
        <Reveal className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <InstagramIcon className="mx-auto h-8 w-8 text-gold" />
          <h2 className="mt-4 font-display text-3xl text-sand">
            Suivez Miw Pew Café sur Instagram
          </h2>
          <p className="mt-3 text-lg text-cream/85">@miw_pew_coffee_shop</p>
          <div className="gold-line mx-auto mt-5 w-32" />
          <a
            href={INSTA}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-outline mt-7"
          >
            Voir notre Instagram
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gold/25 bg-ink py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-14 w-14" />
              <span className="font-display text-2xl text-cream">
                Miw Pew <span className="text-gold">Café</span>
              </span>
            </div>
            <p className="mt-5 font-display text-lg text-cream">
              Miw Pew Café — Coffee Shop à El Jadida
            </p>
            <p className="mt-3 max-w-md text-sm text-sand/70">
              Jus frais, cocktails, mojitos, smoothies, milkshakes, cafés, thés et
              boissons fraîches dans une ambiance conviviale.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-gold">
              <MapPinIcon className="h-4 w-4" /> El Jadida, Maroc
            </p>
          </div>

          <nav aria-label="Liens du pied de page">
            <h3 className="font-display text-lg text-gold">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm text-sand/75">
              {[
                { label: "Accueil", href: "#accueil" },
                { label: "Boissons", href: "#boissons" },
                { label: "Galerie", href: "#galerie" },
                { label: "Google Maps", href: MAPS },
                { label: "WhatsApp", href: WA },
                { label: "Instagram", href: INSTA },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-lg text-gold">Nous suivre</h3>
            <div className="mt-4 flex gap-3">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Miw Pew Café"
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={INSTA}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Miw Pew Café"
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon />
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Localisation Google Maps Miw Pew Café El Jadida"
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <MapPinIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
          <div className="gold-line w-full opacity-50" />
          <p className="mt-5 text-center text-xs text-sand/50">
            © {new Date().getFullYear()} Miw Pew Café — Coffee shop, jus frais et
            cocktails à El Jadida, Maroc.
          </p>
        </div>
      </footer>

      {/* Bouton WhatsApp flottant mobile */}
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Miw Pew Café sur WhatsApp"
        className="btn-base btn-wa fixed bottom-5 right-5 z-40 h-14 w-14 p-0 shadow-lg lg:hidden"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>

      {/* Lightbox galerie */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[85vh] max-w-full rounded-sm border border-gold/40 object-contain"
          />
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Fermer l'image"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
