import { motion } from "framer-motion";
import { ArrowRight, Phone, Rocket, Sparkles, Briefcase, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const whatsappLink = "https://wa.me/553231980374?text=Olá! Gostaria de falar com um especialista sobre sistemas empresariais.";

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-wine-light/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-foreground/80">
              De Minas Gerais para todo o Brasil
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
          >
            Sistemas Empresariais que{" "}
            <span className="text-gradient-gold">Transformam</span>{" "}
            sua Gestão
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Implantação, atualização e suporte especializado em sistemas ERP. 
            Organize suas finanças, estoque, vendas e fiscal em uma única solução 
            feita para o seu negócio crescer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild variant="cta" size="xl" className="animate-pulse-gold">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Phone className="w-5 h-5 mr-2" />
                Solicite uma Demonstração
              </a>
            </Button>

            <Button asChild variant="outline" size="xl">
              <a href="#sistemas">
                Conheça Nossos Sistemas
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto"
        >
          {[
            {
              icon: <Briefcase className="w-8 h-8" />,
              title: "Gestão Completa",
              description: "Financeiro, estoque, vendas e fiscal integrados"
            },
            {
              icon: <Rocket className="w-8 h-8" />,
              title: "Suporte Especializado",
              description: "Atendimento humano e personalizado"
            },
            {
              icon: <Zap className="w-8 h-8" />,
              title: "Implantação Assistida",
              description: "Acompanhamento do início ao fim"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6 text-center hover:border-secondary/50 transition-all duration-300 hover:shadow-gold"
            >
              <div className="mb-4 text-secondary flex justify-center">{feature.icon}</div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-secondary/50 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-secondary"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
