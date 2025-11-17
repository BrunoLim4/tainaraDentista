import { Card } from "./ui/card";
import { Megaphone, Search, Share2, BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Megaphone,
    title: "Gestão de Redes Sociais",
    description: "Criação de conteúdo estratégico, planejamento editorial e engajamento para crescimento orgânico.",
    features: ["Conteúdo criativo", "Crescimento orgânico", "Engajamento ativo"]
  },
  {
    icon: Sparkles,
    title: "Branding Digital",
    description: "Construção e fortalecimento da identidade da sua marca no ambiente digital.",
    features: ["Identidade visual", "Posicionamento", "Storytelling"]
  },
  {
    icon: TrendingUp,
    title: "Consultoria Estratégica",
    description: "Planejamento personalizado para acelerar o crescimento do seu negócio online.",
    features: ["Estratégia sob medida", "Mentorias", "Planos de ação"]
  }
];

export const Services = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleCards(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Serviços que <span className="text-gradient">Transformam</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas de marketing digital para fazer seu negócio decolar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={index}
                ref={(el) => cardsRef.current[index] = el}
                data-index={index}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <Card className="p-8 h-full hover-lift bg-card border-border/50 group cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-hero rounded-xl flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
