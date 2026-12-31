"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Menu,
  PackageCheck,
  Ship,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const siteUrl = "https://ospreysglobal.com";
const quoteUrl = `${siteUrl}/contact/#quote`;

const navigation = [
  { label: "Home", href: `${siteUrl}/` },
  { label: "About us", href: `${siteUrl}/about/` },
  { label: "Services", href: `${siteUrl}/services/` },
  { label: "Industries", href: `${siteUrl}/industries/` },
  { label: "Guides", href: `${siteUrl}/guides/` },
  { label: "FAQs", href: `${siteUrl}/faqs/` },
  { label: "Contact us", href: `${siteUrl}/contact/` },
];

const included = [
  "Ocean and air freight options for each order",
  "Customs documents gathered for a licensed broker",
  "Dispatch and delivery planned before arrival",
  "Purchase orders followed from supplier to stock",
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
    title: "Plan the order",
    description: "We check supplier dates, delivery terms and documents.",
  },
  {
    number: "02",
    icon: Ship,
    title: "Move the freight",
    description: "Partners carry the goods by ocean or air.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Clear customs",
    description: "A licensed broker files the entry.",
  },
  {
    number: "04",
    icon: Warehouse,
    title: "Deliver and store",
    description: "A truck brings the goods in, and your stock records are updated.",
  },
];

const services = [
  {
    title: "Freight Forwarding",
    description: "Your shipment arranged from origin to destination.",
    href: `${siteUrl}/freight-forwarding/`,
    icon: Ship,
  },
  {
    title: "Customs Clearance",
    description: "Entries prepared and filed by a licensed customs broker.",
    href: `${siteUrl}/customs-clearance/`,
    icon: ClipboardCheck,
  },
  {
    title: "Freight Dispatch and Coordination",
    description: "Pickups, appointments and updates handled in one place.",
    href: `${siteUrl}/freight-dispatch/`,
    icon: Truck,
  },
];

const questions = [
  {
    question: "What is included in international logistics?",
    answer:
      "Usually transport, customs clearance, local delivery, documents and storage. You can use us for all of it or for one part.",
  },
  {
    question: "Do you handle imports and exports?",
    answer:
      "Tell us the route and the goods. We will say whether our partners can cover it before you commit.",
  },
  {
    question: "Where are you based?",
    answer:
      "Branchburg, New Jersey, in the same state as the Port Newark and Elizabeth container terminals.",
  },
  {
    question: "I am importing for the first time. Where do I start?",
    answer:
      "Read our guide to how international shipping works, then send us your supplier’s location and the goods.",
    href: `${siteUrl}/how-international-shipping-works/`,
  },
];

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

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
            ".header-quote, .mobile-menu summary",
            { y: -8, autoAlpha: 0, duration: 0.45 },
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
          )
          .from(
            ".hero-float-card",
            { y: 14, scale: 0.94, autoAlpha: 0, duration: 0.6, stagger: 0.12 },
            "-=0.7"
          );

        gsap.to(".hero-float-inner", {
          y: -7,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          stagger: 0.45,
          ease: "sine.inOut",
          delay: 1.8,
          scrollTrigger: {
            trigger: ".hero",
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play pause play pause",
          },
        });

        const staggeredItems = new Set<HTMLElement>();

        gsap.utils.toArray<HTMLElement>(".stagger-reveal").forEach((group) => {
          const items = Array.from(group.querySelectorAll<HTMLElement>(".scroll-reveal"));
          items.forEach((item) => staggeredItems.add(item));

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
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button button-orange header-quote" href={quoteUrl}>
            Get a quote
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>

          <details className="mobile-menu">
            <summary aria-label="Toggle navigation">
              <Menu className="menu-open" aria-hidden="true" size={24} />
              <X className="menu-close" aria-hidden="true" size={24} />
            </summary>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ))}
              <a className="mobile-quote" href={quoteUrl}>
                Get a quote <ArrowRight aria-hidden="true" size={16} />
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-photo" role="img" aria-label="Aerial view of a container port at dusk" />
          <div className="hero-blue">
            <div className="hero-copy">
              <p className="eyebrow hero-reveal">
                <span className="eyebrow-dot" />
                Your supply chain, brought together
              </p>
              <h1 className="hero-title-reveal" id="hero-title">
                International
                <br />
                <span className="hero-title-accent">Logistics</span>
              </h1>
              <span className="hero-accent" aria-hidden="true" />
              <p className="hero-description hero-reveal">
                From your supplier’s door to your warehouse shelf, with one point of contact.
              </p>
              <div className="hero-actions hero-reveal">
                <a className="button button-orange" href={quoteUrl}>
                  Get a quote <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className="text-link text-link-light" href="#how-it-works">
                  See how it works <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-float-card hero-float-one" aria-hidden="true">
            <span className="hero-float-inner">
              <span className="hero-float-icon">
                <Ship size={18} />
              </span>
              <span>Ocean freight</span>
            </span>
          </div>
          <div className="hero-float-card hero-float-two" aria-hidden="true">
            <span className="hero-float-inner">
              <span className="hero-float-icon">
                <ClipboardCheck size={18} />
              </span>
              <span>Customs cleared</span>
            </span>
          </div>
          <div className="hero-caption">
            <span className="caption-line" />
            <span>One point of contact. From origin to delivery.</span>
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
              International logistics is everything that has to happen between a supplier in one
              country and a shelf in another: transport, documents, customs, trucking and storage.
            </p>
            <p>
              We plan those steps as one job. Licensed partners carry out the{" "}
              <a href={`${siteUrl}/freight-forwarding/`}>freight forwarding</a>,{" "}
              <a href={`${siteUrl}/customs-clearance/`}>customs clearance</a> and{" "}
              <a href={`${siteUrl}/drayage-and-trucking/`}>trucking</a>. Our own team handles
              planning, <a href={`${siteUrl}/purchase-order-management/`}>purchase orders</a> and{" "}
              <a href={`${siteUrl}/warehousing-and-distribution-support/`}>
                warehousing support
              </a>
              .
            </p>
            <div className="partner-note">
              <span className="note-icon">
                <Check aria-hidden="true" size={17} />
              </span>
              <p>
                Freight, customs and trucking are carried out by our licensed partners. Ospreys
                Global coordinates them and stays your point of contact.
              </p>
            </div>
          </div>

          <aside className="quote-card scroll-reveal" aria-labelledby="quote-title">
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
            <a className="button button-orange quote-cta" href={quoteUrl}>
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
              <p>
                Every shipment is different. We bring the moving parts into one clear plan, built
                around your order.
              </p>
            </div>
            <ul className="included-list stagger-reveal">
              {included.map((item, index) => (
                <li className="included-item scroll-reveal" key={item}>
                  <span className="included-number">0{index + 1}</span>
                  <span>{item}</span>
                  <Check className="included-check" aria-hidden="true" size={19} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="process-section" id="how-it-works" aria-labelledby="process-title">
          <div className="content-wrap">
            <div className="process-heading scroll-reveal">
              <p className="section-kicker section-kicker-light">From supplier to shelf</p>
              <h2 className="text-reveal" id="process-title">
                How it <span>works</span>
              </h2>
              <p>Each step planned and coordinated, with one team keeping it moving.</p>
            </div>
            <ol className="steps-grid stagger-reveal">
              {steps.map((step) => (
                <li className="step-card scroll-reveal" key={step.number}>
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

        <section className="faq-section content-wrap" aria-labelledby="faq-title">
          <div className="faq-intro scroll-reveal">
            <p className="section-kicker">Good to know</p>
            <h2 className="text-reveal" id="faq-title">
              Common
              <br />
              <span className="accent-text">questions</span>
            </h2>
            <p>New to international shipping? Start with a question—or just talk to us.</p>
            <a className="text-link" href={`${siteUrl}/faqs/`}>
              Read all FAQs <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="faq-list stagger-reveal">
            {questions.map((item) => (
              <details className="faq-item scroll-reveal" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <ChevronDown className="faq-chevron" aria-hidden="true" size={19} />
                </summary>
                <p>
                  {item.href ? (
                    <>
                      Read our guide to{" "}
                      <a href={item.href}>how international shipping works</a>, then send us your
                      supplier’s location and the goods.
                    </>
                  ) : (
                    item.answer
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="services-section" aria-labelledby="services-title">
          <div className="content-wrap">
            <div className="services-heading scroll-reveal">
              <div>
                <p className="section-kicker">More ways we can help</p>
                <h2 className="text-reveal" id="services-title">
                  Related <span className="accent-text">services</span>
                </h2>
              </div>
              <a className="text-link" href={`${siteUrl}/services/`}>
                Explore all services <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="service-grid stagger-reveal">
              {services.map((service, index) => (
                <a
                  className="service-card scroll-reveal"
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
                    Read more <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="content-wrap footer-inner stagger-reveal">
            <div className="footer-copy scroll-reveal">
              <p className="section-kicker section-kicker-light">Here when you need us</p>
              <h2 className="text-reveal">Have a question? Call us.</h2>
              <p>We’ll talk through what you need to move or store.</p>
            </div>
            <a className="button button-orange footer-call scroll-reveal" href="tel:+19086668786">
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
