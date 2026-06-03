import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer id="footer" className="bg-navy text-white pt-24 pb-8 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          
          <div className="space-y-6">
            <h3 className="font-[family:var(--font-playfair)] text-3xl font-bold text-gold">Rani Multi Services</h3>
            <p className="text-gray-300 font-sans leading-relaxed text-sm max-w-sm">
              Your trusted partner in overseas education and global career recruitment. Bridging borders, realizing dreams.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-gray-400">Quick Links</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li><Link href="/" className="text-gray-300 hover:text-gold transition-colors inline-block uppercase tracking-widest font-semibold">Home</Link></li>
              <li><Link href="/study-abroad" className="text-gray-300 hover:text-gold transition-colors inline-block uppercase tracking-widest font-semibold">Study Programs</Link></li>
              <li><Link href="/work-abroad" className="text-gray-300 hover:text-gold transition-colors inline-block uppercase tracking-widest font-semibold">Work Opportunities</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-gold transition-colors inline-block uppercase tracking-widest font-semibold">Contact Us</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-gray-400">Contact Details</h4>
            <ul className="space-y-4 text-gray-300 font-sans text-sm">
              <li className="flex items-start gap-3 hover:text-white transition-colors">
                <span className="leading-relaxed">
                  {CONTACT.addressLines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br /> }
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-3 hover:text-white transition-colors">
                <span>{CONTACT.phone}</span>
              </li>
              <li className="flex items-center gap-3 hover:text-white transition-colors">
                <span>{CONTACT.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-gray-400 font-sans uppercase tracking-[0.1em]">
          <p>&copy; {new Date().getFullYear()} Rani Multi Services. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="https://www.facebook.com/p/Rani-Multiservices-PVT-Ltd-100095033314594/" className="hover:text-gold transition-colors flex items-center gap-2" aria-label="Facebook"><Facebook size={16}/></Link>
            <Link href="https://www.instagram.com/rani_multi_services/" className="hover:text-gold transition-colors flex items-center gap-2" aria-label="Instagram"><Instagram size={16}/></Link>
            <Link href="https://www.youtube.com/channel/UCHgl6eJ0BPM8J5R4mCcJWAw" className="hover:text-gold transition-colors flex items-center gap-2" aria-label="Youtube"><Youtube size={16}/></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
