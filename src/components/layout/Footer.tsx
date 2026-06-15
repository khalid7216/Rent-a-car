import Link from 'next/link';

const footerLinks = {
  fleet: [
    { href: '/cars', label: 'All Cars' },
    { href: '/cars?category=SUV', label: 'SUVs' },
    { href: '/cars?category=Luxury', label: 'Luxury' },
    { href: '/cars?category=Economy', label: 'Economy' },
    { href: '/cars?category=Sports', label: 'Sports' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/about#contact', label: 'Contact' },
    { href: '/about', label: 'Careers' },
  ],
  support: [
    { href: '/about#faq', label: 'FAQ' },
    { href: '/about#contact', label: 'Support' },
    { href: '/about', label: 'Privacy Policy' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-40 border-t border-[#1A1A1A]/10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-16">
          <div className="col-span-2">
            <Link href="/">
              <span className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                RENT<span className="text-[#2563EB]">/</span>CAR
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#1A1A1A]/50 leading-relaxed max-w-xs">
              Premium car rental experience. Drive the extraordinary with our curated fleet of exceptional vehicles.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1A1A1A]/40 mb-6">Fleet</h4>
            <ul className="space-y-3">
              {footerLinks.fleet.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1A1A1A]/40 mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1A1A1A]/40 mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[#1A1A1A]/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-[#1A1A1A]/30">
            &copy; {new Date().getFullYear()} RENT/CAR. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-[#1A1A1A]/30">Instagram</span>
            <span className="text-xs text-[#1A1A1A]/30">Twitter</span>
            <span className="text-xs text-[#1A1A1A]/30">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
