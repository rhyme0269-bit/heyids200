import Link from "next/link";
import { cookies } from "next/headers";
import { hasImage, getHeroConfigs, getHeroConfigsPreview, getSettings } from "@/lib/db";
import { DEFAULT_IMAGES } from "@/lib/default-images";

export default async function HeroSection() {
  const cookieStore = await cookies();
  const isPreview = cookieStore.get("hero_preview")?.value === "1";
  const configs = isPreview ? getHeroConfigsPreview() : getHeroConfigs();
  const settings = getSettings();
  const caseCount = parseInt(settings.caseCount, 10) || 1500;
  const cfg = configs["hero_bg"];
  const mode = cfg?.mode || "default";
  const bgColor = mode === "color" ? cfg.color : undefined;
  const imageSrc = hasImage("hero_bg") ? "/api/images/hero_bg" : DEFAULT_IMAGES["hero_bg"] || null;
  const showImage = (mode === "image" || mode === "default") && !!imageSrc;

  return (
    <section className="bg-stone-50 text-stone-800">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:gap-12 md:py-20 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <p className="text-sm font-semibold tracking-[0.12em] text-amber-800">
            逾 26 年專業經驗｜新北蘆洲・全台服務
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-stone-800 md:text-5xl xl:text-[52px]">
            合眾所託，一心守護
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-stone-600">
            提供買賣、繼承、贈與、信託與不動產登記服務。初次諮詢免費，專人一對一說明流程。
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-[52px] items-center rounded-xl bg-amber-800 px-7 font-semibold text-white transition-colors hover:bg-amber-900"
            >
              立即諮詢
            </Link>
            {settings.lineUrl && (
              <a
                href={settings.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center rounded-xl border border-stone-700 px-7 font-semibold text-stone-800 transition-colors hover:bg-white"
              >
                LINE 線上諮詢
              </a>
            )}
          </div>

          <div className="grid w-full max-w-lg grid-cols-3 gap-3 pt-3">
            <div className="flex flex-col border-r border-stone-200 pr-3">
              <span className="font-serif text-3xl font-bold leading-tight text-amber-800 md:text-4xl">26+</span>
              <span className="text-sm text-stone-600">年專業經驗</span>
            </div>
            <div className="flex flex-col border-r border-stone-200 px-3">
              <span className="font-serif text-3xl font-bold leading-tight text-amber-800 md:text-4xl">{caseCount.toLocaleString("en-US")}+</span>
              <span className="text-sm text-stone-600">累積案件</span>
            </div>
            <div className="flex flex-col pl-3">
              <span className="font-serif text-3xl font-bold leading-tight text-amber-800 md:text-4xl">全台</span>
              <span className="text-sm text-stone-600">服務範圍</span>
            </div>
          </div>
        </div>

        <div
          className="relative aspect-[4/3] min-h-[280px] overflow-hidden rounded-xl border border-stone-300 bg-stone-200 sm:min-h-[360px]"
          style={bgColor ? { backgroundColor: bgColor } : undefined}
        >
          {showImage && imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              loading="eager"
              fetchPriority="high"
              decoding="async"
              src={imageSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-stone-600">
              {settings.name}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
