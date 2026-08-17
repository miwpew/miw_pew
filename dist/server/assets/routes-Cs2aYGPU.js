import { n as HERO_IMAGE, r as INSTA } from "./router-Bzc3bKaP.js";
import { useEffect, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/Reveal.tsx
function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
	const ref = useRef(null);
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver((entries) => {
			if (entries[0]?.isIntersecting) {
				setVisible(true);
				io.disconnect();
			}
		}, {
			threshold: .12,
			rootMargin: "0px 0px -60px 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ jsx(Tag, {
		ref,
		"data-visible": visible ? "true" : "false",
		style: { transitionDelay: `${delay}ms` },
		className: `reveal ${className}`,
		children
	});
}
//#endregion
//#region src/components/icons.tsx
function WhatsAppIcon({ className = "h-5 w-5" }) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		className,
		children: /* @__PURE__ */ jsx("path", { d: "M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.05 2.85 1.2 3.05.15.2 2.07 3.31 5.03 4.51 2.96 1.2 2.96.8 3.5.75.53-.05 1.73-.71 1.98-1.39.25-.68.25-1.26.17-1.39-.07-.12-.27-.2-.57-.35zM12.05 22h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37A9.86 9.86 0 0 1 2.1 11.9C2.1 6.45 6.55 2 12.06 2c2.65 0 5.14 1.03 7.01 2.9a9.82 9.82 0 0 1 2.9 7.01c0 5.45-4.46 9.9-9.92 9.9zM20.5 3.49A11.78 11.78 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.89c0 2.09.55 4.13 1.59 5.93L0 24l6.35-1.66a11.86 11.86 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.17-3.45-8.41z" })
	});
}
function InstagramIcon({ className = "h-5 w-5" }) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		className,
		children: /* @__PURE__ */ jsx("path", { d: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.71-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.71 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" })
	});
}
function MapPinIcon({ className = "h-5 w-5" }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		className,
		children: [/* @__PURE__ */ jsx("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }), /* @__PURE__ */ jsx("circle", {
			cx: "12",
			cy: "10",
			r: "3"
		})]
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var WA = "https://wa.me/212665625504";
var MAPS = "https://share.google/SJJfwj3wkZeTxFypA";
var MAPS_EMBED = "https://www.google.com/maps?q=Miw+Pew+Coffee+Shop,+El+Jadida,+Maroc&hl=fr&z=15&output=embed";
var LOGO_URL = "/images/miw-pew-logo.png";
var AMBIANCE_IMAGE = "/images/cocktail-orange.jpeg";
var NAV = [
	{
		label: "Accueil",
		href: "#accueil"
	},
	{
		label: "Notre Café",
		href: "#notre-cafe"
	},
	{
		label: "Boissons",
		href: "#boissons"
	},
	{
		label: "Galerie",
		href: "#galerie"
	},
	{
		label: "Localisation",
		href: "#localisation"
	},
	{
		label: "Contact",
		href: "#contact"
	}
];
var MENU = [
	{
		title: "Nos cafés",
		items: [
			{
				name: "Espresso Solo",
				price: "8.00"
			},
			{
				name: "Espresso Double",
				price: "10.00"
			},
			{
				name: "Café Américain",
				price: "8.00"
			},
			{
				name: "Café Crème",
				price: "7.00"
			},
			{
				name: "Chocolat",
				price: "7.00"
			},
			{
				name: "Chocolat Double",
				price: "8.00"
			},
			{
				name: "Cappuccino Italien",
				price: "10.00"
			},
			{
				name: "Cappuccino avec Crème Chantilly",
				price: "12.00"
			},
			{
				name: "Moka Viennois",
				price: "13.00"
			},
			{
				name: "Cappuccino Caramel",
				price: "10.00"
			},
			{
				name: "Verveine (eau ou lait)",
				price: "6.00"
			},
			{
				name: "Thé : eau",
				price: "10.00"
			},
			{
				name: "Infusion (Lipton, English, Citron)",
				price: "10.00"
			},
			{
				name: "Nano Banana",
				price: "9.00"
			}
		]
	},
	{
		title: "Nos cafés glacés",
		items: [
			{
				name: "Frappuccino Chocolat",
				price: "11.00"
			},
			{
				name: "Frappuccino Caramel",
				price: "11.00"
			},
			{
				name: "Frappuccino Nutella",
				price: "13.00"
			},
			{
				name: "Frappuccino Oréo",
				price: "13.00"
			},
			{
				name: "Frappuccino M&Ms (avec Chantilly)",
				price: "15.00"
			}
		]
	},
	{
		title: "Nos mojitos Miw Pew",
		items: [
			{
				name: "Mojito Citron",
				price: "15.00"
			},
			{
				name: "Mojito Fraise",
				price: "18.00"
			},
			{
				name: "Mojito Pêche",
				price: "18.00"
			},
			{
				name: "Mojito Red Bull",
				price: "25.00"
			},
			{
				name: "Mojito Black Red",
				price: "27.00"
			}
		]
	},
	{
		title: "Nos jus de fruits (saison)",
		items: [
			{
				name: "Jus d'Orange",
				price: "13.00"
			},
			{
				name: "Jus de Citron",
				price: "11.00"
			},
			{
				name: "Jus de Pomme",
				price: "10.00"
			},
			{
				name: "Jus de Banane",
				price: "10.00"
			},
			{
				name: "Jus de Mangue",
				price: "15.00"
			},
			{
				name: "Jus d'Avocat",
				price: "13.00"
			},
			{
				name: "Jus de Fraise",
				price: "15.00"
			},
			{
				name: "Cocktail de Fruits jus d'Ananas",
				price: "18.00"
			},
			{
				name: "Jus de Pêche",
				price: "16.00"
			},
			{
				name: "Jus d'Orange Avocat",
				price: "17.00"
			},
			{
				name: "Jus fruits secs",
				price: "20.00"
			}
		]
	},
	{
		title: "Nos cocktails",
		items: [
			{
				name: "Fleurs d'Amour",
				price: "23.00",
				detail: "Fraise, mangue, Ariana"
			},
			{
				name: "Virgin Colada",
				price: "23.00",
				detail: "Lait de coco, ananas"
			},
			{
				name: "Bora Bora",
				price: "25.00",
				detail: "Ananas, fruit de la passion, citron, grenadine"
			},
			{
				name: "Cocktail Malibo",
				price: "25.00",
				detail: "Ananas, grenadine"
			},
			{
				name: "Za3Za3",
				price: "28.00",
				detail: "Cigar, avocat, fruits secs, Oreo, banane, chocolat"
			}
		]
	},
	{
		title: "Nos smoothies",
		items: [
			{
				name: "Mango Tango (saison)",
				price: "27.00",
				detail: "Mangue, orange, pomme, banane"
			},
			{
				name: "Lazy Kiwi (saison)",
				price: "27.00",
				detail: "Kiwi, orange, pomme, banane"
			},
			{
				name: "Fresa Tropical (saison)",
				price: "27.00",
				detail: "Fraise, mangue, orange"
			}
		]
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
			{ name: "Ice Vanilla Latte" }
		]
	}
];
var WHY = [
	{
		emoji: "☕",
		title: "Café & boissons chaudes",
		text: "Des cafés préparés pour vos pauses gourmandes."
	},
	{
		emoji: "🍹",
		title: "Cocktails & mojitos",
		text: "Des boissons fraîches, colorées et rafraîchissantes."
	},
	{
		emoji: "🍓",
		title: "Jus & smoothies",
		text: "Des jus frais, naturels et smoothies fruités."
	},
	{
		emoji: "🤝",
		title: "Ambiance conviviale",
		text: "Un espace idéal pour se retrouver entre amis ou en famille."
	}
];
var GALLERY = [
	{
		src: "/images/cocktail-bleu.jpeg",
		alt: "Cocktail bleu au kiwi du Miw Pew Café",
		title: "Cocktail bleu kiwi"
	},
	{
		src: "/images/mojito-kiwi.jpeg",
		alt: "Mojito bleu kiwi du Miw Pew Café",
		title: "Mojito kiwi"
	},
	{
		src: "/images/cocktail-orange.jpeg",
		alt: "Cocktail orange fruité du Miw Pew Café",
		title: "Cocktail orange"
	},
	{
		src: "/images/smoothie-fruits-rouges.jpeg",
		alt: "Smoothie aux fruits rouges du Miw Pew Café",
		title: "Smoothie fruits rouges"
	},
	{
		src: "/images/boisson-soleil.jpeg",
		alt: "Boisson fruitée aux agrumes du Miw Pew Café",
		title: "Boisson soleil"
	},
	{
		src: "/images/milkshake-caramel.jpeg",
		alt: "Milkshake caramel du Miw Pew Café",
		title: "Milkshake caramel"
	},
	{
		src: "/images/smoothie-mangue.jpeg",
		alt: "Smoothie mangue du Miw Pew Café",
		title: "Smoothie mangue"
	},
	{
		src: "/images/cocktail-citron.jpeg",
		alt: "Cocktail citron du Miw Pew Café",
		title: "Cocktail citron"
	}
];
function Logo({ className = "h-12 w-12" }) {
	return /* @__PURE__ */ jsx("img", {
		src: LOGO_URL,
		width: 96,
		height: 96,
		alt: "Logo Miw Pew Café — coffee shop à El Jadida",
		className: `${className} rounded-full object-cover ring-1 ring-gold/50`
	});
}
function Index() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const [lightbox, setLightbox] = useState(null);
	const galleryRef = useRef(null);
	const scrollGallery = (direction) => {
		galleryRef.current?.scrollBy({
			left: direction === "next" ? 360 : -360,
			behavior: "smooth"
		});
	};
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen overflow-x-hidden bg-ink text-sand",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-gold/25 bg-ink/90 backdrop-blur-md" : "bg-transparent"}`,
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:py-4",
					children: [
						/* @__PURE__ */ jsxs("a", {
							href: "#accueil",
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ jsx(Logo, { className: "h-11 w-11 shrink-0" }), /* @__PURE__ */ jsxs("span", {
								className: "truncate font-display text-xl tracking-wide text-cream sm:text-2xl",
								children: ["Miw Pew ", /* @__PURE__ */ jsx("span", {
									className: "text-gold",
									children: "Café"
								})]
							})]
						}),
						/* @__PURE__ */ jsx("nav", {
							className: "hidden items-center gap-6 lg:flex",
							"aria-label": "Navigation principale",
							children: NAV.map((n) => /* @__PURE__ */ jsx("a", {
								href: n.href,
								className: "relative text-sm text-cream/85 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:text-gold hover:after:w-full",
								children: n.label
							}, n.href))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ jsxs("a", {
									href: WA,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn-base btn-wa px-4 py-2 text-sm",
									"aria-label": "Contacter Miw Pew Café sur WhatsApp",
									children: [/* @__PURE__ */ jsx(WhatsAppIcon, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", {
										className: "hidden sm:inline",
										children: "WhatsApp"
									})]
								}),
								/* @__PURE__ */ jsxs("a", {
									href: MAPS,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn-base btn-outline hidden px-4 py-2 text-sm md:inline-flex",
									children: [/* @__PURE__ */ jsx(MapPinIcon, { className: "h-4 w-4" }), "Nous trouver"]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setOpen((v) => !v),
									"aria-label": "Ouvrir le menu",
									"aria-expanded": open,
									className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 text-gold lg:hidden",
									children: [/* @__PURE__ */ jsx("span", {
										className: "sr-only",
										children: "Menu"
									}), /* @__PURE__ */ jsx("svg", {
										viewBox: "0 0 24 24",
										className: "h-5 w-5",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										children: open ? /* @__PURE__ */ jsx("path", { d: "M6 6l12 12M18 6L6 18" }) : /* @__PURE__ */ jsx("path", { d: "M4 7h16M4 12h16M4 17h16" })
									})]
								})
							]
						})
					]
				}), open && /* @__PURE__ */ jsxs("nav", {
					className: "border-t border-gold/20 bg-ink/97 px-4 pb-6 pt-2 backdrop-blur-md lg:hidden",
					"aria-label": "Navigation mobile",
					children: [/* @__PURE__ */ jsx("ul", {
						className: "flex flex-col",
						children: NAV.map((n) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: n.href,
							onClick: () => setOpen(false),
							className: "block border-b border-gold/10 py-3 font-display text-lg text-cream hover:text-gold",
							children: n.label
						}) }, n.href))
					}), /* @__PURE__ */ jsxs("a", {
						href: MAPS,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "btn-base btn-outline mt-4 w-full",
						children: [/* @__PURE__ */ jsx(MapPinIcon, { className: "h-4 w-4" }), " Nous trouver"]
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				id: "accueil",
				className: "relative flex min-h-screen items-center overflow-hidden",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: HERO_IMAGE,
						width: 1200,
						height: 1600,
						alt: "Cocktail frais coloré servi au coffee shop Miw Pew Café à El Jadida",
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink" }),
					/* @__PURE__ */ jsx("div", {
						className: "absolute inset-0 opacity-25",
						style: { backgroundImage: "linear-gradient(115deg, transparent 48%, var(--gold) 49%, transparent 50%), linear-gradient(65deg, transparent 68%, var(--gold) 69%, transparent 70%)" }
					}),
					/* @__PURE__ */ jsx("div", {
						className: "relative mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:pt-40",
						children: /* @__PURE__ */ jsxs(Reveal, {
							className: "max-w-3xl",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ jsx(Logo, { className: "h-16 w-16 sm:h-20 sm:w-20" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
										className: "font-display text-lg tracking-[0.35em] text-gold uppercase",
										children: "Miw Pew Café"
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs tracking-widest text-cream/70 uppercase",
										children: "Coffee shop · El Jadida, Maroc"
									})] })]
								}),
								/* @__PURE__ */ jsx("div", { className: "gold-line mt-6 w-40" }),
								/* @__PURE__ */ jsxs("h1", {
									className: "mt-6 font-display text-4xl leading-tight text-sand sm:text-5xl lg:text-6xl",
									children: [
										"Votre pause café, jus & cocktails à",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-gold",
											children: "El Jadida"
										})
									]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-4 text-base text-cream/90 sm:text-lg",
									children: "Jus frais • Cocktails • Mojitos • Smoothies • Milkshakes • Café • Thé"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-5 max-w-2xl text-sm leading-relaxed text-sand/75 sm:text-base",
									children: "Bienvenue chez Miw Pew Café, votre coffee shop convivial à El Jadida. Découvrez nos boissons fraîches, jus naturels, cocktails sans alcool, mojitos, smoothies, milkshakes et cafés dans une ambiance artistique et chaleureuse."
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-8 flex flex-col gap-3 sm:flex-row",
									children: [/* @__PURE__ */ jsxs("a", {
										href: WA,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "btn-base btn-wa w-full sm:w-auto",
										children: [/* @__PURE__ */ jsx(WhatsAppIcon, {}), " WhatsApp"]
									}), /* @__PURE__ */ jsxs("a", {
										href: MAPS,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "btn-base btn-outline w-full sm:w-auto",
										children: [/* @__PURE__ */ jsx(MapPinIcon, {}), " Voir sur Google Maps"]
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				id: "notre-cafe",
				className: "bg-charcoal py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16",
					children: [/* @__PURE__ */ jsx(Reveal, {
						className: "art-frame overflow-hidden rounded-sm",
						children: /* @__PURE__ */ jsx("img", {
							src: AMBIANCE_IMAGE,
							width: 900,
							height: 1200,
							loading: "lazy",
							alt: "Café Miw Pew Café El Jadida servi devant la décoration artistique du coffee shop",
							className: "h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105 lg:h-[540px]"
						})
					}), /* @__PURE__ */ jsxs(Reveal, {
						delay: 120,
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs tracking-[0.3em] text-gold uppercase",
								children: "Bienvenue"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-3xl text-sand sm:text-4xl",
								children: "Bienvenue chez Miw Pew Café"
							}),
							/* @__PURE__ */ jsx("div", { className: "gold-line mt-5 w-28" }),
							/* @__PURE__ */ jsx("p", {
								className: "mt-6 leading-relaxed text-sand/80",
								children: "Miw Pew Café vous accueille dans une ambiance conviviale, chaleureuse et artistique à El Jadida. Venez déguster un café, un jus frais, un jus naturel, un cocktail sans alcool, un mojito, un smoothie, un milkshake ou une boisson fraîche."
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "mt-8 flex flex-wrap gap-2",
								children: [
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
									"Moment de détente"
								].map((t) => /* @__PURE__ */ jsx("li", {
									className: "rounded-full border border-gold/35 px-3 py-1 text-xs text-cream/85 transition-colors hover:border-gold hover:text-gold",
									children: t
								}, t))
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "boissons",
				className: "py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs(Reveal, {
						className: "text-center",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs tracking-[0.3em] text-gold uppercase",
								children: "La carte"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-3xl text-sand sm:text-4xl",
								children: "Nos boissons"
							}),
							/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-40" }),
							/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-5 max-w-2xl text-sm text-sand/70",
								children: "Le vrai menu de Miw Pew Café : cafés, cafés glacés, mojitos, jus de fruits de saison, cocktails sans alcool et smoothies préparés à El Jadida."
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-12 grid gap-6 lg:grid-cols-2",
						children: MENU.map((cat, i) => /* @__PURE__ */ jsxs(Reveal, {
							as: "article",
							delay: i % 2 * 90,
							className: "group glass-card rounded-sm p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 sm:p-8",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-display text-2xl text-cream group-hover:text-gold",
									children: cat.title
								}),
								/* @__PURE__ */ jsx("div", { className: "gold-line mt-3 w-16 transition-all duration-500 group-hover:w-full" }),
								/* @__PURE__ */ jsx("ul", {
									className: "mt-5 space-y-3",
									children: cat.items.map((it) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-baseline gap-3",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "text-sm text-sand/90",
												children: it.name
											}),
											/* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 border-b border-dotted border-gold/30" }),
											it.price && /* @__PURE__ */ jsxs("span", {
												className: "shrink-0 text-sm font-medium text-gold",
												children: [it.price, " dh"]
											})
										]
									}), it.detail && /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs text-sand/55",
										children: it.detail
									})] }, it.name))
								})
							]
						}, cat.title))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				className: "bg-charcoal py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs(Reveal, {
						className: "text-center",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs tracking-[0.3em] text-gold uppercase",
								children: "Premium"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-3xl text-sand sm:text-4xl",
								children: "Les créations Miw Pew"
							}),
							/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-40" })
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							{
								name: "Mojito Miw Pew",
								text: "Mojito frais et pétillant, kiwi et glaçons, en dégradé bleu — de Mojito Citron à Mojito Black Red.",
								img: "/images/mojito-kiwi.jpeg",
								alt: "Mojito bleu sans alcool au kiwi, Miw Pew Café El Jadida"
							},
							{
								name: "Smoothie Fresa Tropical",
								text: "Fraise, mangue et orange, servi avec kiwi et orange frais : un smoothie de saison à El Jadida.",
								img: "/images/smoothie-mangue.jpeg",
								alt: "Smoothie fruité Fresa Tropical Miw Pew Café El Jadida"
							},
							{
								name: "Jus fruits rouges",
								text: "Jus frais aux fruits rouges et mûres, servi glacé à emporter dans notre coffee shop.",
								img: "/images/smoothie-fruits-rouges.jpeg",
								alt: "Jus frais aux fruits rouges Miw Pew Café El Jadida"
							},
							{
								name: "Cocktail étagé",
								text: "Cocktail de fruits maison en couches mangue et fruits rouges, citron frais sur le verre.",
								img: "/images/boisson-soleil.jpeg",
								alt: "Cocktail de fruits étagé sans alcool Miw Pew Café El Jadida"
							},
							{
								name: "Frappuccino Caramel",
								text: "Café glacé onctueux, sauce caramel généreuse et chantilly — un café gourmand à emporter.",
								img: "/images/milkshake-caramel.jpeg",
								alt: "Frappuccino caramel et milkshake gourmand Miw Pew Café El Jadida"
							},
							{
								name: "Café Signature",
								text: "Un café intense en verre, mousse dorée et notes caramélisées, servi façon coffee shop.",
								img: "/images/espresso.jpeg",
								alt: "Café Miw Pew Café El Jadida servi en verre"
							}
						].map((d, i) => /* @__PURE__ */ jsxs(Reveal, {
							as: "article",
							delay: i * 80,
							className: "group glass-card overflow-hidden rounded-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/70",
							children: [/* @__PURE__ */ jsx("div", {
								className: "overflow-hidden",
								children: /* @__PURE__ */ jsx("img", {
									src: d.img,
									width: 800,
									height: 600,
									loading: "lazy",
									alt: d.alt,
									className: "h-60 w-full object-cover transition-transform duration-700 group-hover:scale-110"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "p-6",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "font-display text-2xl text-cream group-hover:text-gold",
									children: d.name
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-3 text-sm leading-relaxed text-sand/75",
									children: d.text
								})]
							})]
						}, d.name))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "galerie",
				className: "py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs(Reveal, {
						className: "text-center",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs tracking-[0.3em] text-gold uppercase",
								children: "Galerie"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-3xl text-sand sm:text-4xl",
								children: "L'univers Miw Pew en images"
							}),
							/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-40" })
						]
					}), /* @__PURE__ */ jsxs(Reveal, {
						className: "relative mt-12",
						children: [/* @__PURE__ */ jsx("div", {
							ref: galleryRef,
							className: "flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 pr-4 [scrollbar-width:thin] [scrollbar-color:var(--gold)_transparent]",
							"aria-label": "Carrousel des créations Miw Pew Café",
							children: GALLERY.map((g) => /* @__PURE__ */ jsx("article", {
								className: "group relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-gold/30 bg-charcoal shadow-2xl sm:w-[330px]",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setLightbox({
										src: g.src,
										alt: g.alt
									}),
									className: "block w-full cursor-zoom-in text-left",
									"aria-label": `Agrandir l'image : ${g.alt}`,
									children: [/* @__PURE__ */ jsx("img", {
										src: g.src,
										width: 900,
										height: 1200,
										loading: "lazy",
										alt: g.alt,
										className: "h-[430px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
									}), /* @__PURE__ */ jsxs("div", {
										className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/65 to-transparent px-5 pb-5 pt-16",
										children: [/* @__PURE__ */ jsx("p", {
											className: "font-display text-2xl text-cream",
											children: g.title
										}), /* @__PURE__ */ jsx("p", {
											className: "mt-1 text-xs tracking-[0.18em] text-gold uppercase",
											children: "Miw Pew Café"
										})]
									})]
								})
							}, g.src))
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-3 flex items-center justify-end gap-3",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollGallery("previous"),
								className: "grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink",
								"aria-label": "Photo précédente",
								children: /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "←"
								})
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollGallery("next"),
								className: "grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink",
								"aria-label": "Photo suivante",
								children: /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "→"
								})
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden py-24 lg:py-32",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: AMBIANCE_IMAGE,
						width: 1600,
						height: 1e3,
						loading: "lazy",
						alt: "Ambiance conviviale et artistique du café Miw Pew à El Jadida",
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-ink/85" }),
					/* @__PURE__ */ jsxs(Reveal, {
						className: "relative mx-auto max-w-3xl px-4 text-center sm:px-6",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "font-display text-3xl leading-snug text-sand sm:text-4xl lg:text-5xl",
								children: "Plus qu'un café, un moment à partager."
							}),
							/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-6 w-32" }),
							/* @__PURE__ */ jsx("p", {
								className: "mt-6 leading-relaxed text-cream/85",
								children: "Chez Miw Pew Café, chaque boisson est préparée pour accompagner vos moments de détente. Entre amis, en famille ou simplement pour une pause café, profitez d'une ambiance chaleureuse, artistique et conviviale."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "bg-charcoal py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs(Reveal, {
						className: "text-center",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-display text-3xl text-sand sm:text-4xl",
							children: "Pourquoi choisir Miw Pew Café à El Jadida ?"
						}), /* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-40" })]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
						children: WHY.map((w, i) => /* @__PURE__ */ jsxs(Reveal, {
							as: "article",
							delay: i * 90,
							className: "glass-card rounded-sm p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/60",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "text-3xl",
									"aria-hidden": "true",
									children: w.emoji
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-4 font-display text-xl text-cream",
									children: w.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-3 text-sm text-sand/75",
									children: w.text
								})
							]
						}, w.title))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "localisation",
				className: "py-20 lg:py-28",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [
						/* @__PURE__ */ jsxs(Reveal, {
							className: "text-center",
							children: [
								/* @__PURE__ */ jsx("h2", {
									className: "font-display text-3xl text-sand sm:text-4xl",
									children: "Où nous trouver ?"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-3 text-cream/80",
									children: "Miw Pew Café — El Jadida, Maroc"
								}),
								/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-40" })
							]
						}),
						/* @__PURE__ */ jsx(Reveal, {
							delay: 100,
							className: "mt-10 overflow-hidden rounded-2xl border border-gold/40",
							children: /* @__PURE__ */ jsx("iframe", {
								title: "Carte Google Maps du coffee shop Miw Pew Café à El Jadida",
								src: MAPS_EMBED,
								loading: "lazy",
								referrerPolicy: "no-referrer-when-downgrade",
								className: "h-[320px] w-full border-0 sm:h-[440px]"
							})
						}),
						/* @__PURE__ */ jsx(Reveal, {
							delay: 160,
							className: "mt-8 text-center",
							children: /* @__PURE__ */ jsxs("a", {
								href: MAPS,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "btn-base btn-primary",
								children: [/* @__PURE__ */ jsx(MapPinIcon, {}), " Itinéraire Google Maps"]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				id: "contact",
				className: "relative overflow-hidden bg-charcoal py-24",
				children: [/* @__PURE__ */ jsx("div", {
					className: "absolute inset-0 opacity-20",
					style: { backgroundImage: "linear-gradient(120deg, transparent 49%, var(--gold) 50%, transparent 51%)" }
				}), /* @__PURE__ */ jsxs(Reveal, {
					className: "relative mx-auto max-w-3xl px-4 text-center sm:px-6",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-display text-3xl text-sand sm:text-4xl lg:text-5xl",
							children: "Une envie de café, jus ou cocktail ?"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-5 text-cream/85",
							children: "Passez chez Miw Pew Café et profitez d'un moment gourmand dans une ambiance unique."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center",
							children: [
								/* @__PURE__ */ jsxs("a", {
									href: WA,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn-base btn-wa w-full sm:w-auto",
									children: [/* @__PURE__ */ jsx(WhatsAppIcon, {}), " Commander / Contacter sur WhatsApp"]
								}),
								/* @__PURE__ */ jsxs("a", {
									href: MAPS,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn-base btn-outline w-full sm:w-auto",
									children: [/* @__PURE__ */ jsx(MapPinIcon, {}), " Voir notre emplacement"]
								}),
								/* @__PURE__ */ jsxs("a", {
									href: INSTA,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn-base btn-primary w-full sm:w-auto",
									children: [/* @__PURE__ */ jsx(InstagramIcon, {}), " Instagram"]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-20",
				children: /* @__PURE__ */ jsxs(Reveal, {
					className: "mx-auto max-w-2xl px-4 text-center sm:px-6",
					children: [
						/* @__PURE__ */ jsx(InstagramIcon, { className: "mx-auto h-8 w-8 text-gold" }),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-4 font-display text-3xl text-sand",
							children: "Suivez Miw Pew Café sur Instagram"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-lg text-cream/85",
							children: "@miw_pew_coffee_shop"
						}),
						/* @__PURE__ */ jsx("div", { className: "gold-line mx-auto mt-5 w-32" }),
						/* @__PURE__ */ jsx("a", {
							href: INSTA,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "btn-base btn-outline mt-7",
							children: "Voir notre Instagram"
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("footer", {
				className: "border-t border-gold/25 bg-ink py-14",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ jsx(Logo, { className: "h-14 w-14" }), /* @__PURE__ */ jsxs("span", {
									className: "font-display text-2xl text-cream",
									children: ["Miw Pew ", /* @__PURE__ */ jsx("span", {
										className: "text-gold",
										children: "Café"
									})]
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-5 font-display text-lg text-cream",
								children: "Miw Pew Café — Coffee Shop à El Jadida"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 max-w-md text-sm text-sand/70",
								children: "Jus frais, cocktails, mojitos, smoothies, milkshakes, cafés, thés et boissons fraîches dans une ambiance conviviale."
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-4 flex items-center gap-2 text-sm text-gold",
								children: [/* @__PURE__ */ jsx(MapPinIcon, { className: "h-4 w-4" }), " El Jadida, Maroc"]
							})
						] }),
						/* @__PURE__ */ jsxs("nav", {
							"aria-label": "Liens du pied de page",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-display text-lg text-gold",
								children: "Navigation"
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-4 space-y-2 text-sm text-sand/75",
								children: [
									{
										label: "Accueil",
										href: "#accueil"
									},
									{
										label: "Boissons",
										href: "#boissons"
									},
									{
										label: "Galerie",
										href: "#galerie"
									},
									{
										label: "Google Maps",
										href: MAPS
									},
									{
										label: "WhatsApp",
										href: WA
									},
									{
										label: "Instagram",
										href: INSTA
									}
								].map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: l.href,
									className: "hover:text-gold",
									children: l.label
								}) }, l.label))
							})]
						}),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "font-display text-lg text-gold",
							children: "Nous suivre"
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-4 flex gap-3",
							children: [
								/* @__PURE__ */ jsx("a", {
									href: WA,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": "WhatsApp Miw Pew Café",
									className: "grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold",
									children: /* @__PURE__ */ jsx(WhatsAppIcon, {})
								}),
								/* @__PURE__ */ jsx("a", {
									href: INSTA,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": "Instagram Miw Pew Café",
									className: "grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold",
									children: /* @__PURE__ */ jsx(InstagramIcon, {})
								}),
								/* @__PURE__ */ jsx("a", {
									href: MAPS,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": "Localisation Google Maps Miw Pew Café El Jadida",
									className: "grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream transition-colors hover:border-gold hover:text-gold",
									children: /* @__PURE__ */ jsx(MapPinIcon, {})
								})
							]
						})] })
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "mx-auto mt-10 max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsx("div", { className: "gold-line w-full opacity-50" }), /* @__PURE__ */ jsxs("p", {
						className: "mt-5 text-center text-xs text-sand/50",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Miw Pew Café — Coffee shop, jus frais et cocktails à El Jadida, Maroc."
						]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("a", {
				href: WA,
				target: "_blank",
				rel: "noopener noreferrer",
				"aria-label": "Contacter Miw Pew Café sur WhatsApp",
				className: "btn-base btn-wa fixed bottom-5 right-5 z-40 h-14 w-14 p-0 shadow-lg lg:hidden",
				children: /* @__PURE__ */ jsx(WhatsAppIcon, { className: "h-6 w-6" })
			}),
			lightbox && /* @__PURE__ */ jsxs("div", {
				className: "fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-4",
				role: "dialog",
				"aria-modal": "true",
				onClick: () => setLightbox(null),
				children: [/* @__PURE__ */ jsx("img", {
					src: lightbox.src,
					alt: lightbox.alt,
					className: "max-h-[85vh] max-w-full rounded-sm border border-gold/40 object-contain"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setLightbox(null),
					"aria-label": "Fermer l'image",
					className: "absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold",
					children: /* @__PURE__ */ jsx("svg", {
						viewBox: "0 0 24 24",
						className: "h-5 w-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "1.8",
						children: /* @__PURE__ */ jsx("path", { d: "M6 6l12 12M18 6L6 18" })
					})
				})]
			})
		]
	});
}
//#endregion
export { Index as component };
