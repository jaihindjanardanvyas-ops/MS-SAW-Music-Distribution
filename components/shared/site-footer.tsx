import Link from 'next/link';
import { Music2, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

const footerLinks = {
  Platform: [
    { href: '/dashboard', label: 'Artist Dashboard' },
    { href: '/dashboard/upload', label: 'Upload Music' },
    { href: '/dashboard/releases', label: 'Releases' },
    { href: '/dashboard/analytics', label: 'Analytics' },
  ],
  Company: [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
    { href: '/faq', label: 'FAQ' },
  ],
  Legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms & Conditions' },
  ],
};

const socials = [
  { icon: Twitter, href: '#' },
  { icon: Instagram, href: '#' },
  { icon: Youtube, href: '#' },
  { icon: Facebook, href: '#' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-bg">
                <Music2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">
                MS SAW <span className="gradient-text">Music</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Distribute your music to 150+ streaming platforms worldwide. Keep
              100% of your royalties and reach millions of listeners.
            </p>
            <div className="mt-4 flex gap-3">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MS SAW Music Distribution. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted for artists, by artists.
          </p>
        </div>
      </div>
    </footer>
  );
}
