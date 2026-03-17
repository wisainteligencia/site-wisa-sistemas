import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProblemsSection from "@/components/landing/ProblemsSection";
import SolutionsSection from "@/components/landing/SolutionsSection";
import SystemsSection from "@/components/landing/SystemsSection";
import WhyWisaSection from "@/components/landing/WhyWisaSection";
import CTASection from "@/components/landing/CTASection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>WiSa Consultoria e Sistemas | Sistemas Empresariais Torge e Gdoor</title>
        <meta 
          name="description" 
          content="Implantação, atualização e suporte especializado em sistemas ERP para empresas. Sistemas Torge e Gdoor para gestão financeira, estoque, vendas e fiscal. Consultoria em Minas Gerais para todo Brasil." 
        />
        <meta 
          name="keywords" 
          content="sistemas empresariais, ERP, sistema de gestão, Torge, Gdoor, consultoria em sistemas, automação comercial, sistema para varejo, sistema financeiro, controle de estoque" 
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://sistemas.wisaconsultoriaesistemas.com.br" />
        
        {/* Open Graph */}
        <meta property="og:title" content="WiSa Consultoria e Sistemas | Sistemas Empresariais" />
        <meta 
          property="og:description" 
          content="Implantação e suporte especializado em sistemas ERP. Torge e Gdoor para sua empresa crescer com organização e segurança." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "WiSa Consultoria e Sistemas",
            "description": "Consultoria empresarial, sistemas corporativos e automação comercial. Especialistas em implantação de sistemas Torge e Gdoor.",
            "url": "https://www.wisaconsultoriaesistemas.com.br",
            "telephone": "+55-32-3198-0374",
            "address": {
              "@type": "PostalAddress",
              "addressRegion": "MG",
              "addressCountry": "BR"
            },
            "areaServed": "BR",
            "priceRange": "$$",
            "openingHours": "Mo-Fr 08:00-18:00",
            "sameAs": [
              "https://www.wisaconsultoriaesistemas.com.br"
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ProblemsSection />
          <SolutionsSection />
          <SystemsSection />
          <WhyWisaSection />
          <CTASection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
