import Link from "next/link";
import { getSettings } from "@/lib/db";

export default function CtaSection() {
  const settings = getSettings();
  const phone = settings.phone || "02-2282-6600";

  return (
    <section className="bg-stone-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between md:py-16 lg:px-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
            需要不動產登記服務？
          </h2>
          <p className="text-[17px] text-stone-300">初次諮詢免費・全台服務・專人一對一服務</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-[52px] items-center rounded-xl bg-white px-7 font-semibold text-stone-900 transition-colors hover:bg-amber-50"
          >
            填寫諮詢表單
          </Link>
          <a
            href={`tel:${phone}`}
            className="inline-flex h-[52px] items-center rounded-xl border border-white/70 px-7 font-semibold text-white transition-colors hover:bg-white/10"
          >
            {phone}
          </a>
        </div>
      </div>
    </section>
  );
}
