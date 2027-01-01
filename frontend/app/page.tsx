"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenText,
  Boxes,
  Building2,
  CarFront,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  Cpu,
  FileCheck2,
  Factory,
  GraduationCap,
  HeartPulse,
  House,
  LayoutGrid,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Radio,
  Route,
  ShieldCheck,
  ShoppingBag,
  Ship,
  Moon,
  Sun,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const siteUrl = "https://ospreysglobal.com";
const quoteUrl = `${siteUrl}/contact/#quote`;
const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const logisticsImages = {
  hero: `${assetBasePath}/images/logistics/port-crane.webp`,
  partnerPort: `${assetBasePath}/images/logistics/container-port.webp`,
  partnerYard: `${assetBasePath}/images/logistics/container-yard.webp`,
  request: `${assetBasePath}/images/logistics/container-terminal.webp`,
};

function SectionPhoto({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`section-photo image-reveal ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 760px) 100vw, 40vw"
        className="section-photo-image"
      />
    </figure>
  );
}

const navigation = [
  { label: "Home", href: `${siteUrl}/`, icon: House },
  { label: "About us", href: `${siteUrl}/about/`, icon: Building2 },
  { label: "Services", href: `${siteUrl}/services/`, icon: Boxes },
  { label: "Industries", href: `${siteUrl}/industries/`, icon: Factory },
  { label: "Guides", href: `${siteUrl}/guides/`, icon: BookOpenText },
  { label: "FAQs", href: `${siteUrl}/faqs/`, icon: CircleHelp },
  { label: "Contact us", href: `${siteUrl}/contact/`, icon: Mail },
];

const included = [
  "Ocean and air freight options for each order",
  "Customs documents gathered for a licensed broker",
  "Dispatch and delivery planned before arrival",
  "Purchase orders followed from supplier to stock",
];

const capabilities = [
  {
    title: "Logistics Consulting",
    description:
      "Review routes, suppliers, and costs, then get recommendations in priority order.",
    icon: Route,
  },
  {
    title: "Purchase Order Management",
    description:
      "Keep every order moving from supplier confirmation through delivery.",
    icon: ListChecks,
  },
  {
    title: "Warehousing and Distribution Support",
    description:
      "Define what you need, compare providers, and set up the one you choose.",
    icon: Warehouse,
  },
  {
    title: "Import Readiness Training",
    description:
      "Prepare your team on the documents, roles, and deadlines before a shipment moves.",
    icon: GraduationCap,
  },
  {
    title: "RFID Inventory Tracking",
    description:
      "Speed up inventory counts and see where each item was last scanned.",
    icon: Radio,
  },
  {
    title: "Warehouse Layout Design",
    description:
      "Plan space, racking, and product flow before you invest in them.",
    icon: LayoutGrid,
  },
];

const quoteDetails = [
  "What you buy and which countries it comes from",
  "How often you ship, and how much",
  "Where the goods need to end up",
  "What is going wrong today, if anything",
];

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Map the need",
    description: "Tell us about your goods, routes, volumes, and delivery dates.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Agree the scope",
    description: "We outline the work, timing, and price before anything begins.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Coordinate the work",
    description: "Your point of contact keeps each service and partner aligned.",
  },
  {
    number: "04",
    icon: BadgeCheck,
    title: "Review and adjust",
    description: "We check what is working and update the plan when needs change.",
  },
];

const partnerServices = [
  {
    title: "International Logistics",
    description: "Coordinate freight, customs, local delivery, and storage as one plan.",
    href: `${siteUrl}/international-logistics/`,
    icon: Route,
  },
  {
    title: "Ocean Freight",
    description: "Choose full or shared container space around your target delivery date.",
    href: `${siteUrl}/ocean-freight/`,
    icon: Ship,
  },
  {
    title: "Freight Forwarding",
    description: "Arrange the movement of your shipment between origin and destination.",
    href: `${siteUrl}/freight-forwarding/`,
    icon: Ship,
  },
  {
    title: "Air Freight",
    description: "Move urgent or valuable shipments on a faster schedule.",
    href: `${siteUrl}/air-freight/`,
    icon: PackageCheck,
  },
  {
    title: "Customs Clearance",
    description: "Prepare import entries with a licensed customs brokerage partner.",
    href: `${siteUrl}/customs-clearance/`,
    icon: ClipboardCheck,
  },
  {
    title: "Freight Dispatch and Coordination",
    description: "Keep pickup times, delivery appointments, and updates in sync.",
    href: `${siteUrl}/freight-dispatch/`,
    icon: Truck,
  },
  {
    title: "Drayage and Trucking",
    description: "Coordinate container pickup and ground delivery to the final stop.",
    href: `${siteUrl}/drayage-and-trucking/`,
    icon: Truck,
  },
  {
    title: "Cargo Insurance",
    description: "Explore transit cover for goods while they are on the move.",
    href: `${siteUrl}/cargo-insurance/`,
    icon: ShieldCheck,
  },
];

const reasons = [
  {
    title: "People and systems in sync",
    description:
      "Connect day-to-day logistics decisions with the tools used to track orders and stock.",
    icon: Radio,
  },
  {
    title: "Know the scope up front",
    description:
      "Get a written outline and price so you can decide what to start with.",
    icon: ClipboardCheck,
  },
  {
    title: "Based in New Jersey",
    description:
      "Work with a Branchburg team that understands the region’s import and distribution routes.",
    icon: MapPin,
  },
  {
    title: "Practical, direct advice",
    description:
      "Get a prioritized next step—and a clear answer when a request falls outside our work.",
    icon: BadgeCheck,
  },
];

const industries = [
  { title: "Manufacturing", icon: Factory },
  { title: "Retail and e-commerce", icon: ShoppingBag },
  { title: "Wholesale and distribution", icon: Boxes },
  { title: "Automotive", icon: CarFront },
  { title: "Healthcare and pharmaceuticals", icon: HeartPulse },
  { title: "Electronics", icon: Cpu },
  { title: "Importers and exporters", icon: Building2 },
];

const guides = [
  {
    title: "A shipment’s journey, step by step",
    description:
      "Understand the main decisions between placing an order and receiving the goods.",
    href: `${siteUrl}/how-international-shipping-works/`,
  },
  {
    title: "Getting ready for US customs",
    description:
      "Review common import paperwork, who prepares it, and when it is needed.",
    href: `${siteUrl}/customs-clearance-documents/`,
  },
  {
    title: "Forwarder or customs broker?",
    description:
      "Learn how transport coordination and customs filing fit together.",
    href: `${siteUrl}/freight-forwarder-vs-customs-broker/`,
  },
];

const questions = [
  {
    question: "Who moves the freight and files customs entries?",
    answer:
      "Licensed service partners handle transportation and customs filing. Our team plans the handoffs, coordinates updates, and remains your main contact.",
  },
  {
    question: "How do you price a logistics project?",
    answer:
      "We first confirm the services, route, and shipment details, then provide a written scope and price for you to review.",
  },
  {
    question: "What details help you prepare a quote?",
    answer:
      "Share the origin and destination, what the goods are, approximate size or weight, and when they will be ready. Send what you know, even if some details are still open.",
  },
];

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("ospreys-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDarkMode = savedTheme ? savedTheme === "dark" : prefersDark;

    document.documentElement.dataset.theme = initialDarkMode ? "dark" : "light";
    startTransition(() => setIsDarkMode(initialDarkMode));
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !isDarkMode;
    setIsDarkMode(nextDarkMode);
    document.documentElement.dataset.theme = nextDarkMode ? "dark" : "light";
    window.localStorage.setItem("ospreys-theme", nextDarkMode ? "dark" : "light");
  };

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const pageLoad = gsap.timeline({ defaults: { ease: "power3.out" } });

        pageLoad
          .from(".brand", { y: -12, autoAlpha: 0, duration: 0.55 })
          .from(
            ".desktop-nav a",
            { y: -10, autoAlpha: 0, duration: 0.45, stagger: 0.07 },
            "-=0.32"
          )
          .from(
            ".desktop-theme-toggle, .header-quote, .mobile-menu summary",
            { autoAlpha: 0, duration: 0.45 },
            "-=0.3"
          )
          .from(".hero-photo", { scale: 1.04, autoAlpha: 0, duration: 1.1 }, "-=0.15")
          .from(
            ".hero-reveal",
            { y: 28, autoAlpha: 0, duration: 0.75, stagger: 0.12 },
            "-=0.75"
          )
          .from(
            ".hero-title-reveal",
            {
              clipPath: "inset(100% 0 0 0)",
              yPercent: 18,
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.65"
          )
          .from(
            ".hero-accent",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.8,
              ease: "power3.inOut",
            },
            "-=0.42"
          );

        const sequenceCards = new Set(
          Array.from(
            containerRef.current?.querySelectorAll<HTMLElement>(
              ".scroll-card-sequence > .scroll-reveal"
            ) ?? []
          )
        );
        const cardMotion = gsap.matchMedia();
        const setupPinnedSequence = (
          sectionSelector: string,
          stageSelector: string,
          cardSelector: string,
          pinSection: boolean
        ) => {
          const section = containerRef.current?.querySelector<HTMLElement>(sectionSelector);
          const stage = section?.querySelector<HTMLElement>(stageSelector);
          const cards = stage
            ? Array.from(stage.querySelectorAll<HTMLElement>(cardSelector))
            : [];

          if (!section || !stage || cards.length < 2) return;

          stage.classList.add("is-pinned");
          gsap.set(cards.slice(1), { autoAlpha: 0, y: 28, scale: 0.985 });

          const pinTarget = pinSection ? section : stage;
          const sequence = gsap.timeline({
            scrollTrigger: {
              trigger: pinTarget,
              start: pinSection ? "top top" : "center center",
              end: () => `+=${window.innerHeight * (cards.length - 1)}`,
              pin: pinTarget,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cards.slice(1).forEach((card, index) => {
            sequence
              .to(
                cards[index],
                { autoAlpha: 0, y: -24, scale: 0.985, duration: 0.28, ease: "none" },
                index + 0.65
              )
              .fromTo(
                card,
                { autoAlpha: 0, y: 28, scale: 0.985 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "none" },
                index + 0.68
              );
          });

          return () => stage.classList.remove("is-pinned");
        };

        cardMotion.add("(min-width: 900px) and (min-height: 700px)", () => {
          const cleanupSequences = [
            setupPinnedSequence(
              ".capabilities-section",
              ".capability-sequence",
              ".capability-card",
              true
            ),
            setupPinnedSequence(
              ".partner-services-section",
              ".service-grid.scroll-card-sequence",
              ":scope > .service-card",
              false
            ),
            setupPinnedSequence(
              ".reasons-section",
              ".reason-grid.scroll-card-sequence",
              ":scope > .reason-card",
              false
            ),
          ].filter((cleanup): cleanup is () => void => cleanup !== undefined);

          return () => cleanupSequences.forEach((cleanup) => cleanup());
        });

        cardMotion.add("(max-width: 899px), (max-height: 699px)", () => {
          sequenceCards.forEach((card) => {
            gsap.from(card, {
              y: 24,
              scale: 0.98,
              autoAlpha: 0,
              duration: 0.68,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            });
          });
        });

        const staggeredItems = new Set<HTMLElement>(sequenceCards);

        gsap.utils.toArray<HTMLElement>(".stagger-reveal").forEach((group) => {
          const items = Array.from(group.querySelectorAll<HTMLElement>(".scroll-reveal")).filter(
            (item) => !sequenceCards.has(item)
          );
          items.forEach((item) => staggeredItems.add(item));

          if (items.length === 0) return;

          gsap.from(items, {
            y: 24,
            scale: 0.98,
            autoAlpha: 0,
            duration: 0.68,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".text-reveal").forEach((element) => {
          gsap.from(element, {
            clipPath: "inset(100% 0 0 0)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".image-reveal").forEach((container) => {
          const images = container.querySelectorAll<HTMLElement>("img");
          if (!images.length) return;

          gsap.fromTo(
            images,
            { clipPath: "inset(0 0 0 12%)", scale: 1.1, autoAlpha: 0 },
            {
              clipPath: "inset(0 0 0 0%)",
              scale: 1,
              autoAlpha: 1,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".scroll-reveal").forEach((element) => {
          if (staggeredItems.has(element)) return;

          gsap.from(element, {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          });
        });

        return () => cardMotion.revert();
      });

      return () => motion.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href={`${siteUrl}/`} aria-label="Ospreys Global home">
            <Image
              src={`${siteUrl}/wp-content/themes/ospreys-global/images/logo.png`}
              alt="Ospreys Global"
              width={720}
              height={226}
              priority
              unoptimized
            />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle desktop-theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              aria-pressed={isDarkMode}
              title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
            >
              {isDarkMode ? (
                <Sun aria-hidden="true" size={18} />
              ) : (
                <Moon aria-hidden="true" size={18} />
              )}
            </button>

            <a className="button button-primary header-quote" href={quoteUrl}>
              <span>Get a quote</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>

          <details className="mobile-menu">
            <summary aria-label="Toggle navigation">
              <Menu className="menu-open" aria-hidden="true" size={24} />
              <X className="menu-close" aria-hidden="true" size={24} />
            </summary>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.label} href={item.href}>
                  <item.icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ))}
              <button
                className="theme-toggle mobile-theme-toggle"
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
                aria-pressed={isDarkMode}
              >
                {isDarkMode ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
                <span>{isDarkMode ? "Light mode" : "Dark mode"}</span>
              </button>
              <a className="mobile-quote" href={quoteUrl}>
                Get a quote <ArrowRight aria-hidden="true" size={16} />
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-layout">
            <div className="hero-blue">
              <div className="hero-copy">
                <p className="eyebrow hero-reveal">
                  <span className="eyebrow-dot" />
                  Third-party logistics | Branchburg, New Jersey
                </p>
                <h1 className="hero-title-reveal" id="hero-title">
                  <span className="hero-title-word">Logistics,</span>
                  <br />
                  <span className="hero-title-accent">
                    <span className="hero-title-word">connected</span>{" "}
                    <span className="hero-title-word">end</span>{" "}
                    <span className="hero-title-word">to</span>{" "}
                    <span className="hero-title-word">end</span>
                  </span>
                </h1>
                <span className="hero-accent" aria-hidden="true" />
                <p className="hero-description hero-reveal">
                  We help importers, manufacturers, and retailers coordinate orders, transport, and
                  inventory with one team to call.
                </p>
                <div className="hero-actions hero-reveal">
                  <a className="button button-primary" href={quoteUrl}>
                    Request a quote <ArrowRight aria-hidden="true" size={17} />
                  </a>
                  <a className="text-link text-link-light" href="#partner-services">
                    Explore services <ArrowRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div
                className="hero-photo"
                role="img"
                aria-label="A loaded cargo ship approaching a port"
              >
                <Image
                  src={logisticsImages.hero}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 40vw"
                  className="hero-photo-image"
                />
              </div>
              <div className="hero-caption">
                <span className="caption-line" />
                <span>One team coordinating every handoff.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section content-wrap" aria-labelledby="intro-title">
          <div className="intro-copy scroll-reveal">
            <p className="section-kicker">International logistics</p>
            <h2 className="text-reveal" id="intro-title">
              A complicated journey.
              <br />
              <span className="accent-text">One team coordinating it.</span>
            </h2>
            <p className="intro-lead">
              Ospreys Global is a third-party logistics company in Branchburg, New Jersey. We help
              importers, manufacturers, and retailers plan orders and keep track of their stock.
            </p>
            <p>
              A late order, a crowded warehouse, and a wrong stock count are often the same problem.
              We look at the whole chain, find where you lose time and money, and tell you what to
              fix first.
            </p>
            <p>
              International logistics is everything that has to happen between a supplier in one
              country and a shelf in another: transport, documents, customs, trucking and storage.
              Licensed partners carry out the{" "}
              <a href={`${siteUrl}/freight-forwarding/`}>freight forwarding</a>,{" "}
              <a href={`${siteUrl}/customs-clearance/`}>customs clearance</a> and{" "}
              <a href={`${siteUrl}/drayage-and-trucking/`}>trucking</a>. Our own team handles
              planning, <a href={`${siteUrl}/purchase-order-management/`}>purchase orders</a> and{" "}
              <a href={`${siteUrl}/warehousing-and-distribution-support/`}>
                warehousing support
              </a>
              .
            </p>
            <div className="partner-note hover-panel">
              <span className="note-icon">
                <Check aria-hidden="true" size={17} />
              </span>
              <p>
                Freight, customs and trucking are carried out by our licensed partners. Ospreys
                Global coordinates them and stays your point of contact.
              </p>
            </div>
          </div>

          <aside className="quote-card scroll-reveal hover-panel" aria-labelledby="quote-title">
            <SectionPhoto
              src={logisticsImages.partnerYard}
              alt="Rows of shipping containers arranged across a port yard"
              className="intro-quote-photo"
            />
            <div className="quote-card-top">
              <span className="quote-icon">
                <ClipboardCheck aria-hidden="true" size={22} />
              </span>
              <span className="quote-label">A little detail goes a long way</span>
            </div>
            <h2 id="quote-title">What we need for a quote</h2>
            <ul>
              {quoteDetails.map((detail) => (
                <li key={detail}>
                  <span className="quote-check">
                    <Check aria-hidden="true" size={14} />
                  </span>
                  {detail}
                </li>
              ))}
            </ul>
            <a className="button button-primary quote-cta" href={quoteUrl}>
              Tell us about your shipment
              <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a className="quote-phone" href="tel:+19086668786">
              Or call (908) 666-8786
            </a>
          </aside>
        </section>

        <section className="included-section" aria-labelledby="included-title">
          <div className="content-wrap included-layout">
            <div className="included-heading scroll-reveal">
              <p className="section-kicker">One coordinated service</p>
              <h2 className="text-reveal" id="included-title">
                What’s <span className="accent-text">included</span>
              </h2>
              <p className="included-note hover-panel">
                Every shipment is different. We bring the moving parts into one clear plan, built
                around your order.
              </p>
              <SectionPhoto
                src={logisticsImages.request}
                alt="A container terminal viewed from above"
                className="included-section-photo"
              />
            </div>
            <ul className="included-list stagger-reveal">
              {included.map((item, index) => (
                <li className="included-item scroll-reveal hover-panel" key={item}>
                  <span className="included-number">0{index + 1}</span>
                  <span>{item}</span>
                  <Check className="included-check" aria-hidden="true" size={19} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="services-section partner-services-section"
          id="partner-services"
          aria-labelledby="partner-services-title"
        >
          <div className="content-wrap">
            <div
              className="partner-service-visual scroll-reveal image-reveal"
              role="img"
              aria-label="Container ships and cargo terminals at international ports"
            >
              <div className="partner-service-image-frame partner-service-image-primary">
                <Image
                  src={logisticsImages.partnerPort}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 62vw, 65vw"
                  className="partner-service-image"
                />
              </div>
              <div className="partner-service-image-frame partner-service-image-secondary">
                <Image
                  src={logisticsImages.partnerYard}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 38vw, 35vw"
                  className="partner-service-image"
                />
              </div>
            </div>
            <div className="services-heading scroll-reveal">
              <div>
                <p className="section-kicker">A trusted partner network</p>
                <h2 className="text-reveal" id="partner-services-title">
                  Freight services, <span className="accent-text">coordinated</span>
                </h2>
              </div>
              <a className="text-link" href={`${siteUrl}/services/`}>
                View all services <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <p className="partner-services-intro">
              Licensed providers carry out transportation and customs work. We plan the sequence,
              coordinate the handoffs, and keep you updated.
            </p>
            <div className="service-grid stagger-reveal scroll-card-sequence">
              {partnerServices.map((service, index) => (
                <a
                  className="service-card scroll-reveal hover-panel"
                  href={service.href}
                  key={service.title}
                >
                  <div className="service-card-top">
                    <span className="service-icon">
                      <service.icon aria-hidden="true" size={23} strokeWidth={1.8} />
                    </span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-more">
                    Learn more <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="capabilities-section" aria-labelledby="capabilities-title">
          <div className="content-wrap">
            <div className="capabilities-intro">
              <div className="capabilities-heading scroll-reveal">
                <p className="section-kicker">Our in-house operations team</p>
                <h2 className="text-reveal" id="capabilities-title">
                  Planning and <span className="accent-text">inventory support</span>
                </h2>
                <p>
                  Start with the problem you need to solve. Add other services over time, while
                  keeping one point of contact.
                </p>
              </div>
              <SectionPhoto
                src={logisticsImages.partnerPort}
                alt="Cargo ship and cranes moving freight through a seaport"
                className="capabilities-section-photo"
              />
            </div>
            <div className="capability-sequence">
              {capabilities.map((capability, index) => (
                <article className="capability-card hover-panel" key={capability.title}>
                  <div className="service-card-top">
                    <span className="service-icon">
                      <capability.icon
                        aria-hidden="true"
                        size={23}
                        strokeWidth={1.8}
                      />
                    </span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <a className="service-more" href={quoteUrl}>
                    Ask us about this <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reasons-section" aria-labelledby="reasons-title">
          <div className="content-wrap">
            <div className="services-heading scroll-reveal">
              <div>
                <p className="section-kicker">A practical way to work</p>
                <h2 className="text-reveal" id="reasons-title">
                  Why work with <span className="accent-text">Ospreys</span>
                </h2>
              </div>
              <SectionPhoto
                src={logisticsImages.partnerYard}
                alt="Shipping containers lined up for coordinated freight handling"
                className="reasons-section-photo"
              />
            </div>
            <div className="reason-grid stagger-reveal scroll-card-sequence">
              {reasons.map((reason, index) => (
                <article className="reason-card scroll-reveal hover-panel" key={reason.title}>
                  <div className="service-card-top">
                    <span className="service-icon">
                      <reason.icon aria-hidden="true" size={23} strokeWidth={1.8} />
                    </span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section" id="how-it-works" aria-labelledby="process-title">
          <div className="content-wrap">
            <div className="process-intro">
              <div className="process-heading scroll-reveal">
                <p className="section-kicker section-kicker-light">From supplier to shelf</p>
                <h2 className="text-reveal" id="process-title">
                  How it <span>works</span>
                </h2>
                <p>
                  We confirm what you need and send a written price. Start with one service and add
                  others later, with one point of contact throughout.
                </p>
              </div>
              <SectionPhoto
                src={logisticsImages.partnerPort}
                alt="A cargo ship being handled at an international port"
                className="process-section-photo"
              />
            </div>
            <ol className="steps-grid stagger-reveal">
              {steps.map((step) => (
                <li className="step-card scroll-reveal hover-panel" key={step.number}>
                  <div className="step-topline">
                    <span className="step-number">{step.number}</span>
                    <step.icon className="step-icon" aria-hidden="true" size={25} strokeWidth={1.7} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="industries-section" aria-labelledby="industries-title">
          <div className="content-wrap">
            <div className="services-heading scroll-reveal">
              <div>
                <p className="section-kicker">Different goods, different workflows</p>
                <h2 className="text-reveal" id="industries-title">
                  Logistics shaped around <span className="accent-text">your industry</span>
                </h2>
              </div>
              <a className="text-link" href={`${siteUrl}/industries/`}>
                Explore industries <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <p className="industries-intro">
              Storage, ordering, and delivery needs vary from one business to another. We start
              with the way your operation actually works.
            </p>
            <SectionPhoto
              src={logisticsImages.request}
              alt="An aerial view of a busy container terminal"
              className="industries-section-photo"
            />
            <ul className="industry-grid stagger-reveal">
              {industries.map((industry, index) => (
                <li className="industry-card scroll-reveal hover-panel" key={industry.title}>
                  <industry.icon aria-hidden="true" size={22} strokeWidth={1.8} />
                  <span>{industry.title}</span>
                  <span className="service-index">0{index + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="faq-title">
          <div className="content-wrap faq-layout">
            <div className="faq-intro scroll-reveal">
              <p className="section-kicker">Good to know</p>
              <h2 className="text-reveal" id="faq-title">
                Common
                <br />
                <span className="accent-text">questions</span>
              </h2>
              <p>New to international shipping? Start with a question—or just talk to us.</p>
              <SectionPhoto
                src={logisticsImages.partnerYard}
                alt="A container yard supporting international shipping"
                className="faq-section-photo"
              />
              <a className="text-link" href={`${siteUrl}/faqs/`}>
                Read all FAQs <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="faq-list stagger-reveal">
              {questions.map((item) => (
                <details className="faq-item scroll-reveal hover-panel" key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <ChevronDown className="faq-chevron" aria-hidden="true" size={19} />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section guides-section" aria-labelledby="guides-title">
          <div className="content-wrap">
            <div className="services-heading scroll-reveal">
              <div>
                <p className="section-kicker">Clear answers for your next move</p>
                <h2 className="text-reveal" id="guides-title">
                  Guides for importers and <span className="accent-text">operators</span>
                </h2>
              </div>
              <a className="text-link" href={`${siteUrl}/guides/`}>
                Browse all guides <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <SectionPhoto
              src={logisticsImages.partnerPort}
              alt="Cargo ships and cranes at a port"
              className="guides-section-photo"
            />
            <div className="service-grid stagger-reveal">
              {guides.map((guide, index) => (
                <a
                  className="service-card scroll-reveal hover-panel"
                  href={guide.href}
                  key={guide.title}
                >
                  <div className="service-card-top">
                    <span className="service-icon">
                      <BookOpenText aria-hidden="true" size={23} strokeWidth={1.8} />
                    </span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                  <span className="service-more">
                    Read the guide <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="request-section" id="request-quote" aria-labelledby="request-title">
          <div className="content-wrap request-layout">
            <div className="request-copy scroll-reveal">
              <p className="section-kicker">Tell us what needs to move</p>
              <h2 className="text-reveal" id="request-title">
                Start with the details <span>you have</span>
              </h2>
              <p>
                Share your route, products, timing, or the issue slowing things down. We’ll help
                identify a useful next step.
              </p>
              <a className="button button-primary" href={quoteUrl}>
                Continue to quote request <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
            <aside
              className="request-contact scroll-reveal hover-panel"
              aria-label="Contact and headquarters"
            >
              <div
                className="request-image image-reveal"
                role="img"
                aria-label="An aerial view of a shipping container terminal"
              >
                <Image
                  src={logisticsImages.request}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
              </div>
              <div className="request-contact-details">
                <a href="tel:+19086668786">
                  <Truck aria-hidden="true" size={19} />
                  <span>
                    <small>Call the team</small>
                    (908) 666-8786
                  </span>
                </a>
                <a href="mailto:ops@ospreysglobal.com">
                  <BookOpenText aria-hidden="true" size={19} />
                  <span>
                    <small>Email</small>
                    ops@ospreysglobal.com
                  </span>
                </a>
                <div>
                  <MapPin aria-hidden="true" size={19} />
                  <span>
                    <small>Headquarters</small>
                    US Highway 202 N, Branchburg, New Jersey
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <footer className="site-footer">
          <div className="content-wrap footer-inner stagger-reveal">
            <div className="footer-copy scroll-reveal">
              <p className="section-kicker section-kicker-light">Here when you need us</p>
              <h2 className="text-reveal">Have a question? Call us.</h2>
              <p>
                We’ll talk through what you need to move or store. Email{" "}
                <a href="mailto:ops@ospreysglobal.com">ops@ospreysglobal.com</a>.
              </p>
            </div>
            <a className="button button-primary footer-call scroll-reveal" href="tel:+19086668786">
              (908) 666-8786 <ArrowRight aria-hidden="true" size={17} />
            </a>
            <div className="footer-bottom scroll-reveal">
              <a className="footer-brand" href={`${siteUrl}/`}>
                <Image
                  src={`${siteUrl}/wp-content/themes/ospreys-global/images/logo.png`}
                  alt="Ospreys Global"
                  width={720}
                  height={226}
                  unoptimized
                />
              </a>
              <span>International logistics, coordinated with care.</span>
              <a href={`${siteUrl}/contact/`}>Contact us <ArrowUpRight aria-hidden="true" size={14} /></a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
