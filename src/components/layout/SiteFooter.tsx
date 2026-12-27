import { ContactAddress } from "@/components/content/ContactAddress";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { FooterBrand, FooterNav } from "@/components/layout/FooterNav";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { site } from "@/content/site";

export function SiteFooter({ brand, year }: { brand: string; year: number }) {
  const contact = site.profile.contact;

  return (
    <footer className="site-footer mt-auto border-t border-line bg-header text-header-text">
      <div className="mx-auto grid w-full max-w-[76rem] gap-8 px-6 py-10 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12 lg:px-10">
        <div>
          <FooterBrand brand={brand} />
          <p className="site-hero-quiet mt-2 max-w-md">
            Engineering Beyond Code
          </p>
          {contact ? (
            <p className="mt-4">
              <ContactAddress contact={contact} className="text-header-text" />
            </p>
          ) : (
            <p className="site-hero-quiet mt-4 max-w-md text-sm">
              A public contact path will be added after it is approved.
            </p>
          )}
        </div>
        <FooterNav />
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[76rem] flex-col gap-3 px-6 py-4 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p className="site-hero-quiet text-xs">
            © {year} {brand}. All rights reserved.
          </p>
          <div className="footer-tools flex flex-wrap items-center gap-x-5 gap-y-1 print:hidden">
            <CommandPalette />
            <MotionToggle />
            <a
              href="#top"
              className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
