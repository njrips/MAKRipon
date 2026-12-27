import Image from "next/image";
import Link from "next/link";
import { portraits } from "@/content/portraits";

const stats = [
  {
    icon: "code",
    title: "12+",
    detail: "Years Experience",
    href: "/experience/",
  },
  {
    icon: "layers",
    title: "Full-Stack",
    detail: "Engineering",
    href: "/capabilities/#product",
  },
  {
    icon: "cart",
    title: "Shopify & CRO",
    detail: "",
    href: "/capabilities/#commerce",
  },
  {
    icon: "cube",
    title: "System",
    detail: "Architecture",
    href: "/capabilities/#systems",
  },
] as const;

export function HeroStage({
  name,
  promise,
}: {
  name: string;
  promise: string;
}) {
  return (
    <section className="site-hero hero-stage theme-dark-island relative overflow-hidden">
      <picture className="contents">
        <source
          type="image/webp"
          srcSet={portraits.world.webpSrcSet}
          sizes="(max-width: 767px) 200vw, 100vw"
        />
        <Image
          src={portraits.world.src}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          aria-hidden="true"
          className="hero-world pointer-events-none object-cover object-[center_40%] lg:object-[72%_42%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto w-full max-w-[76rem] px-6 pt-[17rem] pb-0 md:pt-36 lg:min-h-[37rem] lg:px-10 lg:pt-32 xl:pt-28 lg:pb-16">
        <div className="relative z-20 max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-paper/85 px-3.5 py-1 text-xs font-medium text-header-text shadow-[0_0_20px_rgba(90,212,240,0.18)]">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent shadow-[0_0_10px_#5ad4f0]"
            />
            Hello, I&apos;m
          </p>
          <h1 className="mt-5 text-[clamp(2.65rem,5.3vw,4.45rem)] font-bold tracking-[-0.025em] text-header-text uppercase leading-[1.02]">
            {name}
          </h1>
          <p className="mt-3 text-xl font-medium text-accent sm:text-[1.65rem]">
            Senior Software Engineer
          </p>
          <div className="mt-4 h-[2px] w-16 rounded-full bg-white/75" />
          <p className="site-hero-quiet mt-5 max-w-md text-lg leading-relaxed sm:text-[1.45rem] sm:leading-[1.35]">
            {promise}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/projects/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-button-ink shadow-[0_0_28px_rgba(90,212,240,0.45)] transition-all hover:brightness-110"
            >
              Explore my work
              <ArrowRight />
            </Link>
            <Link
              href="/cv/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-sm font-medium text-header-text transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              View Résumé
              <ArrowDown />
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-orbit" aria-hidden="true" />
      <figure className="pointer-events-none relative z-10 mx-auto -mt-4 h-96 w-full max-w-md sm:h-[28rem] lg:absolute lg:right-[max(1rem,calc(50%-37rem))] lg:bottom-0 lg:mt-0 lg:h-[90%] lg:w-[min(35rem,46%)]">
        <picture className="contents">
          <source
            type="image/webp"
            srcSet={portraits.hero.webpSrcSet}
            sizes="(min-width: 1024px) 36rem, 100vw"
          />
          <Image
            src={portraits.hero.src}
            alt={portraits.hero.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="hero-portrait object-contain object-bottom lg:object-cover lg:object-[center_4%]"
          />
        </picture>
      </figure>
      <div className="relative z-20 -mt-12 lg:mt-0">
        <div className="relative bg-header/70 backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/65 before:to-transparent after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/15 after:to-transparent">
          <ul className="hero-stats mx-auto grid w-full max-w-[76rem] grid-cols-2 gap-x-2 px-6 sm:divide-y-0 lg:grid-cols-4 lg:px-10">
            {stats.map((stat, index) => (
              <li
                key={stat.title}
                className={[
                  "relative flex items-center py-2 sm:py-3",
                  index % 2 === 0
                    ? "sm:after:absolute sm:after:top-1/2 sm:after:right-0 sm:after:h-10 sm:after:w-px sm:after:-translate-y-1/2 sm:after:bg-gradient-to-b sm:after:from-transparent sm:after:via-white/20 sm:after:to-transparent"
                    : "",
                  index < stats.length - 1
                    ? "lg:after:absolute lg:after:top-1/2 lg:after:right-0 lg:after:h-10 lg:after:w-px lg:after:-translate-y-1/2 lg:after:bg-gradient-to-b lg:after:from-transparent lg:after:via-white/20 lg:after:to-transparent"
                    : "lg:after:hidden",
                ].join(" ")}
              >
                <Link
                  href={stat.href}
                  className="group flex min-h-16 w-full items-center gap-2 rounded-xl px-1 py-2 transition-colors duration-200 hover:bg-white/[0.04] sm:justify-center sm:gap-4 sm:px-4"
                >
                  <StatIcon name={stat.icon} />
                  <span>
                    <span
                      className={
                        stat.title === "12+"
                          ? "block text-xl font-bold leading-tight text-header-text transition-colors group-hover:text-accent sm:text-[1.35rem]"
                          : "block text-[15px] font-semibold leading-tight text-header-text transition-colors group-hover:text-accent"
                      }
                    >
                      {stat.title}
                    </span>
                    {stat.detail ? (
                      <span className="mt-0.5 block text-xs text-muted transition-colors group-hover:text-header-text sm:text-[13px]">
                        {stat.detail}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div
          aria-hidden="true"
          className="h-6 bg-gradient-to-b from-header/75 to-background"
        />
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M8 3v10M4 9l4 4 4-4" />
    </svg>
  );
}

function StatIcon({ name }: { name: "code" | "layers" | "cart" | "cube" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-9 shrink-0 text-accent drop-shadow-[0_0_10px_rgba(90,212,240,0.6)] transition-all duration-200 group-hover:scale-105 group-hover:text-[#8ff0ff] group-hover:drop-shadow-[0_0_14px_rgba(90,212,240,0.85)]"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {name === "code" ? (
        <>
          <path d="M10.5 10 5 16l5.5 6M21.5 10 27 16l-5.5 6" />
          <path d="M18 8.5 14 23.5" />
        </>
      ) : null}
      {name === "layers" ? (
        <>
          <path d="M6 12 16 7l10 5-10 5L6 12z" />
          <path d="M6 17.5 16 22.5 26 17.5" />
          <path d="M6 22.5 16 27.5 26 22.5" />
        </>
      ) : null}
      {name === "cart" ? (
        <>
          <circle cx="12" cy="25" r="1.4" />
          <circle cx="22" cy="25" r="1.4" />
          <path d="M5 8h4l2.2 11h12.2l2.2-8H11" />
        </>
      ) : null}
      {name === "cube" ? (
        <>
          <path d="M16 5 27 11v10L16 27 5 21V11L16 5z" />
          <path d="M16 16 27 11M16 16 5 11M16 16v11" />
          <circle cx="16" cy="5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="27" cy="11" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="5" cy="11" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="16" cy="16" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="16" cy="27" r="1.2" fill="currentColor" stroke="none" />
        </>
      ) : null}
    </svg>
  );
}
