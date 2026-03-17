import { motion } from "framer-motion";
import { AlertTriangle, Clock, FileX, TrendingDown, Calculator, Users } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Sistema Desatualizado",
    description: "Software antigo sem suporte, travando e causando prejuízos diários ao seu negócio."
  },
  {
    icon: Calculator,
    title: "Falta de Controle Financeiro",
    description: "Contas a pagar e receber desorganizadas, sem visão clara do fluxo de caixa."
  },
  {
    icon: FileX,
    title: "Dificuldade com Emissão Fiscal",
    description: "Notas fiscais rejeitadas, problemas com o fisco e medo de multas e penalidades."
  },
  {
    icon: Clock,
    title: "Processos Manuais",
    description: "Horas perdidas em planilhas e controles manuais que poderiam ser automatizados."
  },
  {
    icon: TrendingDown,
    title: "Perda de Vendas",
    description: "Sem controle de estoque adequado, você perde vendas por falta de produtos."
  },
  {
    icon: Users,
    title: "Suporte Inexistente",
    description: "Ficou sozinho quando mais precisa? Suporte ruim gera parada e prejuízo."
  }
];

const ProblemsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
            Problemas Comuns
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Sua empresa enfrenta algum{" "}
            <span className="text-gradient-gold">desses desafios?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Esses problemas são mais comuns do que você imagina. A boa notícia? 
            Todos têm solução.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-gradient-card rounded-xl p-6 border border-border/50 hover:border-destructive/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">
                {problem.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
