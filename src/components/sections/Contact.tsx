import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER 

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-14 flex flex-col items-center">
          <img src={logo} alt="Logo" className="h-16 w-16 mb-6" />
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let's <span className="text-primary italic">Play</span>
          </h2>
        </div>

        <h3 className="text-2xl font-bold">Reach Out Anytime</h3>
        <p className="text-muted-foreground leading-relaxed mt-3 mb-8 max-w-xl mx-auto">
          Book your slot, ask a question, or come visit us. We'd love to host you on our royal turf.
        </p>

        <div className="space-y-4 max-w-md mx-auto">
          <a href="tel:+918197927858" className="flex items-center gap-4 p-4 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-all group text-left">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone size={20} />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Phone</div>
              <div className="font-semibold">+91 81979 27858</div>
            </div>
          </a>

          <a href="mailto:hello@queenslabturf.com" className="flex items-center gap-4 p-4 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-all group text-left">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail size={20} />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Email</div>
              <div className="font-semibold">kvskyturf1@gmail.com</div>
            </div>
          </a>
        </div>

        <div className="mt-10">
          <div className="text-sm uppercase tracking-widest text-muted-foreground mb-3">Follow Us</div>
          <div className="flex gap-3 justify-center">
            {[
              { icon: Instagram, href: "https://www.instagram.com/kvskyturf?igsh=cDd5YzhsdjFta2hx&utm_source=qr", label: "Instagram" },
              { icon: MessageCircle, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "WhatsApp" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-12 h-12 rounded-full bg-card text-primary border-2 border-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
