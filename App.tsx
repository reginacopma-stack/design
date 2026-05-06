import { useEffect, useRef, useState } from "react";
import { ArrowDown, Mail, MapPin, Linkedin, ExternalLink } from "lucide-react";

const navLinks = [
  { label: "Patio", href: "#patio" },
  { label: "Kitchen", href: "#kitchen" },
  { label: "Living / Dining", href: "#living" },
  { label: "Bedroom", href: "#bedroom" },
];

/* ─── Header ─── */
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-[#e5e0d8] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="text-base lg:text-lg font-light tracking-[0.18em] uppercase text-foreground">
            M. F. Nava<span className="text-primary font-normal"> Chávez</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#faf8f5]">
      <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a5875f' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4 animate-fade-in opacity-0 font-medium">
          Arquitecta / Diseño de Interiores
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-tight text-foreground leading-[1.15] mb-6 animate-fade-in-up opacity-0 delay-100">
          María Fernanda
          <br />
          <span className="font-light text-primary">Nava Chávez</span>
        </h1>
        <p className="max-w-lg mx-auto text-sm md:text-[15px] text-muted-foreground leading-[1.8] font-light animate-fade-in opacity-0 delay-300">
          Creo que el interior de un espacio es donde la arquitectura realmente cobra vida.
          Mi trabajo explora la relación entre luz, textura y emoción para diseñar ambientes
          que no solo se ven bien — se sienten bien.
        </p>

        <div className="mt-14 flex items-center justify-center gap-8 animate-fade-in opacity-0 delay-500">
          <a
            href="mailto:fernandanava.arq@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-[11px] tracking-[0.15em] uppercase font-medium rounded-sm hover:bg-primary/90 transition-colors duration-300"
          >
            <Mail className="w-3.5 h-3.5" />
            Contactar
          </a>
          <a
            href="#patio"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            Ver Portafolio
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Project Section ─── */
interface ProjectSectionProps {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  images: { src: string; alt: string }[];
  reverse?: boolean;
}

function ProjectSection({ id, index, title, subtitle, description, images, reverse }: ProjectSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} ref={sectionRef} className="relative py-20 lg:py-28 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-14 lg:mb-18 ${reverse ? "lg:text-right" : ""}`}>
          <div
            className={`flex items-center gap-4 mb-3 ${reverse ? "lg:justify-end" : ""} ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-medium">{index}</span>
            <div className="h-px w-10 bg-primary/30" />
          </div>
          <h2
            className={`text-2xl md:text-3xl lg:text-4xl font-extralight tracking-tight text-foreground mb-2 ${
              isVisible ? "animate-fade-in-up delay-100" : "opacity-0"
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-[11px] tracking-[0.15em] uppercase text-muted-foreground ${
              isVisible ? "animate-fade-in-up delay-200" : "opacity-0"
            }`}
          >
            {subtitle}
          </p>
        </div>

        {/* Content grid */}
        <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-start`}>
          {/* Text */}
          <div className={`${reverse ? "lg:order-2" : "lg:order-1"}`}>
            <p
              className={`text-[15px] md:text-base text-muted-foreground leading-[1.85] font-light ${
                isVisible ? "animate-fade-in-up delay-200" : "opacity-0"
              }`}
            >
              {description}
            </p>
          </div>

          {/* Images */}
          <div className={`${reverse ? "lg:order-1" : "lg:order-2"}`}>
            <div className="grid gap-4">
              {images.map((img, i) => (
                <div
                  key={i}
                  className={`img-reveal rounded-sm overflow-hidden shadow-sm ${
                    images.length > 1 && i === 0 ? "aspect-[16/10]" : "aspect-[16/9]"
                  } ${isVisible ? "animate-fade-in" : "opacity-0"} ${i === 0 ? "" : "delay-300"}`}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-20 lg:mt-28">
        <div className="section-divider" />
      </div>
    </section>
  );
}

/* ─── About / CTA ─── */
function About() {
  return (
    <section className="py-24 lg:py-32 bg-[#f5f2ee] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a5875f' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-6 animate-fade-in opacity-0 font-medium">
          Sobre Mi Enfoque
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extralight tracking-tight text-foreground mb-8 leading-tight animate-fade-in-up opacity-0 delay-100">
          Cada Espacio Tiene una
          <br />
          <span className="text-primary font-light">Historia por Contar</span>
        </h2>
        <p className="text-[15px] text-muted-foreground leading-[1.85] font-light mb-10 animate-fade-in opacity-0 delay-200">
          Mi pasión por el diseño de interiores nace de la convicción de que los espacios que habitamos
          moldean nuestra experiencia diaria. Me especializo en crear renders que comunican no solo
          la estética de un lugar, sino también su atmósfera: la luz de la mañana entrando por una ventana,
          la calidez de la madera bajo los pies, la quietud de una habitación bien pensada.
          Busco colaborar con un equipo que comparta esta visión sensible y detallista del diseño.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 animate-fade-in opacity-0 delay-300">
          <a
            href="mailto:fernandanava.arq@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-[11px] tracking-[0.15em] uppercase font-medium rounded-sm hover:bg-primary/90 transition-colors duration-300"
          >
            <Mail className="w-3.5 h-3.5" />
            fernandanava.arq@gmail.com
          </a>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 text-primary/70" />
            Hermosillo, Sonora
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="relative py-20 lg:py-24 bg-[#f0ece6] border-t border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="text-lg font-light tracking-[0.18em] uppercase text-foreground inline-block mb-4">
              M. F. Nava<span className="text-primary font-normal"> Chávez</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed font-light max-w-xs">
              Arquitecta enfocada en el diseño de interiores y visualización arquitectónica.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-primary mb-5 font-medium">Proyectos</h4>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-primary mb-5 font-medium">Contacto</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:fernandanava.arq@gmail.com"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                <Mail className="w-3.5 h-3.5 text-primary/70" />
                fernandanava.arq@gmail.com
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary/70" />
                Hermosillo, Sonora
              </div>
              <a
                href="#"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                <Linkedin className="w-3.5 h-3.5 text-primary/70" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-[#e5e0d8]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
              © 2026 María Fernanda Nava Chávez
            </p>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2"
            >
              Volver Arriba <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main App ─── */
function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />

      {/* Patio */}
      <ProjectSection
        id="patio"
        index="01"
        title="Outdoor Living"
        subtitle="Patio & Alfresco Kitchen"
        description="An outdoor entertainment space designed for the tropics. A stone-clad wall anchors the alfresco kitchen beneath a wooden pergola, while woven rattan pendants cast warm pools of light across the quartz island. Four woven-bar stools line the counter, inviting conversation. Lush greenery frames both sides — ferns and palms thriving in the shade — with a strip of manicured lawn visible beyond. The render balances natural materials (stone, timber, rattan) with modern appliances, creating a space that feels both rustic and refined."
        images={[{ src: "/images/patio.jpg", alt: "Outdoor patio with alfresco kitchen and rattan pendant lights" }]}
      />

      {/* Kitchen */}
      <ProjectSection
        id="kitchen"
        index="02"
        title="The Heart of Home"
        subtitle="Modern Kitchen"
        description="A warm contemporary kitchen rendered in a palette of cream, walnut, and brushed brass. The U-shaped layout wraps custom shaker cabinetry in soft white, with glass-front uppers revealing curated dishware. A recessed walnut ceiling panel defines the central island zone, where a sculptural brass ring pendant hangs above four upholstered bar stools. Floating walnut shelves with integrated LED strips display ceramics and glassware against a marble slab backsplash. The post-processed lighting mimics late-afternoon sun entering through the sliding patio door, wrapping the space in a golden glow that makes every surface feel tactile and inviting."
        images={[{ src: "/images/kitchen.jpg", alt: "Modern kitchen with white cabinetry and brass accents" }]}
        reverse
      />

      {/* Living / Dining */}
      <ProjectSection
        id="living"
        index="03"
        title="Monochrome Living"
        subtitle="Living & Dining Suite"
        description="A bold, gallery-like open plan rendered entirely in black, white, and warm cream tones. The dining zone centers on a rectangular white table with eight high-back upholstered chairs, illuminated by an avant-garde LED line chandelier that twists overhead like a neon signature. Behind it, oversized black abstract canvases create drama against the cream walls. The living area features sculptural black armchairs and a modular white sofa arranged on a distressed rug. Cove LED lighting traces the ceiling perimeter, washing the space in a soft ambient glow. Every material — from the stone-look flooring to the fabric upholstery — has been pushed through photographic post-processing to achieve magazine-quality depth and texture."
        images={[
          { src: "/images/living-a.jpg", alt: "Living and dining room view from the dining perspective" },
          { src: "/images/living-b.jpg", alt: "Living and dining room view from the living area" },
        ]}
      />

      {/* Bedroom */}
      <ProjectSection
        id="bedroom"
        index="04"
        title="Sanctuary"
        subtitle="Master Bedroom"
        description="A serene master retreat designed around the dialogue between light and material. The headboard wall is a statement in dark walnut paneling, with cream padded vertical inserts that soften the vertical rhythm. King-size bedding in linen white is layered with olive velvet cushions and a striped lumbar pillow, while two round leather ottomans sit at the foot of the bed on a thick cream area rug. Herringbone oak flooring catches morning light streaming through sheer curtains, and the cove LED ceiling traces the room's perimeter with a warm, enveloping glow. Abstract art in muted tones completes the walls, making the room feel like a private gallery of calm."
        images={[{ src: "/images/bedroom.jpg", alt: "Master bedroom with walnut headboard wall and warm lighting" }]}
        reverse
      />

      {/* About / CTA */}
      <About />

      <Footer />
    </div>
  );
}

export default App;
