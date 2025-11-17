import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Award, Heart, Smile, Star, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import dentistImage from "@/assets/tainaraPreta.jpg";
import clinicImage from "@/assets/dental-clinic.jpg";

const DentistPortfolio = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Implantes Dentários",
      description: "Restauração completa com tecnologia de ponta",
      icon: Smile
    },
    {
      title: "Estética Dental",
      description: "Lentes de contato e facetas em porcelana",
      icon: Sparkles
    },
    {
      title: "Ortodontia Invisível",
      description: "Alinhadores transparentes para sorriso perfeito",
      icon: Star
    },
    {
      title: "Clareamento",
      description: "Dentes brancos e radiantes com segurança",
      icon: Heart
    }
  ];

  const beforeAfter = [
    { id: 1, title: "Reabilitação com Implantes" },
    { id: 2, title: "Lentes de Contato Dental" },
    { id: 3, title: "Ortodontia Invisível" },
    { id: 4, title: "Clareamento Dental" },
    { id: 5, title: "Facetas de Porcelana" },
    { id: 6, title: "Design de Sorriso" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="hover:text-secondary transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar à Página Principal
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-secondary/10 via-background to-primary/5 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-up">
                <Badge variant="outline" className="mb-4 border-secondary text-secondary">
                  <Award className="w-3 h-3 mr-1" />
                  Especialista em Estética Dental
                </Badge>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Dra. Tainara Dutra
                  <span className="block text-gradient-dentist mt-2">Odontologia</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Transformando vidas através de sorrisos. Especialista em estética dental com mais de 4 anos de experiência e mais de 100 sorrisos transformados.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button 
                    size="lg"
                    className="bg-gradient-dentist text-white font-semibold shadow-elegant hover:shadow-gold transition-all duration-300 hover:scale-105"
                    onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
                  >
                    Agendar Consulta
                    <Heart className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg"
                    className="border-2 border-secondary hover:bg-secondary hover:text-white transition-all duration-300"
                  >
                    Ver Galeria
                  </Button>
                </div>
              </div>

              <div className="relative animate-scale-in">
                <div className="absolute -inset-4 rounded-3xl opacity-20 blur-2xl"></div>
                <img 
                  src={dentistImage} 
                  alt="Dra. Tainara Dutra" 
                  className="relative rounded-3xl shadow-elegant w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-up">
                <img 
                  src={clinicImage} 
                  alt="Clínica Odontológica" 
                  className="rounded-2xl shadow-elegant"
                />
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-4xl font-bold mb-6">
                  Sobre a <span className="text-gradient-dentist">Especialista</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Cirurgiã-dentista formada pela Universidade de São Paulo (USP), com especialização em Implantodontia e Estética Dental. Atualização constante em técnicas e tecnologias de ponta para oferecer o melhor tratamento aos pacientes.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold mb-1">Especialização em Implantodontia</h4>
                      <p className="text-sm text-muted-foreground">Certificação internacional em implantes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold mb-1">Mestrado em Estética Dental</h4>
                      <p className="text-sm text-muted-foreground">Pesquisa em harmonização orofacial</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold mb-1">Membro da SBEO</h4>
                      <p className="text-sm text-muted-foreground">Sociedade Brasileira de Estética Odontológica</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Serviços <span className="text-gradient-dentist">Especializados</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Tratamentos personalizados para cada necessidade
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card 
                    key={index}
                    className="p-8 hover-lift bg-card border-secondary/20 group cursor-pointer animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-dentist rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-glow transition-all duration-300">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-up">
              <Badge variant="outline" className="mb-4 border-secondary text-secondary">
                Resultados Reais
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Antes & Depois
              </h2>
              <p className="text-xl text-muted-foreground">
                Transformações que falam por si
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {beforeAfter.map((item, index) => (
                <Card 
                  key={item.id}
                  className="overflow-hidden hover-lift cursor-pointer group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-square bg-gradient-to-br from-secondary/10 to-primary/10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-dentist opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <Smile className="w-16 h-16 text-secondary/30" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-center group-hover:text-secondary transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-secondary/10 via-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Pronto para Transformar
              <span className="block text-gradient-dentist mt-2">Seu Sorriso?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Agende uma avaliação e descubra como podemos criar o sorriso dos seus sonhos
            </p>
            <Button 
              size="lg"
              className="bg-gradient-dentist text-white font-semibold shadow-elegant hover:shadow-gold transition-all duration-300 hover:scale-105 px-8 py-6 text-lg"
              onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            >
              Agendar Avaliação Gratuita
              <Heart className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4 text-gradient-dentist">
            Dra. Tainara Dutra
          </h3>
          <p className="text-background/70 mb-6">
            CRO 12345 | Especialista em Estética Dental e Implantodontia
          </p>
          <p className="text-sm text-background/70">
            © 2024 Dra. Tainara Dutra. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <WhatsAppButton 
        phoneNumber="5511999999999" 
        message="Olá! Gostaria de agendar uma avaliação odontológica."
        variant="dentist"
      />
    </div>
  );
};

export default DentistPortfolio;
