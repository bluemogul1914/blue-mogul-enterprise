import { Link } from "wouter";
import { Shield, MapPin, Mail, Phone, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#888888] pt-20 pb-10 border-t border-[#2a2a2a]">
      <div className="container-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-[#00ff88] rounded-lg text-black">
                <Shield className="h-6 w-6" />
              </div>
              <span className="text-xl font-display font-bold text-[#f5f5f5] tracking-tight">
                Blue Mogul
              </span>
            </Link>
            <p className="text-[#888888] leading-relaxed">
              Veteran-owned Houston MSP delivering private cloud, managed IT, and enterprise connectivity across Texas, Louisiana, and North Carolina.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/company/bluemogul" target="_blank" rel="noopener noreferrer" className="p-2 rounded-sm bg-[#141414] hover:bg-[#00ff88] hover:text-black transition-colors text-[#888888]">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/BlueMogul/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-sm bg-[#141414] hover:bg-[#00ff88] hover:text-black transition-colors text-[#888888]">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#f5f5f5] font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="hover:text-[#00ff88] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#00ff88] transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-[#00ff88] transition-colors">Contact</Link></li>
              <li><a href="https://go.mypartner.io/business-financing/?ref=0014x000018k8VEAAY" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ff88] transition-colors">Financing</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#f5f5f5] font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="hover:text-[#00ff88] transition-colors">Broadband Solutions</Link></li>
              <li><Link href="/services" className="hover:text-[#00ff88] transition-colors">Voice Services</Link></li>
              <li><Link href="/services" className="hover:text-[#00ff88] transition-colors">Managed IT Services</Link></li>
              <li><Link href="/services" className="hover:text-[#00ff88] transition-colors">Cybersecurity</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#f5f5f5] font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#00ff88] shrink-0 mt-0.5" />
                <span className="text-[#888888]">801 Travis St<br />Houston, TX 77002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#00ff88] shrink-0" />
                <a href="tel:+13463095514" className="hover:text-[#f5f5f5] transition-colors">346.309.5514</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#00ff88] shrink-0" />
                <span>contact@bluemogul.biz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2a2a2a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#888888]">
          <p>© 2026 Blue Mogul Enterprise, LLC. All rights reserved. | Veteran-Owned | Houston, Texas</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#f5f5f5] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#f5f5f5] transition-colors">Terms of Service</Link>
            <Link href="/gdpr" className="hover:text-[#f5f5f5] transition-colors">GDPR</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
