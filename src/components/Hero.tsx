import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-marketing.jpg";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Marketing Digital"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 animate-scale-in">
            <Sparkles className="w-4 h-4 text-hero-gradient" />
            <span className="text-sm font-medium text-hero-gradient">
              Marketing Digital de Alta Performance
            </span>
          </div>

          {/* Título */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-hero-gradient">
            Transforme Sua Marca em um <span>Império Digital</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto ">
            Estratégias personalizadas que geram resultados reais.
            <br />
            Do planejamento à execução, impulsionamos seu negócio.
          </p>

          {/* Botões */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-hero text-white font-semibold px-8 py-6 text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:brightness-110 border-0"
            >
              Começar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="group relative font-semibold px-8 py-6 text-lg border-2 border-transparent bg-transparent text-white"
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="absolute inset-0 -z-10 rounded-md bg-gradient-hero transition-all duration-200"></span>
              <span className="relative z-10 duration-200">
                Nossos Serviços
              </span>
            </Button>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-3xl mx-auto">
            {[
              { number: "50+", label: "Projetos" },
              { number: "100%", label: "Satisfação" },
              { number: "50+", label: "Clientes" },
              { number: "5x", label: "ROI Médio" },
            ].map((stat, index) => (
              <div
                key={index}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-bold mb-2 text-hero-gradient">
                  {stat.number}
                </div>
                <div className="text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};