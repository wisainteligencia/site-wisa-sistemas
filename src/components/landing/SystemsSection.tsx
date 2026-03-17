import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Phone, LayoutDashboard, Puzzle } from "lucide-react";
import { Button } from "@/components/ui/button";

const systems = [
  { //CARD 1
    id: "gestao-empresarial",
    name: "Gestão Empresarial",
    icon: LayoutDashboard,
    tagline: "Controle e eficiência para diferentes tipo de operação",
    description: "Soluções pensadas para empresas que precisam de organização, controle e crescimento sustentável, independentemente do porte.",
    idealFor: [
      "Comércio varejista e atacadista",
      "Distribuidores",
      "Indústrias",
      "Prestadores de Serviços" ,
      "Empresas com operação administrativa e fiscal estuturada"
    ],
    benefits: [
      "Organização dos processos internos",
      "Controle financeiro e operacional",
      "Gestão de estoque e compras",
      "Apoio à tomada de decisão",
      "Estrutura preparada para crescimento",
    ],
    color: "secondary"
  },
  // CARD 2
  {
    id: "solucoes-modulares",
    name: "Soluções Modulares",
    icon: Puzzle,
    tagline: "Tecnologia que se adapta à sua necessidade",
    description: "Trabalhamos com sistemas modulares, que se adaptam à realidade e ao momento de cada empresa.",
    idealFor: [
      "Empresas que precisam de flexibilidade",
      "Negócios em crescimento",
      "Operações que não querem soluções engessadas",
      "Empresas que desejam implantar por etapas"
    ],
    benefits: [
      "Implantação conforme a necessidade da empresa",
      "Possibilidade de expansão por módulos",
      "integração entre áreas do negócio" ,
      "Mais eficiência no dia a dia" ,
    ],
    color: "secondary"
  }
];
const SystemsSection = () => {
  const whatsappLink = (system: string) => 
    `https://wa.me/553231980374?text=Olá! Gostaria de saber mais sobre os sistemas!`;

  return (
    <section id="sistemas" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Nossos Sistemas
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Soluções que{" "}
            <span className="text-gradient-gold">impulsionam negócios</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Atuamos com soluções de gestão flexíveis, 
            adaptadas ao tipo de operação e às necessidades reais de cada empresa.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {systems.map((system, index) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gradient-card rounded-2xl border border-border/50 overflow-hidden hover:border-secondary/50 transition-all duration-300 hover:shadow-elevated"
            >
              {/* Header */}
              <div className="p-8 border-b border-border/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <system.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-foreground">
                      {system.name}
                    </h3>
                    <p className="text-secondary font-medium">
                      {system.tagline}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {system.description}
                </p>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Ideal For */}
                <div className="mb-6">
                  <h4 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Ideal para:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {system.idealFor.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-8">
                  <h4 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Principais benefícios:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {system.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Button asChild variant="cta" className="w-full">
                  <a href={whatsappLink(system.name)} target="_blank" rel="noopener noreferrer">
                    <Phone className="w-4 h-4 mr-2" />
                    Solicite uma desmontração
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SystemsSection;
