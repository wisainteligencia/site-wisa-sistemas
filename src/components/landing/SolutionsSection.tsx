import { motion } from "framer-motion";
import { CheckCircle2, Headphones, Settings, Shield, Zap, Users } from "lucide-react";

const solutions = [
  {
    icon: Settings,
    title: "Implantação Assistida",
    description: "Do início ao fim, acompanhamos cada etapa da implantação do seu sistema, garantindo que tudo funcione perfeitamente."
  },
  {
    icon: Headphones,
    title: "Suporte Humanizado",
    description: "Nada de robôs. Atendimento real, por pessoas que entendem do seu negócio e resolvem seus problemas."
  },
  {
    icon: Shield,
    title: "Segurança e Conformidade",
    description: "Sistemas atualizados com a legislação, garantindo que sua empresa esteja sempre em dia com o fisco."
  },
  {
    icon: Zap,
    title: "Agilidade nos Processos",
    description: "Automatize tarefas repetitivas, elimine retrabalho e ganhe tempo para focar no que importa."
  },
  {
    icon: Users,
    title: "Treinamento Completo",
    description: "Capacitamos sua equipe para usar o sistema com confiança e extrair o máximo de cada funcionalidade."
  },
  {
    icon: CheckCircle2,
    title: "Parceria Contínua",
    description: "Não somos apenas fornecedores. Somos parceiros do seu crescimento, acompanhando sua evolução."
  }
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Como Ajudamos
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            A WiSa resolve{" "}
            <span className="text-gradient-gold">seus desafios</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Com mais de 20 anos de experiência, desenvolvemos uma metodologia que 
            garante sucesso na implantação e operação do seu sistema.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-gradient-card rounded-xl p-6 border border-border/50 hover:border-secondary/50 transition-all duration-300 hover:shadow-gold"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <solution.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">
                {solution.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
