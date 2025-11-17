import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, Target } from "lucide-react";

const projects = [
  {
    category: "E-commerce",
    title: "Loja de Moda Online",
    results: "+320% em vendas",
    metric: "ROI: 5.2x",
    icon: TrendingUp,
    gradient: "from-primary to-primary-glow"
  },
  {
    category: "Saúde & Bem-estar",
    title: "Clínica Odontológica",
    results: "+250% pacientes novos",
    metric: "CAC: -45%",
    icon: Users,
    gradient: "from-secondary to-secondary-glow"
  },
  {
    category: "Educação",
    title: "Curso Online",
    results: "+180% conversão",
    metric: "8.500 alunos",
    icon: Target,
    gradient: "from-accent to-accent-glow"
  },
  {
    category: "Restaurante",
    title: "Delivery Gourmet",
    results: "+400% pedidos",
    metric: "ROI: 6.8x",
    icon: TrendingUp,
    gradient: "from-primary to-accent"
  },
  {
    category: "Serviços",
    title: "Consultoria Financeira",
    results: "+210% leads",
    metric: "Conversão: 32%",
    icon: Users,
    gradient: "from-accent to-primary"
  },
  {
    category: "Tecnologia",
    title: "SaaS B2B",
    results: "+150% MRR",
    metric: "Churn: -28%",
    icon: Target,
    gradient: "from-primary-glow to-secondary"
  }
];

export const Portfolio = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Casos de Sucesso
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Resultados que <span className="text-gradient">Impressionam</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estratégias personalizadas que geraram crescimento exponencial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            
            return (
              <Card 
                key={index}
                className="p-6 hover-lift bg-card border-border/50 group cursor-pointer overflow-hidden relative animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary" className="bg-muted">
                      {project.category}
                    </Badge>
                    <div className={`w-10 h-10 bg-gradient-to-br ${project.gradient} rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-gradient">
                      {project.results}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {project.metric}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
