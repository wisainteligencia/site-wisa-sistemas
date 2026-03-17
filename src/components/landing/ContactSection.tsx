import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, Loader2, ArrowRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres").max(100, "Nome muito longo"),
  company: z.string().trim().min(2, "Nome da empresa deve ter pelo menos 2 caracteres").max(100, "Nome da empresa muito longo"),
  phone: z.string().trim().min(10, "Telefone inválido").max(20, "Telefone muito longo"),
  email: z.string().trim().email("E-mail inválido").max(255, "E-mail muito longo"),
  message: z.string().trim().max(1000, "Mensagem muito longa").optional(),
});

const ContactSection = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate form data
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);

    // Encode message for WhatsApp
    const whatsappMessage = encodeURIComponent(
      `*Novo contato via Landing Page*\n\n` +
      `*Nome:* ${result.data.name}\n` +
      `*Empresa:* ${result.data.company}\n` +
      `*Telefone:* ${result.data.phone}\n` +
      `*E-mail:* ${result.data.email}\n` +
      `${result.data.message ? `*Mensagem:* ${result.data.message}` : ""}`
    );

    // Simulate sending and redirect to WhatsApp
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Redirecionando para o WhatsApp...",
        description: "Você será redirecionado para conversar com nossa equipe.",
      });
      
      window.open(`https://wa.me/553231980374?text=${whatsappMessage}`, "_blank");
      
      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        message: ""
      });
    }, 1000);
  };

  return (
    <section id="contato" className="py-20 md:py-32 bg-background relative overflow-hidden">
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
            Contato
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Vamos{" "}
            <span className="text-gradient-gold">conversar?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Preencha o formulário abaixo ou entre em contato diretamente. 
            Estamos prontos para ajudar sua empresa.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold mb-6 text-foreground">
                Entre em contato
              </h3>
              <p className="text-muted-foreground mb-8">
                Nossa equipe está pronta para atender você. Escolha o canal 
                de sua preferência ou preencha o formulário ao lado.
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href="https://wa.me/553231980374" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50 hover:border-secondary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">WhatsApp</div>
                  <div className="text-muted-foreground text-sm">(32) 3198-0374</div>
                </div>
              </a>

              <a 
                href="mailto:wisa@wisaconsultoriaesistemas.com.br"
                className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50 hover:border-secondary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">E-mail</div>
                  <div className="text-muted-foreground text-sm">wisa@wisaconsultoriaesistemas.com.br</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Localização</div>
                  <div className="text-muted-foreground text-sm">Minas Gerais - Atendimento em todo Brasil</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-gradient-card rounded-2xl border border-border/50 p-8">
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nome *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome completo"
                    className={errors.name ? "border-destructive" : ""}
                    required
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Empresa *
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Nome da sua empresa"
                    className={errors.company ? "border-destructive" : ""}
                    required
                  />
                  {errors.company && <p className="text-destructive text-sm mt-1">{errors.company}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      WhatsApp *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      className={errors.phone ? "border-destructive" : ""}
                      required
                    />
                    {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      E-mail *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className={errors.email ? "border-destructive" : ""}
                      required
                    />
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem (opcional)
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Como podemos ajudar sua empresa?"
                    rows={4}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
                </div>

                <Button 
                  type="submit" 
                  variant="cta" 
                  size="lg" 
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Retornar ao site da Wisa */}
      <section className="py-16 bg-gradient-to-br from-secondary/5 to-background border-t border-border/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center border border-secondary/30">
                <Globe className="w-8 h-8 text-secondary" />
              </div>
            </div>
            
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Visite nosso site principal
            </h3>
            
            <p className="text-muted-foreground text-lg mb-8">
              Conheça mais sobre a WiSa Consultoria e Sistemas e explore todos os nossos serviços e soluções personalizadas para sua empresa.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                variant="cta"
                size="lg"
                className="group"
              >
                <a 
                  href="https://wisaconsultoriaesistemas.com.br" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <Globe className="w-5 h-5 mr-2" />
                  Visitar Site WiSa
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group"
              >
                <a href="#" className="inline-flex items-center">
                  <ArrowRight className="w-5 h-5 mr-2 rotate-90 group-hover:-translate-y-1 transition-transform" />
                  Voltar ao Topo
                </a>
              </Button>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border/30">
              <p className="text-sm text-muted-foreground">
                © 2026 WiSa Consultoria e Sistemas. Todos os direitos reservados.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </section>
  );
};

export default ContactSection;
