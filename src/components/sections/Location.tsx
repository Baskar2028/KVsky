import { MapPin, ExternalLink } from "lucide-react";

const MAP_URL = "https://maps.app.goo.gl/nPHph2TanMo5ozAL8";
const EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.553375057966!2d77.64857599999999!3d13.064076400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae190072a124ab%3A0x76fe55da00dc8bf5!2sKV%20Sky%20Turf!5e0!3m2!1sen!2sin!4v1777901037933!5m2!1sen!2sin";

const Location = () => {
  return (
    <section id="location" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">Find Us</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 flex items-center justify-center gap-3">
            <MapPin className="text-primary" /> Our Location near 
          </h2>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-card">
          <iframe
            src={EMBED}
            title="KV sky Location"
            className="w-full h-[450px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="text-center mt-8">
          <a href={MAP_URL} target="_blank" rel="noreferrer" className="btn-red">
            <ExternalLink size={18} /> View on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default Location;
