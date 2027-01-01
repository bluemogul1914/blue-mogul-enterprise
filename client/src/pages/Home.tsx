import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Globe, Server, Phone, Users, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-grid opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background/50"></div>

        <div className="container-padding relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-3xl"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-primary/10 text-primary border border-primary/30 text-sm font-mono mb-6">
                <Shield className="w-4 h-4" />
                VETERAN-OWNED MSP
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-none mb-6 font-display tracking-tight">
                Your Trusted <span className="text-primary">IT Partner</span> for Enterprise Growth
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                Empower your business with reliable IT solutions. Military precision meets managed services, cybersecurity, and enterprise connectivity.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Link href="/services">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground text-lg h-14 px-8 font-bold shadow-xl shadow-[#0047AB]/20 hover:scale-105 transition-all">
                    Explore Services
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="text-lg h-14 px-8 bg-transparent text-foreground border-2 border-border hover:bg-secondary hover:text-primary hover:border-primary">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hidden lg:block relative"
            >
               <div className="relative rounded-sm overflow-hidden shadow-2xl border border-border glow-accent">
                 <img 
                   src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                   alt="IT Analytics Dashboard"
                   className="w-full h-auto object-cover"
                 />
                 <div className="absolute inset-0 bg-primary/5 mix-blend-overlay"></div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - Terminal Style */}
      <section className="bg-secondary py-12 border-y border-border">
        <div className="container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Years IT Experience", value: "10+", icon: Clock },
              { label: "Service Locations", value: "6", icon: MapPin },
              { label: "Support Available", value: "24/7", icon: Users },
              { label: "Veteran Owned", value: "100%", icon: Shield },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="text-4xl font-mono font-bold font-display mb-1 text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-mono uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-background">
        <div className="container-padding">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
                alt="Blue Mogul Team"
                className="rounded-sm shadow-2xl border border-border"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-sm"></div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="Veteran-Owned Excellence in IT Services" 
                alignment="left"
                className="mb-8"
              />
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Blue Mogul brings military precision and reliability to your business technology. As a veteran-owned managed service provider, we understand the importance of mission-critical systems and reliable support.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We specialize in delivering comprehensive IT solutions tailored to the unique needs of small and medium businesses, schools, and government agencies across Texas, Louisiana, and North Carolina.
              </p>
              <Link href="/about">
                <Button className="bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-black font-semibold">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-secondary">
        <div className="container-padding">
          <SectionHeading 
            title="Comprehensive IT Solutions" 
            subtitle="Designed to optimize operations, enhance security, and provide reliable connectivity."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Broadband Solutions",
                desc: "Reliable high-speed connectivity with fiber, wireless, and global 5G options to keep your business connected anywhere.",
                icon: Globe
              },
              {
                title: "Voice Solutions",
                desc: "Modern communication systems including Cloud PBX, SIP Trunking, and traditional voice lines for clear business communications.",
                icon: Phone
              },
              {
                title: "Managed IT Services",
                desc: "Complete IT management including Office365, Nextcloud, patching, DaaS, and cloud infrastructure support.",
                icon: Server
              },
              {
                title: "Cybersecurity",
                desc: "Comprehensive security with audits, continuous monitoring, and endpoint protection to safeguard your valuable data.",
                icon: Shield
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full bg-background border-border hover:border-primary transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">{service.desc}</p>
                    <Link href="/services" className="inline-flex items-center text-primary font-semibold hover:underline">
                      Learn more <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container-padding">
          <SectionHeading 
            title="What Our Clients Say" 
            subtitle="Trusted by businesses across Texas, Louisiana, and North Carolina."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Blue Mogul transformed our IT infrastructure. Their veteran-led team provided exceptional service beyond our expectations.",
                author: "Diane Williams",
                role: "Chairperson, WHF Group"
              },
              {
                quote: "Their cybersecurity solutions gave us peace of mind. Professional, responsive, and truly invested in our success.",
                author: "Derrick Mahoney",
                role: "Broker, Mahoney Elite Realty"
              },
              {
                quote: "The broadband solution they implemented has dramatically improved our connectivity. A reliable partner we can trust.",
                author: "Tonya Thomas",
                role: "CEO, Stileto Chique"
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-secondary p-8 border border-border hover:border-primary transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <CheckCircle2 key={i} className="w-5 h-5 text-primary fill-[#0047AB]" />
                  ))}
                </div>
                <p className="text-foreground mb-6">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.06) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        <div className="container-padding relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-primary-foreground mb-6">
            Ready to Transform Your IT Operations?
          </h2>
          <p className="text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
            Schedule a consultation with our team to discuss how Blue Mogul can help optimize your technology infrastructure.
          </p>
          <a href="https://docs.bluemogul.us/apps/calendar/appointment/Hb9HwMeRzEgj" target="_blank" rel="noopener noreferrer">
            <Button className="h-14 px-8 bg-background text-primary hover:bg-secondary font-bold text-lg shadow-xl">
              Schedule Consultation
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}