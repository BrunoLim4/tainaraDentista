import { Button } from "./ui/button";
import { MessageCircle } from "lucide-react";

export const ContactForm = () => {
  const handleWhatsAppClick = () => {
    const message = "Olá! Gostaria de saber mais sobre os serviços de marketing digital.";
    const url = `https://wa.me/557781676771?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Vamos Crescer <span className="text-gradient">Juntos?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Entre em contato e descubra como podemos impulsionar seu negócio para o próximo nível
            </p>

            <Button 
              onClick={handleWhatsAppClick}
              size="lg"
              className="bg-gradient-hero text-white font-semibold px-10 py-6 text-lg shadow-glow hover:shadow-gold transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="mr-2 h-6 w-6" />
              Enviar Mensagem
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
