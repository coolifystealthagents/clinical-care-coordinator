'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { nav } from '@/lib/content';
import { site } from '@/lib/site';

const footerExplore = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/contact-us', label: 'Contact Us' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export function Attribution({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`attribution${inverse ? ' inverse' : ''}`} href="https://stealthagents.com/" rel="noopener noreferrer">
      <span>Powered by</span>
      <Image src="/brand/stealth-agents-logo-black.png" alt="Stealth Agents" width={98} height={28} />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header data-site-header="sticky" className="site-header">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <Image src="/logo.svg" alt="" width={42} height={42} priority />
          <span className="brand-full">{site.name}</span>
        </Link>
        <nav id="primary-menu" aria-label="Primary navigation" className={open ? 'open' : ''}>
          {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
        <Attribution />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-menu" onClick={() => setOpen((value) => !value)}>
          <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
          <span className="sr-only">Toggle navigation</span>
        </button>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer data-site-footer="true">
      <div className="footer-shell">
        <div className="footer-primary">
          <div className="footer-brand">
            <Link className="brand inverse" href="/" aria-label={`${site.name} home`}>
              <Image src="/logo.svg" alt="" width={48} height={48} />
              <span>{site.name}</span>
            </Link>
            <p>Administrative support for clearer care team handoffs.</p>
          </div>
          <nav className="footer-column footer-services" aria-label="Service navigation">
            <h2>Services</h2>
            <ul>{site.services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.name}</Link></li>)}</ul>
          </nav>
          <nav data-footer-menu="true" className="footer-column footer-links" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>{footerExplore.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </nav>
        </div>
        <section className="site-parent-company" aria-label="Powered by StealthAgents">
          <a className="site-parent-logo" href="https://stealthagents.com/" aria-label="Visit StealthAgents" rel="noopener noreferrer"><img src="/stealthagents-parent-logo.png" alt="StealthAgents" width="149" height="50" loading="lazy" /></a>
          <div><h2>Powered by StealthAgents</h2><p>StealthAgents recruits and supports the remote professionals behind our services, from matching and onboarding to ongoing team support.</p><a className="site-parent-link" href="https://stealthagents.com/" rel="noopener noreferrer">Explore StealthAgents ↗</a></div>
        </section>
        <div className="footer-meta"><p className="copyright">© {new Date().getFullYear()} {site.name}</p></div>
      </div>
    </footer>
  );
}
