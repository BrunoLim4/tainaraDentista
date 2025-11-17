import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { DentistSection } from "@/components/DentistSection";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Portfolio />
      <DentistSection />
      <ContactForm />
      <Footer />
      <WhatsAppButton phoneNumber="5511999999999" />
    </main>
  );
};

export default Index;
