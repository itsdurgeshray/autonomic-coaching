import { RootDocument, rootMetadata, rootViewport } from '@/components/layout/RootDocument';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import {
  footerNav,
  footerNote,
  mobileNav,
  pageNotes,
  primaryNav,
  requestCta,
  socialNav,
} from '@/content/navigation';
import { site } from '@/lib/site';
import '@/styles/site.css';

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument>
      <a href="#main" className="skip">
        Skip to main content
      </a>
      <SiteHeader
        items={primaryNav}
        mobileItems={mobileNav}
        ctaLabel={requestCta}
        brand={site.name}
      />
      <main id="main">{children}</main>
      <SiteFooter
        brand={site.name}
        ctaLabel={requestCta}
        links={footerNav}
        socials={socialNav}
        notes={[footerNote]}
        pageNotes={pageNotes}
      />
    </RootDocument>
  );
}
