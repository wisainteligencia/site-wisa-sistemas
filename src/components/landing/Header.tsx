import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const whatsappLink = "https://wa.me/553231980374?text=Olá! Gostaria de saber mais sobre os sistemas empresariais da WiSa.";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://www.wisaconsultoriaesistemas.com.br/assets/logo-wisa-DPejQbu1.png" 
            alt="WiSa Consultoria e Sistemas" 
            className="h-10 md:h-12 object-contain"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#sistemas" className="text-foreground/80 hover:text-secondary transition-colors font-medium">
            Sistemas
          </a>
          <a href="#solucoes" className="text-foreground/80 hover:text-secondary transition-colors font-medium">
            Soluções
          </a>
          <a href="#porque-wisa" className="text-foreground/80 hover:text-secondary transition-colors font-medium">
            Por que WiSa
          </a>
          <a href="#contato" className="text-foreground/80 hover:text-secondary transition-colors font-medium">
            Contato
          </a>
        </nav>

        <Button 
          asChild 
          variant="cta"
          size="lg"
          className="hidden md:flex"
        >
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Phone className="w-4 h-4 mr-2" />
            Solicite uma Demonstração
          </a>
        </Button>

        <Button 
          asChild 
          variant="cta"
          size="sm"
          className="md:hidden"
        >
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Phone className="w-4 h-4" />
          </a>
        </Button>
      </div>
    </header>
  );
};

export default Header;
