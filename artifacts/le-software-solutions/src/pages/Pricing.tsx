import { Link } from "wouter";
import { useEffect, useState } from "react";

const LEHRS_URL = "https://www.lehrs.co.uk/";

const SEO_TITLE = "Pricing | Affordable Web Design & SEO UK | LE Software Solutions";
const SEO_DESCRIPTION =
  "Affordable, transparent pricing for UK small businesses: websites from £149, local SEO from £69/month, branding, analytics and IT solutions for SMEs.";
const CANONICAL_URL = "https://www.lesoftwaresolutions.com/pricing";

type Billing = "One-off" | "Per month" | "Per hour";

type PricedService = {
  name: string;
  description: string;
  price: string;
  from?: boolean;
  billing: Billing;
  note?: string;
};

type ServiceGroup = {
  category: string;
  heading: string;
  services: PricedService[];
};

// Grouped to mirror the categories on the What We Do (/services) page.
// E-commerce development is intentionally not offered here.
const serviceGroups: ServiceGroup[] = [
  {
    category: "WEB DEVELOPMENT",
    heading: "Small Business Website Design",
    services: [
      {
        name: "1–2 Page Website",
        description: "A fast, mobile-friendly site that gets your small business found and contacted online.",
        price: "£149",
        billing: "One-off",
      },
      {
        name: "3–5 Page Business Website",
        description: "Room to showcase your services, build trust and turn more visitors into enquiries.",
        price: "£299",
        billing: "One-off",
      },
      {
        name: "Website Maintenance",
        description: "Keeps your website updated, secure and running smoothly so you can focus on your business.",
        price: "£19",
        billing: "Per month",
      },
    ],
  },
  {
    category: "SEO",
    heading: "Affordable SEO Services",
    services: [
      {
        name: "SEO",
        description: "Improves your search rankings to bring steady, organic traffic to your website.",
        price: "£89",
        billing: "Per month",
      },
      {
        name: "Local SEO",
        description: "Helps nearby customers find you on Google Search and Google Maps.",
        price: "£69",
        billing: "Per month",
      },
    ],
  },
  {
    category: "DIGITAL MARKETING",
    heading: "Digital Marketing for SMEs",
    services: [
      {
        name: "Social Media Management",
        description: "Consistent, professional posts that grow your audience and keep customers engaged.",
        price: "£79",
        billing: "Per month",
      },
      {
        name: "Google Ads Management",
        description: "Targeted campaigns that put your business in front of customers ready to buy.",
        price: "£49",
        billing: "Per month",
        note: "Ad spend excluded",
      },
    ],
  },
  {
    category: "DATA ANALYTICS",
    heading: "Data Analytics",
    services: [
      {
        name: "Business Analytics Dashboard",
        description: "Turns your business data into clear insights so you can make smarter decisions.",
        price: "£99",
        from: true,
        billing: "One-off",
      },
    ],
  },
  {
    category: "BRANDING",
    heading: "Branding & Identity",
    services: [
      {
        name: "Logo Design",
        description: "A professional logo that makes your business instantly recognisable.",
        price: "£39",
        billing: "One-off",
      },
      {
        name: "Business Branding",
        description: "A consistent look and feel that helps your business stand out and build trust.",
        price: "£99",
        billing: "One-off",
      },
    ],
  },
  {
    category: "SOFTWARE & IT",
    heading: "Small Business IT Solutions",
    services: [
      {
        name: "CRM/API Integration",
        description: "Connects your tools and systems to save time and cut out manual admin.",
        price: "£49",
        from: true,
        billing: "One-off",
      },
      {
        name: "Mobile App Development",
        description: "A custom mobile app that brings your services directly to your customers' phones.",
        price: "£499",
        from: true,
        billing: "One-off",
      },
      {
        name: "Business Consultation",
        description: "Practical, expert advice to plan your next digital or technology step with confidence.",
        price: "£25",
        billing: "Per hour",
      },
    ],
  },
];

const lehrFeatures = [
  "Digital Rota Builder",
  "Real-time Clock-in / Clock-out",
  "Staff Profiles & Records",
  "Leave & Absence Tracking",
  "WhatsApp Rota Export",
  "Manager Dashboard",
  "Email Support",
];

const lehrPlans = [
  {
    name: "Micro",
    staffRange: "Up to 5 Employees",
    staffLimit: "5",
    price: "£15",
    period: "/month",
    recommended: false,
  },
  {
    name: "Growth",
    staffRange: "Up to 15 Employees",
    staffLimit: "15",
    price: "£29",
    period: "/month",
    recommended: true,
  },
  {
    name: "Professional",
    staffRange: "Up to 30 Employees",
    staffLimit: "30",
    price: "£59",
    period: "/month",
    recommended: false,
  },
];

const faqs = [
  {
    q: "What does a \"From\" price mean?",
    a: "Prices marked \"From\" are starting prices. The final cost depends on the size and complexity of your project, and we'll agree it with you during your free consultation.",
  },
  {
    q: "Is advertising spend included in Google Ads management?",
    a: "No. The £49/month fee covers managing your campaigns. Your advertising budget is paid separately, directly to Google.",
  },
  {
    q: "Is there a setup fee?",
    a: "There are no hidden setup fees. Prices marked \"From\" are starting prices, and Google Ads ad spend is paid separately.",
  },
  {
    q: "Do you offer custom quotes?",
    a: "Yes! If your needs don't fit neatly into the services above, contact us and we'll create a bespoke solution.",
  },
  {
    q: "Can I cancel my LEHRS subscription?",
    a: "Yes. LEHRS subscriptions can be cancelled at any time directly through your account dashboard. You'll retain access until the end of your current billing period.",
  },
];

function billingSuffix(billing: Billing) {
  if (billing === "Per month") return "/month";
  if (billing === "Per hour") return "/hour";
  return "";
}

function usePageSeo() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = SEO_TITLE;

    const touched: Array<() => void> = [];

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (el) {
        const prev = el.getAttribute("content");
        el.setAttribute("content", content);
        const node = el;
        touched.push(() => (prev === null ? node.removeAttribute("content") : node.setAttribute("content", prev)));
      } else {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        el.setAttribute("content", content);
        document.head.appendChild(el);
        const node = el;
        touched.push(() => node.remove());
      }
    };

    setMeta("name", "description", SEO_DESCRIPTION);
    setMeta("property", "og:title", SEO_TITLE);
    setMeta("property", "og:description", SEO_DESCRIPTION);
    setMeta("property", "og:url", CANONICAL_URL);
    setMeta("property", "og:type", "website");

    if (!document.head.querySelector('link[rel="canonical"]')) {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = CANONICAL_URL;
      document.head.appendChild(link);
      touched.push(() => link.remove());
    }

    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: "LE Software Solutions pricing",
      url: CANONICAL_URL,
      itemListElement: serviceGroups.flatMap((group) =>
        group.services.map((service) => ({
          "@type": "Offer",
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "GBP",
            ...(service.from
              ? { minPrice: service.price.replace("£", "") }
              : { price: service.price.replace("£", "") }),
            ...(service.billing === "Per month" ? { unitText: "MONTH" } : {}),
            ...(service.billing === "Per hour" ? { unitText: "HOUR" } : {}),
          },
          itemOffered: { "@type": "Service", name: service.name, description: service.description },
        })),
      ),
    });
    document.head.appendChild(jsonLd);
    touched.push(() => jsonLd.remove());

    return () => {
      document.title = previousTitle;
      touched.reverse().forEach((undo) => undo());
    };
  }, []);
}

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  usePageSeo();

  return (
    <main>
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">PRICING</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 max-w-4xl mx-auto leading-tight">
            Affordable Web Design &amp; Digital Services for UK Small Businesses
          </h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Clear, transparent introductory prices for UK SMEs and startups — from small business website design and
            affordable SEO to branding, analytics and IT solutions. No complicated packages.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section className="py-16 lg:py-20 bg-gray-50" aria-labelledby="service-pricing-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="service-pricing-heading" className="text-2xl lg:text-3xl font-extrabold text-gray-900">
              SME Digital Solutions, Simply Priced
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-2xl mx-auto">
              Website development for small businesses, digital marketing and affordable business software — every
              price in GBP. Want the full detail?{" "}
              <Link href="/services" className="text-blue-600 font-semibold hover:underline">
                See what we do
              </Link>
              .
            </p>
          </div>

          <div className="space-y-12">
            {serviceGroups.map((group) => (
              <div key={group.category}>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                    {group.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{group.heading}</h3>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.services.map((service) => (
                    <article
                      key={service.name}
                      className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all p-6 flex flex-col"
                    >
                      <h4 className="text-lg font-bold text-gray-900">{service.name}</h4>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{service.description}</p>
                      <div className="mt-auto pt-5">
                        <div className="flex items-end justify-between gap-3">
                          <div className="text-gray-900">
                            {service.from && (
                              <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">From</span>
                            )}
                            <span className="text-3xl font-extrabold">{service.price}</span>
                            <span className="text-base font-semibold text-gray-500">{billingSuffix(service.billing)}</span>
                          </div>
                          <span
                            className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${
                              service.billing === "One-off" ? "bg-gray-100 text-gray-700" : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {service.billing === "One-off" ? "One-off payment" : service.billing === "Per month" ? "Monthly" : "Hourly"}
                          </span>
                        </div>
                        {service.note && <p className="text-xs text-gray-500 mt-2">{service.note}</p>}
                        <Link
                          href="/contact"
                          aria-label={`Get started with ${service.name}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                          Get Started
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-10">
            Introductory prices. All services include a free initial consultation. No long-term contracts required.
          </p>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">Looking for tech accessories?</span> Browse the products in
              our own online store.
            </p>
            <Link
              href="/shop"
              className="shrink-0 border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              Visit Our Shop
            </Link>
          </div>
        </div>
      </section>

      {/* LEHR Products */}
      <section className="py-20 bg-white" aria-labelledby="lehr-products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">LEHR</span>
            <h2 id="lehr-products-heading" className="text-2xl lg:text-3xl font-extrabold text-gray-900 mt-2">
              LEHR Products
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm mt-2">
              Affordable business software built by LE Software Solutions for UK SMEs.
            </p>
          </div>

          {/* Product 1: LEHRS */}
          <div className="rounded-3xl border border-gray-200 bg-gray-50/60 p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
              <div className="flex items-center gap-3">
                <img src="/images/lehr-logo.png" alt="LEHRS staff management software logo" className="h-12 w-12 object-contain" />
                <div>
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Product 01</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">LEHRS — Staff Management Software</h3>
                </div>
              </div>
              <a
                href={LEHRS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
              >
                Visit lehrs.co.uk
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <p className="text-gray-500 max-w-xl text-sm -mt-6 mb-10">
              AI-powered HR and Rota management for UK SMEs. Pick the plan that matches your team size.
            </p>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {lehrPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl flex flex-col relative border-2 transition-all ${
                  plan.recommended
                    ? "border-blue-600 shadow-xl shadow-blue-100 scale-[1.02] bg-gradient-to-b from-blue-600 to-blue-700 text-white"
                    : "border-gray-200 bg-white shadow-sm"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-white text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                      Recommended
                    </span>
                  </div>
                )}
                <div className="p-8 pb-4">
                  <h4 className={`text-2xl font-extrabold mb-1 ${plan.recommended ? "text-white" : "text-gray-900"}`}>
                    {plan.name}
                  </h4>
                  <div className={`text-4xl font-extrabold mt-3 mb-1 ${plan.recommended ? "text-white" : "text-gray-900"}`}>
                    {plan.price}
                    <span className={`text-base font-semibold ml-1 ${plan.recommended ? "text-blue-200" : "text-gray-500"}`}>
                      {plan.period}
                    </span>
                  </div>

                  {/* Employee limit — the only differentiator */}
                  <div className={`mt-4 mb-6 flex items-center gap-2 rounded-xl px-4 py-3 ${plan.recommended ? "bg-white/15" : "bg-blue-50"}`}>
                    <svg className={`w-4 h-4 shrink-0 ${plan.recommended ? "text-blue-200" : "text-blue-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className={`text-sm font-semibold ${plan.recommended ? "text-white" : "text-blue-700"}`}>
                      {plan.staffRange}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {lehrFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <svg
                          className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? "text-blue-200" : "text-blue-500"}`}
                          fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={plan.recommended ? "text-blue-100" : "text-gray-600"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 pt-4 mt-auto space-y-3">
                  <a
                    href={LEHRS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-150 ${
                      plan.recommended
                        ? "bg-white text-blue-700 hover:bg-blue-50"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    Get Started
                  </a>
                  <p className={`text-xs text-center flex items-center justify-center gap-1 ${plan.recommended ? "text-blue-200" : "text-gray-400"}`}>
                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure payments via Stripe
                  </p>
                </div>
              </div>
            ))}
          </div>


            <p className="text-center text-gray-500 text-sm mt-6">
              Cancel anytime from your account dashboard. No long-term commitment required.
            </p>
          </div>

          {/* Product 2: LECOVA */}
          <div className="mt-8 rounded-3xl border border-gray-200 bg-[#f7f9f6] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Product 02</span>
                <h3 className="sr-only">LECOVA</h3>
                <img
                  src="/images/lecova-logo.png"
                  alt="LECOVA by LE Software Solutions logo"
                  width={879}
                  height={160}
                  className="mt-3 h-auto w-full max-w-[320px]"
                />
              </div>
              <div className="flex flex-col items-start md:items-end gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-1.5 text-sm font-semibold text-gray-800 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                  Coming Soon
                </span>
                <p className="text-sm text-gray-600 md:text-right">An easy accounts app for SMEs — effortless accounting in your pocket.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                  <svg
                    className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl lg:text-3xl font-extrabold mb-4">Not sure which service is right for you?</h2>
          <p className="text-blue-100 mb-8">Talk to us — we'll help you find the perfect solution for your business needs.</p>
          <Link
            href="/contact"
            className="bg-white text-blue-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors inline-block"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
