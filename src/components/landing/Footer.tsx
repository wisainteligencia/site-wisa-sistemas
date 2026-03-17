import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-wine-dark border-t border-border/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and description */}
          <div>
            <img 
              src="https://www.wisaconsultoriaesistemas.com.br/assets/logo-wisa-DPejQbu1.png" 
              alt="WiSa Consultoria e Sistemas" 
              className="h-10 mb-4"
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Consultoria empresarial, sistemas corporativos e automação comercial. 
              Estruturamos, organizamos e sustentamos sua operação com eficiência, 
              segurança e previsibilidade.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#sistemas" className="text-muted-foreground hover:text-secondary transition-colors text-sm">
                  Nossos Sistemas
                </a>
              </li>
              <li>
                <a href="#solucoes" className="text-muted-foreground hover:text-secondary transition-colors text-sm">
                  Soluções
                </a>
              </li>
              <li>
                <a href="#porque-wisa" className="text-muted-foreground hover:text-secondary transition-colors text-sm">
                  Por que WiSa
                </a>
              </li>
              <li>
                <a href="#contato" className="text-muted-foreground hover:text-secondary transition-colors text-sm">
                  Contato
                </a>
              </li>
              <li>
                <a 
                  href="https://www.wisaconsultoriaesistemas.com.br" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors text-sm"
                >
                  Site Institucional
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://wa.me/553231980374" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  (32) 3198-0374
                </a>
              </li>
              <li>
                <a 
                  href="mailto:contato@wisaconsultoriaesistemas.com.br"
                  className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  contato@wisaconsultoriaesistemas.com.br
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Minas Gerais - Brasil
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © {new Date().getFullYear()} WiSa Consultoria e Sistemas. Todos os direitos reservados.
          </p>
          <p className="text-muted-foreground text-xs">
            De Minas Gerais para todo o Brasil 🇧🇷
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
