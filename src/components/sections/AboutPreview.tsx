import Link from "next/link";
import { getAbout, getSettings } from "@/lib/db";

export default function AboutPreview() {
  const about = getAbout();
  const settings = getSettings();

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:gap-12 md:py-20 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-start gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-stone-500">About Us</span>
          <h2 className="font-serif text-3xl font-bold text-stone-800 md:text-4xl">
            關於{settings.name}
          </h2>
          <p className="text-[17px] leading-relaxed text-stone-700">{about.introduction}</p>
          <p className="text-[17px] leading-relaxed text-stone-700">{about.philosophy}</p>
          <Link
            href="/about"
            className="group inline-flex items-center font-semibold text-amber-800 transition-colors hover:text-amber-900"
          >
            了解更多
            <svg className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {about.features.map((feature, index) => (
            <li key={index} className="rounded-lg border border-stone-200 px-5 py-4 text-[17px] leading-relaxed text-stone-700">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
