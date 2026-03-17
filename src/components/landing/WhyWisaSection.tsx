import { motion } from "framer-motion";
import { Award, Heart, Clock, Handshake, Shield, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Experiência Comprovada",
    description: "Mais de 20 anos atuando com sistemas empresariais. Conhecemos os desafios do empresário brasileiro."
  },
  {
    icon: Heart,
    title: "Atendimento Personalizado",
    description: "Cada empresa é única. Entendemos seu negócio para oferecer a solução que realmente faz sentido."
  },
  {
    icon: Headphones,
    title: "Suporte de Verdade",
    description: "Pessoas reais resolvendo problemas reais. Sem filas, sem robôs, sem enrolação."
  },
  {
    icon: Clock,
    title: "Agilidade na Resposta",
    description: "Problemas acontecem. A diferença é a velocidade com que resolvemos para você."
  },
  {
    icon: Handshake,
    title: "Parceria de Longo Prazo",
    description: "Não vendemos e abandonamos. Crescemos junto com você, ano após ano."
  },
  {
    icon: Shield,
    title: "Segurança e Confiança",
    description: "Seus dados estão seguros. Trabalhamos com os mais altos padrões de segurança."
  }
];

const WhyWisaSection = () => {
  return (
    <section id="porque-wisa" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Diferenciais
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Por que escolher a{" "}
            <span className="text-gradient-gold">WiSa?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Não somos apenas mais uma empresa de sistemas. Somos parceiros de 
            negócios comprometidos com o seu sucesso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-gradient-card rounded-xl p-6 border border-border/50 hover:border-secondary/50 transition-all duration-300 hover:shadow-gold"
            >
              <div className="absolute top-6 right-6 text-6xl font-heading font-bold text-foreground/5">
                {String(index + 1).padStart(2, '0')}
              </div>
              
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors relative z-10">
                <reason.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground relative z-10">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "20+", label: "Anos de experiência" },
            { value: "500+", label: "Clientes atendidos" },
            { value: "98%", label: "Taxa de satisfação" },
            { value: "24h", label: "Tempo médio de resposta" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyWisaSection;
