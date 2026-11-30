import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import CountUp from "react-countup";
import { Loader2, Phone, Star, MapPin, ChevronDown, ChevronUp, ShieldCheck, GraduationCap, BookOpen, Gift } from "lucide-react";
import { lora, dmSans } from "@/lib/fonts";

import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/landing/Footer";

// 👇 city configs
import { city as agra } from "@/components/seoIndia/locations/up/agra";
import { city as banaras } from "@/components/seoIndia/locations/up/banaras";
// import { city as meerut } from "@/components/seoIndia/locations/up/meerut";
import { city as noida } from "@/components/seoIndia/locations/up/noida";
import LocationsSection from "./Locationssection";

/* =========================
   CITY REGISTRY
========================= */
const CITY_MAP: Record<string, any> = {
  agra,
  banaras,
  // meerut,
  noida,
};

const CONTACT_NUMBER = "+91-6363453870";
const PLATFORM_RATING = 4.9;
const TOTAL_REVIEWS = 1240;

/* =========================
   FAQ DATA
========================= */
const FAQS = [
  {
    q: "How do I find a verified home tutor in my city?",
    a: "Simply select your city and area from our platform, browse verified tutors, and connect instantly. Every tutor on Yattra Tutors is background-verified and reviewed by real students.",
  },
  {
    q: "What subjects and classes do tutors cover?",
    a: "Our tutors cover Class 1–12 (CBSE, ICSE, State Board), competitive exams like JEE, NEET, UPSC, SSC, along with spoken English, coding, music, and more.",
  },
  {
    q: "How are tutors verified on Yattra Tutors?",
    a: "Each tutor undergoes document verification, a teaching demo, and community ratings. Only tutors with a consistent track record appear on the platform.",
  },
  {
    q: "What is the fee structure for home tutors?",
    a: "Fees vary by subject, class, and location. On average, tutors charge ₹800–₹3000/month for school subjects and ₹2000–₹8000/month for competitive exam prep. You can negotiate directly with tutors.",
  },
  {
    q: "Can I get a free demo class before committing?",
    a: "Yes! Most tutors on Yattra Tutors offer a free first demo session. You can evaluate the tutor's teaching style before making any payment.",
  },
  {
    q: "How quickly can I get a tutor assigned?",
    a: "In most major cities, we match you with a suitable tutor within 24–48 hours of submitting your request. Call us at " + CONTACT_NUMBER + " for urgent requirements.",
  },
];

/* =========================
   STAR RATING COMPONENT
========================= */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= Math.floor(rating)
              ? "fill-[#D79A2C] text-[#D79A2C]"
              : star - 0.5 <= rating
              ? "fill-[#D79A2C]/40 text-[#D79A2C]"
              : "fill-transparent text-[#9AA3AB]"
          }`}
        />
      ))}
    </div>
  );
}

/* =========================
   FAQ ITEM COMPONENT
========================= */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-lg border transition-colors ${
        open ? "border-[#D79A2C]/40 bg-white" : "border-[#1C2B22]/10 bg-white hover:border-[#D79A2C]/30"
      }`}
    >
      <button
        className="flex w-full items-center justify-between px-6 py-5 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="flex items-center gap-3">
          <span className={`${lora.className} flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F7F2E9] text-xs font-bold text-[#8a5f18]`}>
            {index + 1}
          </span>
          <span className="font-semibold text-[#1C2B22]">{q}</span>
        </span>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-[#D79A2C]" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-[#9AA3AB]" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-5 pt-0">
          <p className="border-t border-[#1C2B22]/[.08] pt-4 leading-relaxed text-[#58646C]">{a}</p>
        </div>
      )}
    </div>
  );
}

/* =========================
   HERO GRAIN TEXTURE (replaces blur-orb background)
========================= */
const HeroTexture = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-[.05]"
    style={{
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    }}
  />
);

/* =========================
   STATS BAR
========================= */
const stats = [
  { label: "Cities Covered", value: 50, suffix: "+" },
  { label: "Verified Tutors", value: 12000, suffix: "+" },
  { label: "Happy Students", value: 48000, suffix: "+" },
  { label: "Avg. Rating", value: 4.9, suffix: "/5", decimals: 1 },
];

const TRUST_ITEMS = [
  { label: "Background verified", Icon: ShieldCheck },
  { label: "Qualified teachers", Icon: GraduationCap },
  { label: "Free demo class", Icon: Gift },
  { label: "All boards", Icon: BookOpen },
];

interface Props {
  cityKey: string;
}

export default function IndiaCityHub({ cityKey }: Props) {
  const city = CITY_MAP[cityKey];
  const [redirecting, setRedirecting] = useState(false);

  if (!city) return null;

  const redirectWithLoader = (url: string) => {
    setRedirecting(true);
    setTimeout(() => {
      window.location.href = url;
    }, 700);
  };

  return (
    <>
      {/* ================= SEO ================= */}
      <Head>
        <title>
          Home Tutors in {city.name}, {city.state} | Verified Tutors – Yattra Tutors
        </title>
        <meta
          name="description"
          content={`Find verified home tutors in ${city.name}, ${city.state} across ${city.locations
            .slice(0, 5)
            .join(", ")} and more. Rated ${PLATFORM_RATING}/5 by ${TOTAL_REVIEWS}+ students.`}
        />
        <link rel="canonical" href={`https://yattratutors.com/india/${city.slug}`} />
      </Head>

      <NavBar />

      <main className={dmSans.className}>
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[#0E211C] text-white">
          <HeroTexture />

          <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              {/* ══════════════ LEFT COLUMN ══════════════ */}
              <div>
                {/* ── Signal row ── */}
                <div className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#AAB6A2]">
                  <span className="inline-flex items-center gap-2">
                    <StarRating rating={PLATFORM_RATING} />
                    <span className="font-semibold text-white">{PLATFORM_RATING}/5</span>
                    <span>({TOTAL_REVIEWS}+ reviews)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-[#D79A2C]" />
                    {city.name}, {city.state}
                  </span>
                </div>

                {/* ── Main heading ── */}
                <h1 className={`${lora.className} text-4xl font-semibold leading-tight text-white md:text-5xl`}>
                  Verified home tutors in {city.name}
                </h1>

                {/* ── Description ── */}
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AAB6A2]">
                  Connect with trusted, background-verified tutors in{" "}
                  <strong className="font-semibold text-white">{city.name}</strong> for CBSE, ICSE, NEET, JEE
                  &amp; competitive exams — right from your neighbourhood.
                </p>

                {/* ── Live tutor badge ── */}
                <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D79A2C] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D79A2C]" />
                  </span>
                  <span className="text-sm font-semibold text-white">
                    <CountUp end={city.tutorCount ?? 800} duration={2} />+ verified tutors active now
                  </span>
                </div>

                {/* ── CTA buttons ── */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/tutors?source=noida&campaign=FIND_TUTOR"
                    className="inline-flex items-center gap-2 rounded-md bg-[#D79A2C] px-6 py-3 text-sm font-semibold text-[#17261D] transition-colors hover:bg-[#c4891f]"
                  >
                    Find my tutor →
                  </Link>

                  <a
                    href={`tel:${CONTACT_NUMBER.replace(/-/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                  >
                    <Phone className="h-4 w-4 text-[#D79A2C]" />
                    {CONTACT_NUMBER}
                  </a>

                  <Link
                    href="/subjects/?source=CITY_HUB&campaign=SUBJECTS"
                    className="text-sm font-medium text-[#AAB6A2] underline underline-offset-4 hover:text-white"
                  >
                    Browse subjects
                  </Link>
                </div>

                {/* ── Trust strip ── */}
                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                  {TRUST_ITEMS.map(({ label, Icon }) => (
                    <span key={label} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AAB6A2]">
                      <Icon className="h-3.5 w-3.5 text-[#D79A2C]" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* ══════════════ RIGHT COLUMN ══════════════ */}
              <div className="flex flex-col gap-4">
                {/* ── Stats grid 2×2 ── */}
                <div className="grid grid-cols-2 gap-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/10 bg-white/[.04] px-5 py-5 text-center"
                    >
                      <div className={`${lora.className} text-3xl font-semibold text-white`}>
                        <CountUp end={stat.value} duration={2.5} decimals={stat.decimals ?? 0} />
                        {stat.suffix}
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-[#AAB6A2]">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* ── Quick subject pills ── */}
                <div className="rounded-lg border border-white/10 bg-white/[.04] px-5 py-4">
                  <p className={`${lora.className} italic mb-3 text-xs text-[#AAB6A2]`}>Popular subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {["CBSE Class 10", "JEE Maths", "NEET Biology", "ICSE English", "Class 12 Physics", "SSC GK"].map(
                      (subj) => (
                        <span
                          key={subj}
                          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#AAB6A2]"
                        >
                          {subj}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* ── Contact card ── */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-[#D79A2C]/25 bg-[#D79A2C]/10 px-5 py-4">
                  <div>
                    <p className="mb-0.5 text-xs font-medium text-[#AAB6A2]">Need help choosing?</p>
                    <p className="text-sm font-bold text-white">Call us — we match in 24h</p>
                  </div>
                  <a
                    href={`tel:${CONTACT_NUMBER.replace(/-/g, "")}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#D79A2C] px-4 py-2.5 text-sm font-bold text-[#17261D] transition-colors hover:bg-[#c4891f]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TRUST BAR ================= */}
        <div className="bg-[#15302A]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#AAB6A2]">
              {TRUST_ITEMS.map(({ label, Icon }) => (
                <span key={label} className="flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-[#D79A2C]" />
                  {label}
                </span>
              ))}
            </div>
            <a
              href={`tel:${CONTACT_NUMBER.replace(/-/g, "")}`}
              className="flex items-center gap-2 text-sm font-bold text-white"
            >
              <Phone className="h-4 w-4 text-[#D79A2C]" />
              {CONTACT_NUMBER}
            </a>
          </div>
        </div>

        {/* ================= LOCATIONS ================= */}
        <LocationsSection city={city} redirectWithLoader={redirectWithLoader} />

        {/* ================= CTA ================= */}
        <section className="mx-6 mb-16">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-lg bg-[#0E211C] px-6 py-10 text-white">
            <HeroTexture />
            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div>
                <h3 className={`${lora.className} text-2xl font-semibold md:text-3xl`}>
                  Find a verified tutor near you
                </h3>
                <p className="mt-3 text-[#AAB6A2]">Connect with trusted tutors within minutes.</p>
                <div className="mt-4 flex items-center gap-2">
                  <StarRating rating={PLATFORM_RATING} />
                  <span className="font-bold text-white">{PLATFORM_RATING}/5</span>
                  <span className="text-sm text-[#AAB6A2]">from {TOTAL_REVIEWS}+ students</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/tutors?source=Main_page&campaign=FIND_TUTOR"
                  className="rounded-md bg-[#D79A2C] px-7 py-3 text-sm font-semibold text-[#17261D] transition-colors hover:bg-[#c4891f]"
                >
                  Find tutor
                </Link>

                <a
                  href={`tel:${CONTACT_NUMBER.replace(/-/g, "")}`}
                  className="flex items-center gap-2 rounded-md border border-white/25 px-7 py-3 text-sm font-semibold transition-colors hover:bg-white/5"
                >
                  <Phone className="h-4 w-4 text-[#D79A2C]" />
                  {CONTACT_NUMBER}
                </a>

                <button
                  onClick={() => redirectWithLoader("/tutors/")}
                  className="rounded-md border border-white/25 px-7 py-3 text-sm font-semibold transition-colors hover:bg-white/5"
                >
                  Check tutors
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQS ================= */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="mb-12 text-center">
            <p className={`${lora.className} italic mb-2 text-sm text-[#8a5f18]`}>Got questions?</p>
            <h2 className={`${lora.className} text-3xl font-semibold text-[#1C2B22] md:text-4xl`}>
              Frequently asked questions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#58646C]">
              Everything you need to know about finding the right tutor in {city.name}. Can&rsquo;t find an answer?{" "}
              <a
                href={`tel:${CONTACT_NUMBER.replace(/-/g, "")}`}
                className="font-semibold text-[#8a5f18] hover:underline"
              >
                Call us at {CONTACT_NUMBER}
              </a>
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <FaqItem key={index} q={faq.q} a={faq.a} index={index} />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* ================= LOADER ================= */}
      {redirecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E211C]/60 backdrop-blur">
          <div className="flex items-center gap-3 rounded-lg bg-white px-6 py-4 shadow-xl">
            <Loader2 className="h-6 w-6 animate-spin text-[#D79A2C]" />
            <span className="font-medium text-[#1C2B22]">Finding best tutors for you…</span>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================
   STATIC GENERATION
========================= */
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: Object.keys(CITY_MAP)
    .filter((city) => city !== "agra" && city !== "meerut")
    .map((city) => ({
      params: { city },
    })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: {
    cityKey: params?.city,
  },
  revalidate: 86400,
});
