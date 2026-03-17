import { motion } from "framer-motion";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  const whatsappLink = "https://wa.me/553231980374?text=Olá! Gostaria de agendar uma consultoria sobre sistemas empresariais.";

  return (
    <section className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-wine-light/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <MessageCircle className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-foreground/80">
              Consultoria Gratuita
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Pronto para{" "}
            <span className="text-gradient-gold">transformar</span>{" "}
            a gestão da sua empresa?
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
           Solicite agora uma desmontração. Vamos entender sua 
            situação e apresentar a melhor solução para o seu negócio — 
            sem compromisso.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="cta" size="xl" className="animate-pulse-gold">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Phone className="w-5 h-5 mr-2" />
                Solicite uma Desmontração
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>

            <Button asChild variant="outline" size="xl">
              <a href="#contato">
                Enviar Mensagem
              </a>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            ✓ Atendimento rápido pelo WhatsApp &nbsp;•&nbsp; ✓ Sem robôs &nbsp;•&nbsp; ✓ Consultoria gratuita
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
