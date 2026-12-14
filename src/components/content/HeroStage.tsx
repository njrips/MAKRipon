import Image from "next/image";
import Link from "next/link";
import { portraits } from "@/content/portraits";

const stats = [
  { icon: "code", title: "12+", detail: "Years Experience" },
  { icon: "layers", title: "Full-Stack", detail: "Engineering" },
  { icon: "cart", title: "Shopify & CRO", detail: "" },
  { icon: "cube", title: "System", detail: "Architecture" },
] as const;

export function HeroStage({
  name,
  promise,
}: {
  name: string;
  promise: string;
}) {
  return (
    <section className="site-hero hero-stage relative overflow-hidden">
      <Image
        src={portraits.world.src}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="hero-world pointer-events-none object-cover object-[center_40%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/72 to-[#07111f]/15"
      />
      <div className="relative mx-auto w-full max-w-[76rem] px-6 pt-12 pb-6 lg:min-h-[36rem] lg:px-10 lg:pt-16 lg:pb-28">
        <div className="relative z-20 max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/10 px-3 py-1 text-sm text-header-text shadow-[0_0_18px_rgba(90,212,240,0.18)]">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent shadow-[0_0_8px_#5ad4f0]"
            />
            Hello, I&apos;m
          </p>
          <h1 className="mt-6 text-[clamp(3.1rem,7vw,5.6rem)] font-semibold tracking-[-0.035em] text-white uppercase leading-[0.92]">
            {name}
          </h1>
          <p className="mt-4 text-2xl font-medium text-accent sm:text-[1.7rem]">
            Senior Software Engineer
          </p>
          <div className="mt-4 h-px w-16 bg-white/35" />
          <p className="mt-6 max-w-md text-xl leading-snug text-white sm:text-[1.65rem] sm:leading-snug">
            {promise}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b78b8] px-6 text-sm font-medium text-white shadow-[0_0_24px_rgba(11,120,184,0.45)]"
            >
              Explore my work
              <ArrowRight />
            </Link>
            <Link
              href="/cv"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-sm font-medium text-white"
            >
              View Résumé
              <ArrowDown />
            </Link>
          </div>
        </div>
      </div>
      <figure className="pointer-events-none relative z-10 mx-auto h-96 w-full max-w-lg sm:h-[30rem] lg:absolute lg:right-[max(0px,calc(50%-38rem))] lg:bottom-0 lg:h-[98%] lg:w-[min(40rem,48%)]">
        <Image
          src={portraits.hero.src}
          alt={portraits.hero.alt}
          fill
          priority
          sizes="(min-width: 1024px) 48rem, 100vw"
          className="hero-portrait object-contain object-bottom lg:object-cover lg:object-[center_10%]"
        />
      </figure>
      <div className="relative z-20 border-t border-white/10 bg-gradient-to-r from-[#07111f] from-45% via-[#07111f]/88 to-[#07111f]/35">
        <ul className="mx-auto grid w-full max-w-[76rem] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <li
              key={stat.title}
              className="flex min-h-20 items-center gap-4 border-white/10 px-6 py-4 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
            >
              <StatIcon name={stat.icon} />
              <span>
                <span
                  className={
                    stat.title === "12+"
                      ? "block text-2xl font-semibold leading-none text-white"
                      : "block text-base font-semibold leading-tight text-white"
                  }
                >
                  {stat.title}
                </span>
                {stat.detail ? (
                  <span className="mt-1 block text-sm text-[#b7c9de]">
                    {stat.detail}
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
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
      className="size-8 shrink-0 text-accent"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {name === "code" ? <path d="M12 9 6 16l6 7M20 9l6 7-6 7" /> : null}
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
        </>
      ) : null}
    </svg>
  );
}
