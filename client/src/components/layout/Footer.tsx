import { Link } from "wouter";
import { Shield, MapPin, Mail, Phone, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background text-muted-foreground pt-20 pb-10 border-t border-border">
      <div className="container-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-primary rounded-lg text-primary-foreground">
                <Shield className="h-6 w-6" />
              </div>
              <span className="text-xl font-display font-bold text-foreground tracking-tight">
                Blue Mogul
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Veteran-owned Houston MSP delivering private cloud, managed IT, and enterprise connectivity across Texas, Louisiana, and North Carolina.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/company/bluemogul" target="_blank" rel="noopener noreferrer" className="p-2 rounded-sm bg-background hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/BlueMogul/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-sm bg-background hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><a href="https://go.mypartner.io/business-financing/?ref=0014x000018k8VEAAY" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Financing</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-foreground font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="hover:text-primary transition-colors">Broadband Solutions</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Voice Services</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Managed IT Services</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Cybersecurity</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-foreground font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">801 Travis St<br />Houston, TX 77002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+13463095514" className="hover:text-foreground transition-colors">346.309.5514</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>contact@bluemogul.biz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 Blue Mogul Enterprise, LLC. All rights reserved. | Veteran-Owned | Houston, Texas</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/gdpr" className="hover:text-foreground transition-colors">GDPR</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
