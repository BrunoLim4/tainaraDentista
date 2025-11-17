import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Sparkles, ArrowRight, Award, Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import dentistImage from "@/assets/tainaraDentista.jpg";

export const DentistSection = () => {
  const navigate = useNavigate();

  const specialties = [
    "Implantodontia",
    "Estética Dental",
    "Ortodontia",
    "Clareamento"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-secondary/5 via-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <Badge variant="outline" className="mb-4 border-secondary text-secondary">
              <Sparkles className="w-3 h-3 mr-1" />
              Portfólio Especial
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Transformando Sorrisos em
              <span className="block text-gradient-dentist mt-2">Obras de Arte</span>
            </h2>
          </div>

          <Card className="overflow-hidden border-secondary/20 shadow-elegant animate-scale-in">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Side */}
              <div className="relative h-85 md:h-auto">
                <img 
                  src={dentistImage} 
                  alt="Dra. Tainara Dutra" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 to-transparent"></div>
                
                {/* Floating Badges */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                  <Badge className="bg-secondary text-white shadow-lg">
                    <Award className="w-3 h-3 mr-1" />
                    Especialista
                  </Badge>
                  <Badge className="bg-primary text-white shadow-lg">
                    <Star className="w-3 h-3 mr-1" />
                    +100 Sorrisos
                  </Badge>
                </div>
              </div>

              {/* Content Side */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <h3 className="text-3xl font-bold mb-2 text-gradient-dentist">
                    Dra. Tainara Dutra
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Cirurgiã-Dentista | CRO 2319
                  </p>
                  <p className="text-foreground leading-relaxed mb-6">
                    Especialista em transformar sorrisos com técnicas avançadas e atendimento humanizado. 
                    Cada paciente é único e merece um tratamento personalizado para alcançar o sorriso dos sonhos.
                  </p>
                </div>

                {/* Specialties */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center">
                    <Heart className="w-4 h-4 mr-2 text-secondary" />
                    ESPECIALIDADES
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map((specialty, index) => (
                      <Badge 
                        key={index} 
                        variant="outline" 
                        className="border-secondary/30 text-foreground"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Button 
                  onClick={() => navigate('/dentist-portfolio')}
                  size="lg"
                  className="bg-gradient-dentist text-white font-semibold shadow-elegant hover:shadow-gold transition-all duration-300 hover:scale-105 w-full md:w-auto"
                >
                  Ver Portfólio Completo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Trust Elements */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                  {[
                    { number: "4+", label: "Anos" },
                    { number: "100+", label: "Pacientes" },
                    { number: "5.0", label: "Avaliação" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-gradient-dentist mb-1">
                        {stat.number}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
