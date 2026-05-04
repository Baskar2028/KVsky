import heroBg from "@/assets/hero-bg.jpeg";
import { Crown } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />

      <div className="relative z-10 text-center px-6 max-w-4xl fade-up">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/90 text-primary-foreground text-sm font-semibold mb-6 backdrop-blur-sm">
          <Crown size={16} /> Premium Sports Turf
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6">
          Play Like a <span className="text-primary italic">Pro</span>
        </h1>
        <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
          Where Champions Train. Experience the ultimate rooftop turf with world-class quality and premium lighting.
        </p>
      <a href="#turfs" className="btn-red text-lg">Book Now</a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/80 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
