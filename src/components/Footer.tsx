import { Instagram } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '@/src/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-[#111110] text-white pt-20 pb-10 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          
          {/* Brand */}
          <div>
            <h3 className="font-serif italic text-3xl text-brand-gold mb-6">Still Glowin</h3>
            <p className="text-brand-muted/40 max-w-xs leading-relaxed">
              Kitchener's Cozy Nail Studio. Professional care, artistic precision, and a space designed for your relaxation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-brand-muted/60 hover:text-brand-gold transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="tel:2268999597" className="text-brand-muted/60 hover:text-brand-gold transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-8">Contact & Hours</h4>
            <div className="space-y-4 text-brand-muted/60">
              <p>{CONTACT.address}</p>
              <p>{CONTACT.phone}</p>
              <p>{CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-brand-muted/30 uppercase tracking-widest">
            © {new Date().getFullYear()} Still Glowin. All rights reserved.
          </p>
          <a 
            href={`https://instagram.com/${CONTACT.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
          >
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
